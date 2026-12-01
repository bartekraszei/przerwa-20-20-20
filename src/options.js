'use strict';

const form = document.getElementById('form');
const saved = document.getElementById('saved');
let savedTimer = 0;
let currentLang = null;

// Kolejność dni w formularzu: od poniedziałku
const DAY_ORDER = [1, 2, 3, 4, 5, 6, 0];

function renderDays() {
  const box = document.getElementById('days');
  box.replaceChildren();
  const names = t('days');
  for (const d of DAY_ORDER) {
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.name = 'workDays';
    input.value = String(d);
    label.append(input, ` ${names[d]}`);
    box.append(label);
  }
}

function localize(s) {
  const lang = setLang(s);
  if (lang === currentLang) return;
  currentLang = lang;
  applyI18n();
  renderDays();
  document.title = t('optionsTitle');
  for (const a of document.querySelectorAll('[data-link]')) {
    a.href = utm(LINKS[a.dataset.link], `options-${a.dataset.link}`);
    a.textContent = LINKS[a.dataset.link]; // tekst linku = adres URL
  }
}

function fill(s) {
  localize(s);
  for (const input of form.elements) {
    if (!input.name) continue;
    if (input.name === 'workDays') input.checked = s.workDays.includes(Number(input.value));
    else if (input.type === 'checkbox') input.checked = Boolean(s[input.name]);
    else if (input.type === 'radio') input.checked = s[input.name] === input.value;
    else input.value = s[input.name];
  }
  syncDisabled();
}

function read() {
  const data = {};
  for (const input of form.elements) {
    if (!input.name || input.name === 'workDays') continue;
    if (input.type === 'checkbox') data[input.name] = input.checked;
    else if (input.type === 'radio') { if (input.checked) data[input.name] = input.value; }
    else if (input.type === 'number') { if (input.value !== '') data[input.name] = Number(input.value); }
    else data[input.name] = input.value;
  }
  data.workDays = [...form.querySelectorAll('input[name="workDays"]:checked')].map((i) => Number(i.value));
  return data;
}

function syncDisabled() {
  const on = (name) => form.elements[name].checked;
  form.elements.eyeInterval.disabled = form.elements.eyeDuration.disabled = !on('eyeEnabled');
  form.elements.moveInterval.disabled = form.elements.moveDuration.disabled = !on('moveEnabled');
  form.elements.workStart.disabled = form.elements.workEnd.disabled = !on('workHours');
  for (const d of form.querySelectorAll('input[name="workDays"]')) d.disabled = !on('workHours');
  form.elements.childLimit.disabled = !on('childMode');
}

function flash(text) {
  saved.textContent = text;
  clearTimeout(savedTimer);
  savedTimer = setTimeout(() => { saved.textContent = ''; }, 2000);
}

async function save() {
  syncDisabled();
  const s = await saveSettings(read());
  if (setLang(s) !== currentLang) fill(s); // zmiana języka – przerysuj stronę
  // poprawione wartości spoza zakresu wracają do formularza
  for (const key of Object.keys(RANGES)) {
    const input = form.elements[key];
    if (document.activeElement !== input && Number(input.value) !== s[key]) input.value = s[key];
  }
  flash(t('saved'));
}

form.addEventListener('change', save);
form.addEventListener('submit', (e) => e.preventDefault());

document.getElementById('reset').addEventListener('click', async () => {
  await api.storage.local.set({ settings: { ...DEFAULTS } });
  fill(await getSettings());
  flash(t('resetDone'));
});

if (new URLSearchParams(location.search).has('witaj')) document.getElementById('welcome').hidden = false;

getSettings().then((s) => {
  fill(s);
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
});
