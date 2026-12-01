'use strict';

const form = document.getElementById('form');
const saved = document.getElementById('saved');
let savedTimer = 0;

function fill(s) {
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

async function save() {
  syncDisabled();
  const s = await saveSettings(read());
  // poprawione wartości spoza zakresu wracają do formularza
  for (const key of Object.keys(RANGES)) {
    const input = form.elements[key];
    if (document.activeElement !== input && Number(input.value) !== s[key]) input.value = s[key];
  }
  saved.textContent = 'Zapisano.';
  clearTimeout(savedTimer);
  savedTimer = setTimeout(() => { saved.textContent = ''; }, 2000);
}

form.addEventListener('change', save);
form.addEventListener('submit', (e) => e.preventDefault());

document.getElementById('reset').addEventListener('click', async () => {
  await api.storage.local.set({ settings: { ...DEFAULTS } });
  fill(await getSettings());
  saved.textContent = 'Przywrócono ustawienia domyślne.';
});

for (const a of document.querySelectorAll('[data-link]')) {
  a.href = utm(LINKS[a.dataset.link], `options-${a.dataset.link}`);
}

if (new URLSearchParams(location.search).has('witaj')) document.getElementById('welcome').hidden = false;

getSettings().then(fill);
