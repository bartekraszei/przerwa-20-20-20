'use strict';

// Okno przerwy: odliczanie, wskazówka dla oczu albo zestaw ćwiczeń (treści w i18n.js).

const params = new URLSearchParams(location.search);
const TYPE = params.get('type') === 'move' ? 'move' : 'eye';
const RING_LEN = 2 * Math.PI * 52;

const $ = (id) => document.getElementById(id);

function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  Object.assign(node, props);
  for (const c of [].concat(children)) node.append(c);
  return node;
}

function chime() {
  try {
    const ctx = new AudioContext();
    const now = ctx.currentTime;
    [660, 880].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const at = now + i * 0.18;
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(0.2, at + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.6);
      osc.connect(gain).connect(ctx.destination);
      osc.start(at);
      osc.stop(at + 0.65);
    });
    setTimeout(() => ctx.close(), 1500);
  } catch (_) { /* dźwięk niedostępny */ }
}

let finished = false;

async function report(result) {
  finished = true;
  try {
    await api.runtime.sendMessage({ cmd: 'breakResult', type: TYPE, result });
  } catch (_) { /* tło niedostępne */ }
}

async function pickExercises(count) {
  const all = t('exercises');
  const { exerciseIdx = 0 } = await api.storage.local.get('exerciseIdx');
  const list = [];
  for (let i = 0; i < count; i++) list.push(all[(exerciseIdx + i) % all.length]);
  await api.storage.local.set({ exerciseIdx: (exerciseIdx + count) % all.length });
  return list;
}

// Tekst linku = sam adres URL (bez UTM); UTM tylko w href
function link(url, content) {
  return el('a', { href: utm(url, content), target: '_blank', rel: 'noopener', textContent: url });
}

function renderSource(s) {
  const footer = $('source');
  if (TYPE === 'eye') {
    footer.append(
      t('sourceEye'),
      `${t(s.childMode ? 'linkEyeChild' : 'linkEye')}: `,
      link(s.childMode ? LINKS.okulistaDzieciecy : LINKS.okulistyka, 'break-eye'),
    );
  } else {
    footer.append(
      t('sourceMove'),
      `${t('linkOrtho')}: `,
      link(LINKS.ortopedia, 'break-move'),
      t('or'),
      `${t('linkPhysio')}: `,
      link(LINKS.fizjoterapeuta, 'break-move'),
      t('sourceMoveEnd'),
    );
  }
}

async function main() {
  const s = await getSettings();
  setLang(s);
  applyI18n();
  const totalS = TYPE === 'eye' ? s.eyeDuration : s.moveDuration;
  const content = $('content');

  let segments = [];
  if (TYPE === 'eye') {
    $('kicker').textContent = s.childMode ? t('eyeKicker') : `${t('eyeKicker')} · ${totalS} ${t('seconds')}`;
    $('title').textContent = t(s.childMode ? 'eyeTitleChild' : 'eyeTitle');
    const tips = t(s.childMode ? 'eyeTipsChild' : 'eyeTips');
    const { tipIdx = 0 } = await api.storage.local.get('tipIdx');
    await api.storage.local.set({ tipIdx: (tipIdx + 1) % tips.length });
    content.append(
      el('p', { className: 'lead', textContent: t(s.childMode ? 'eyeLeadChild' : 'eyeLead') }),
      el('p', { className: 'tip', textContent: tips[tipIdx % tips.length] }),
    );
  } else {
    $('kicker').textContent = `${t('moveKicker')} · ${Math.round(totalS / 60)} ${t('min')}`;
    $('title').textContent = t(s.childMode ? 'moveTitleChild' : 'moveTitle');
    const ex = await pickExercises(totalS >= 180 ? 4 : 3);
    const per = Math.floor(totalS / ex.length);
    segments = ex.map((e, i) => ({ ...e, from: i * per, to: i === ex.length - 1 ? totalS : (i + 1) * per }));
    const list = el('ol', { className: 'exercises' });
    segments.forEach((e, i) => {
      list.append(el('li', { id: `ex-${i}` }, [
        el('h2', { textContent: e.name }),
        el('p', { className: 'target', textContent: e.target }),
        el('ul', {}, e.steps.map((step) => el('li', { textContent: step }))),
      ]));
    });
    content.append(list);
  }
  renderSource(s);
  document.title = `${$('kicker').textContent} – ${t('appName')}`;

  const ring = $('ring');
  ring.style.strokeDasharray = String(RING_LEN);
  const started = Date.now();
  let lastShown = -1;

  // setInterval zamiast requestAnimationFrame – odliczanie trwa też, gdy okno jest w tle
  const timer = setInterval(frame, 100);

  function frame() {
    if (finished) return clearInterval(timer);
    const elapsed = (Date.now() - started) / 1000;
    const left = Math.max(0, totalS - elapsed);
    ring.style.strokeDashoffset = String(RING_LEN * (1 - Math.min(1, elapsed / totalS)));
    const shown = Math.ceil(left);
    if (shown !== lastShown) {
      lastShown = shown;
      $('count').textContent = totalS >= 60 ? formatCountdown(left * 1000) : String(shown);
      if (shown % 10 === 0) $('count-live').textContent = t('secondsLeft', { n: shown });
      segments.forEach((seg, i) => {
        const node = $(`ex-${i}`);
        node.classList.toggle('active', elapsed >= seg.from && elapsed < seg.to);
        node.classList.toggle('done', elapsed >= seg.to);
      });
    }
    if (left <= 0) {
      clearInterval(timer);
      complete(s);
    }
  }
  frame();

  $('snooze').addEventListener('click', async () => { await report('snooze'); window.close(); });
  $('skip').addEventListener('click', async () => { await report('skipped'); window.close(); });
  $('done').addEventListener('click', () => window.close());
}

async function complete(s) {
  await report('done');
  if (s.sound) chime();
  $('count').textContent = '✓';
  $('count-live').textContent = t('breakFinished');
  $('title').textContent = t(TYPE === 'eye' ? 'eyeComplete' : 'moveComplete');
  $('snooze').hidden = true;
  $('skip').hidden = true;
  $('done').hidden = false;
  $('done').focus();
  if (s.autoClose) setTimeout(() => window.close(), TYPE === 'eye' ? 2500 : 5000);
}

// Esc = zamknij (liczone jako pominięta, jeśli przerwa się nie skończyła)
document.addEventListener('keydown', async (e) => {
  if (e.key !== 'Escape') return;
  if (!finished) await report('skipped');
  window.close();
});

main();
