'use strict';

// Chrome/Edge/Opera: service worker (importScripts). Firefox: event page z listą skryptów w manifeście.
if (typeof DEFAULTS === 'undefined' && typeof importScripts === 'function') importScripts('common.js');

const IDLE_DETECTION_S = 60; // po ilu sekundach bez klawiatury/myszy uznajemy bezczynność
const AWAY_RESET_MS = 5 * 60 * 1000; // nieobecność ≥ 5 min = odpoczynek, liczniki od nowa
const LATE_ALARM_MS = 5 * 60 * 1000; // alarm spóźniony o ≥ 5 min (uśpienie komputera) = liczniki od nowa
const LIMIT_REPEAT_MS = 15 * 60 * 1000; // przypomnienie o limicie dziecka co 15 min
const WINDOW_W = 480;
const WINDOW_H = 700;

api.idle.setDetectionInterval(IDLE_DETECTION_S);

// ---------- stan ----------

const EMPTY_STATE = { nextEye: 0, nextMove: 0, pausedUntil: 0, idleSince: 0, pending: null, limitNotifiedAt: 0 };

async function getState() {
  const { state } = await api.storage.local.get('state');
  return { ...EMPTY_STATE, ...(state || {}) };
}

async function setState(patch) {
  const st = { ...(await getState()), ...patch };
  await api.storage.local.set({ state: st });
  return st;
}

async function bumpStat(field, by = 1) {
  const stats = await getStats();
  const key = dayKey();
  stats[key] = { ...emptyDay(), ...(stats[key] || {}) };
  stats[key][field] += by;
  // zostawiamy 14 ostatnich dni
  for (const k of Object.keys(stats).sort().slice(0, -14)) delete stats[k];
  await api.storage.local.set({ stats });
  return stats[key];
}

// ---------- harmonogram ----------

async function resetTimers(which = 'both') {
  const s = await getSettings();
  const now = Date.now();
  const patch = {};
  if (which !== 'move') patch.nextEye = now + s.eyeInterval * 60000;
  if (which !== 'eye') patch.nextMove = now + s.moveInterval * 60000;
  await setState(patch);
  await scheduleAlarms();
}

async function scheduleAlarms() {
  const s = await getSettings();
  const st = await getState();
  const now = Date.now();
  await api.alarms.clear('eye');
  await api.alarms.clear('move');
  if (s.enabled && s.eyeEnabled) api.alarms.create('eye', { when: Math.max(st.nextEye, now + 1000) });
  if (s.enabled && s.moveEnabled) api.alarms.create('move', { when: Math.max(st.nextMove, now + 1000) });
  if (!(await api.alarms.get('tick'))) api.alarms.create('tick', { periodInMinutes: 1 });
  await updateBadge(s, st);
}

function breakAllowed(s, st, now = Date.now()) {
  return s.enabled && st.pausedUntil <= now && inWorkHours(s, new Date(now));
}

// ---------- przerwy ----------

async function onBreakDue(type, alarm) {
  const s = await getSettings();
  const st = await getState();
  const now = Date.now();
  const key = type === 'eye' ? 'nextEye' : 'nextMove';
  const intervalMs = (type === 'eye' ? s.eyeInterval : s.moveInterval) * 60000;
  const reschedule = async (when) => {
    await setState({ [key]: when });
    await scheduleAlarms();
  };

  if (alarm && now - alarm.scheduledTime >= LATE_ALARM_MS) return resetTimers('both'); // komputer spał
  if (!breakAllowed(s, st, now)) return reschedule(now + intervalMs);

  const idle = await api.idle.queryState(IDLE_DETECTION_S);
  if (idle === 'locked') return reschedule(now + intervalMs);

  // trwa inna przerwa – spróbuj za 2 minuty
  if (st.pending && now - st.pending.started < 10 * 60000) return reschedule(now + 2 * 60000);

  // przerwa ruchowa za chwilę – obejmie też odpoczynek oczu
  if (type === 'eye' && s.moveEnabled && st.nextMove - now <= 3 * 60000) {
    return reschedule(st.nextMove + s.moveDuration * 1000 + intervalMs);
  }

  // przy bezczynności (np. film) nie zabieramy fokusu – wystarczy powiadomienie
  await startBreak(type, idle === 'idle' ? 'notification' : s.breakMode);
}

async function startBreak(type, mode) {
  const s = await getSettings();
  const st = await getState();
  const now = Date.now();
  const patch = {};
  if (type === 'eye') {
    patch.nextEye = now + s.eyeDuration * 1000 + s.eyeInterval * 60000;
  } else {
    patch.nextMove = now + s.moveDuration * 1000 + s.moveInterval * 60000;
    patch.nextEye = now + s.moveDuration * 1000 + s.eyeInterval * 60000; // ruch = też odpoczynek dla oczu
  }

  await closePending(st, true);
  await bumpStat(type === 'eye' ? 'eyeReminded' : 'moveReminded');

  if (mode === 'window') {
    patch.pending = await openBreakWindow(type);
  } else {
    patch.pending = null;
    await notifyBreak(type, s);
  }
  await setState(patch);
  await scheduleAlarms();
}

async function openBreakWindow(type) {
  const url = api.runtime.getURL(`break.html?type=${type}`);
  const pending = { type, started: Date.now(), windowId: null, tabId: null };
  try {
    const opts = { url, type: 'popup', width: WINDOW_W, height: WINDOW_H };
    try {
      const cur = await api.windows.getLastFocused();
      if (cur && Number.isFinite(cur.left) && Number.isFinite(cur.width)) {
        opts.left = Math.max(0, Math.round(cur.left + (cur.width - WINDOW_W) / 2));
        opts.top = Math.max(0, Math.round(cur.top + (cur.height - WINDOW_H) / 2));
      }
    } catch (_) { /* brak okna przeglądarki – domyślne położenie */ }
    const win = await api.windows.create(opts);
    pending.windowId = win.id;
  } catch (_) {
    // np. Firefox na Androidzie nie ma okien – otwieramy kartę
    const tab = await api.tabs.create({ url });
    pending.tabId = tab.id;
  }
  return pending;
}

async function closePending(st, countAsSkipped) {
  const p = st.pending;
  if (!p) return;
  await setState({ pending: null });
  if (countAsSkipped) await bumpStat(p.type === 'eye' ? 'eyeSkipped' : 'moveSkipped');
  try {
    if (p.windowId != null) await api.windows.remove(p.windowId);
    else if (p.tabId != null) await api.tabs.remove(p.tabId);
  } catch (_) { /* już zamknięte */ }
}

async function notifyBreak(type, s) {
  const child = s.childMode;
  const texts = {
    eye: {
      title: child ? 'Czas na przerwę dla oczu!' : 'Przerwa dla oczu – 20 sekund',
      message: child
        ? 'Popatrz przez okno na coś daleko – drzewo, dom albo chmurę – i policz do 20.'
        : `Spójrz na coś oddalonego o co najmniej 6 metrów przez ${s.eyeDuration} s i kilka razy mrugnij.`,
    },
    move: {
      title: child ? 'Czas się poruszać!' : 'Przerwa ruchowa',
      message: child
        ? 'Wstań, przeciągnij się i zrób 10 podskoków albo przysiadów.'
        : `Wstań od biurka na ${Math.round(s.moveDuration / 60)} min. Kliknij, aby zobaczyć ćwiczenia.`,
    },
  }[type];
  await api.notifications.create(`break-${type}`, {
    type: 'basic',
    iconUrl: api.runtime.getURL('icons/icon-128.png'),
    title: texts.title,
    message: texts.message,
  });
}

// ---------- co minutę: czas aktywny, limit dziecka, plakietka ----------

async function onTick() {
  const s = await getSettings();
  const st = await getState();
  const now = Date.now();

  if (s.enabled) {
    const idle = await api.idle.queryState(IDLE_DETECTION_S);
    if (idle === 'active') {
      const day = await bumpStat('activeMin');
      if (s.childMode && day.activeMin >= s.childLimit && now - st.limitNotifiedAt >= LIMIT_REPEAT_MS) {
        await setState({ limitNotifiedAt: now });
        await api.notifications.create('limit', {
          type: 'basic',
          iconUrl: api.runtime.getURL('icons/icon-128.png'),
          title: 'Dzisiejszy limit czasu przed ekranem minął',
          message: `Przy komputerze już ${formatDuration(day.activeMin)} (limit: ${formatDuration(s.childLimit)}). Czas na zabawę z dala od ekranu!`,
        });
      }
    }
  }

  // alarmy mogły zniknąć (np. po aktualizacji przeglądarki)
  if (s.enabled && ((s.eyeEnabled && !(await api.alarms.get('eye'))) || (s.moveEnabled && !(await api.alarms.get('move'))))) {
    await scheduleAlarms();
  } else {
    await updateBadge(s, await getState());
  }
}

async function updateBadge(s, st) {
  s = s || (await getSettings());
  st = st || (await getState());
  const now = Date.now();
  let text = '';
  let title = 'Przerwa 20-20-20';

  if (!s.enabled) {
    title += ' – wyłączona';
  } else if (st.pausedUntil > now) {
    text = '||';
    title += ` – wstrzymana do ${formatClock(st.pausedUntil)}`;
  } else if (!inWorkHours(s, new Date(now))) {
    title += ' – poza godzinami pracy';
  } else {
    const next = s.eyeEnabled ? st.nextEye : s.moveEnabled ? st.nextMove : 0;
    if (next) {
      const min = Math.max(0, Math.ceil((next - now) / 60000));
      text = `${min}m`;
      title += ` – ${s.eyeEnabled ? 'przerwa dla oczu' : 'przerwa ruchowa'} za ${min} min`;
    }
  }
  await api.action.setBadgeText({ text: s.showBadge ? text : '' });
  await api.action.setBadgeBackgroundColor({ color: '#0f766e' });
  if (api.action.setBadgeTextColor) await api.action.setBadgeTextColor({ color: '#ffffff' });
  await api.action.setTitle({ title });
}

// ---------- komunikaty z popupu i okna przerwy ----------

async function handleMessage(msg, sender) {
  switch (msg?.cmd) {
    case 'status': {
      const [settings, state, stats, idle] = await Promise.all([
        getSettings(), getState(), getStats(), api.idle.queryState(IDLE_DETECTION_S),
      ]);
      return { settings, state, days: lastDays(stats, 7), idle, now: Date.now(), inWorkHours: inWorkHours(settings) };
    }
    case 'breakNow':
      await startBreak(msg.type === 'move' ? 'move' : 'eye', 'window');
      return { ok: true };
    case 'breakResult': {
      const st = await getState();
      const type = msg.type === 'move' ? 'move' : 'eye';
      const fromPending = st.pending && (st.pending.windowId === sender?.tab?.windowId || st.pending.tabId === sender?.tab?.id);
      if (fromPending) await setState({ pending: null });
      if (msg.result === 'done') await bumpStat(type === 'eye' ? 'eyeDone' : 'moveDone');
      if (msg.result === 'skipped') await bumpStat(type === 'eye' ? 'eyeSkipped' : 'moveSkipped');
      if (msg.result === 'snooze') {
        await setState({ [type === 'eye' ? 'nextEye' : 'nextMove']: Date.now() + 5 * 60000 });
        await scheduleAlarms();
      }
      return { ok: true };
    }
    case 'pause': {
      const now = Date.now();
      let until = 0;
      if (msg.minutes === 'tomorrow') {
        const d = new Date();
        until = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, 6, 0).getTime();
      } else if (Number(msg.minutes) > 0) {
        until = now + Number(msg.minutes) * 60000;
      }
      await setState({ pausedUntil: until });
      await api.alarms.clear('resume');
      if (until) api.alarms.create('resume', { when: until });
      await resetTimers('both'); // po pauzie liczymy od nowa
      return { ok: true };
    }
    default:
      return { ok: false, error: 'unknown command' };
  }
}

api.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  handleMessage(msg, sender).then(sendResponse, (err) => sendResponse({ ok: false, error: String(err) }));
  return true;
});

// ---------- zdarzenia ----------

api.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'tick') return onTick();
  if (alarm.name === 'eye' || alarm.name === 'move') return onBreakDue(alarm.name, alarm);
  if (alarm.name === 'resume') return setState({ pausedUntil: 0 }).then(() => resetTimers('both'));
});

api.idle.onStateChanged.addListener(async (idleState) => {
  const st = await getState();
  const now = Date.now();
  if (idleState !== 'active') {
    if (!st.idleSince) await setState({ idleSince: idleState === 'idle' ? now - IDLE_DETECTION_S * 1000 : now });
    return;
  }
  if (!st.idleSince) return;
  const away = now - st.idleSince;
  await setState({ idleSince: 0 });
  if (away >= AWAY_RESET_MS) await resetTimers('both');
});

api.windows.onRemoved.addListener(async (windowId) => {
  const st = await getState();
  if (st.pending && st.pending.windowId === windowId) await closePending(st, true); // zamknięte bez dokończenia
});

api.tabs.onRemoved.addListener(async (tabId) => {
  const st = await getState();
  if (st.pending && st.pending.tabId === tabId) await closePending(st, true);
});

api.notifications.onClicked.addListener(async (id) => {
  await api.notifications.clear(id);
  if (id === 'break-eye' || id === 'break-move') {
    const type = id === 'break-eye' ? 'eye' : 'move';
    await setState({ pending: await openBreakWindow(type) });
  } else if (id === 'limit') {
    await api.tabs.create({ url: api.runtime.getURL('options.html#dzieci') });
  }
});

api.storage.onChanged.addListener(async (changes, area) => {
  if (area !== 'local' || !changes.settings) return;
  const before = sanitizeSettings(changes.settings.oldValue);
  const after = sanitizeSettings(changes.settings.newValue);
  const timingChanged = ['enabled', 'eyeEnabled', 'eyeInterval', 'moveEnabled', 'moveInterval'].some((k) => before[k] !== after[k]);
  if (timingChanged) await resetTimers('both');
  else await updateBadge(after);
});

api.runtime.onInstalled.addListener(async (details) => {
  await setState({ pending: null, idleSince: 0 });
  await resetTimers('both');
  if (details.reason === 'install') await api.tabs.create({ url: api.runtime.getURL('options.html?witaj=1') });
});

api.runtime.onStartup.addListener(async () => {
  await setState({ pending: null, idleSince: 0 });
  await resetTimers('both');
});
