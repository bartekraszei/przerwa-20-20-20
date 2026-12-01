'use strict';

const $ = (id) => document.getElementById(id);
let status = null;

async function load() {
  status = await api.runtime.sendMessage({ cmd: 'status' });
  status.loadedAt = Date.now();
  setLang(status.settings);
  applyI18n();
  render();
}

function render() {
  if (!status) return;
  const { settings: s, state: st, days } = status;
  const now = status.now + (Date.now() - status.loadedAt);
  const today = days[days.length - 1];
  const paused = st.pausedUntil > now;

  $('enabled').checked = s.enabled;
  $('resume').hidden = !paused;
  $('pause').hidden = paused || !s.enabled;
  document.querySelector('label[for="pause"]').hidden = paused || !s.enabled;

  let msg;
  if (!s.enabled) msg = t('statusDisabled');
  else if (paused) msg = t('statusPaused', { time: formatClock(st.pausedUntil) });
  else if (!status.inWorkHours) msg = t('statusOutside', { start: s.workStart, end: s.workEnd });
  else if (status.idle !== 'active') msg = t('statusAway');
  else msg = t('statusRunning');
  $('status').textContent = msg;

  const active = s.enabled && !paused && status.inWorkHours;
  $('eye-left').textContent = !s.eyeEnabled ? t('off') : active ? formatCountdown(st.nextEye - now) : '–';
  $('move-left').textContent = !s.moveEnabled ? t('off') : active ? formatCountdown(st.nextMove - now) : '–';

  $('active').textContent = formatDuration(today.activeMin) + (s.childMode ? t('limitSuffix', { limit: formatDuration(s.childLimit) }) : '');
  $('eye-stats').textContent = t('statsLine', { done: today.eyeDone, skipped: today.eyeSkipped });
  $('move-stats').textContent = t('statsLine', { done: today.moveDone, skipped: today.moveSkipped });
}

function renderWeek() {
  const week = $('week');
  week.replaceChildren();
  const days = status.days;
  const max = Math.max(60, ...days.map((d) => d.activeMin));
  const label = [];
  for (const d of days) {
    const name = d.date.toLocaleDateString(t('locale'), { weekday: 'short' });
    const col = document.createElement('div');
    col.className = 'week-col';
    const bar = document.createElement('span');
    bar.className = 'week-bar';
    bar.style.height = `${Math.round((d.activeMin / max) * 100)}%`;
    bar.title = `${name}: ${formatDuration(d.activeMin)}`;
    const cap = document.createElement('small');
    cap.textContent = name;
    col.append(bar, cap);
    week.append(col);
    label.push(`${name} ${formatDuration(d.activeMin)}`);
  }
  week.setAttribute('aria-label', t('weekAria', { list: label.join(', ') }));
}

$('enabled').addEventListener('change', async (e) => {
  await saveSettings({ enabled: e.target.checked });
  await load();
});

for (const btn of document.querySelectorAll('[data-break]')) {
  btn.addEventListener('click', async () => {
    await api.runtime.sendMessage({ cmd: 'breakNow', type: btn.dataset.break });
    window.close();
  });
}

$('pause').addEventListener('change', async (e) => {
  if (!e.target.value) return;
  await api.runtime.sendMessage({ cmd: 'pause', minutes: e.target.value });
  e.target.value = '';
  await load();
});

$('resume').addEventListener('click', async () => {
  await api.runtime.sendMessage({ cmd: 'pause', minutes: 0 });
  await load();
});

for (const a of document.querySelectorAll('[data-page]')) {
  a.addEventListener('click', async (e) => {
    e.preventDefault();
    await api.tabs.create({ url: api.runtime.getURL(a.dataset.page) });
    window.close();
  });
}

$('clinic-link').href = utm(LINKS.clinic, 'popup');
$('clinic-link').textContent = LINKS.clinic;

load().then(() => {
  status.days = status.days.map((d) => ({ ...d, date: new Date(d.date) }));
  renderWeek();
  setInterval(render, 1000);
});
