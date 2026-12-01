'use strict';

// Wspólny kod: tło (service worker / event page), popup, ustawienia, okno przerwy.
// Działa w Chrome, Edge, Operze, Brave, Vivaldi i Firefoksie (WebExtensions MV3).

const api = globalThis.browser ?? globalThis.chrome;

const DEFAULTS = Object.freeze({
  language: 'auto', // 'auto' | 'pl' | 'en'
  enabled: true,
  eyeEnabled: true,
  eyeInterval: 20, // min – co ile przerwa dla oczu
  eyeDuration: 20, // s – ile trwa przerwa dla oczu
  moveEnabled: true,
  moveInterval: 50, // min – co ile przerwa ruchowa
  moveDuration: 120, // s – ile trwa przerwa ruchowa
  breakMode: 'window', // 'window' – okno z odliczaniem, 'notification' – tylko powiadomienie
  sound: true,
  autoClose: true,
  showBadge: true,
  workHours: false,
  workStart: '08:00',
  workEnd: '17:00',
  workDays: [1, 2, 3, 4, 5],
  childMode: false,
  childLimit: 60, // min aktywnego czasu dziennie
});

const RANGES = Object.freeze({
  eyeInterval: [10, 60],
  eyeDuration: [20, 120],
  moveInterval: [20, 120],
  moveDuration: [60, 600],
  childLimit: [15, 480],
});

// Strony źródłowe (Centrum Medyczne Przy Raszei, Poznań)
const LINKS = Object.freeze({
  clinic: 'https://przyraszei.pl/',
  okulistyka: 'https://przyraszei.pl/poradnie/okulistyka-poznan/',
  okulistaDzieciecy: 'https://przyraszei.pl/lekarz-specjalizacja/okulista-dzieciecy-poznan/',
  ortopedia: 'https://przyraszei.pl/poradnie/ortopedia-poznan/',
  fizjoterapeuta: 'https://przyraszei.pl/lekarz-specjalizacja/fizjoterapeuta-poznan/',
  neurologia: 'https://przyraszei.pl/poradnie/neurologia-poznan/',
  profiles: 'https://melioo.com/przy-raszei',
});

function utm(url, content) {
  const u = new URL(url);
  if (u.hostname !== 'przyraszei.pl') return url; // UTM tylko dla strony kliniki
  u.searchParams.set('utm_source', 'przerwa-20-20-20');
  u.searchParams.set('utm_medium', 'browser-extension');
  if (content) u.searchParams.set('utm_content', content);
  return u.toString();
}

const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

function clampInt(value, [min, max], fallback) {
  const n = Math.round(Number(value));
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function sanitizeSettings(raw) {
  const s = { ...DEFAULTS, ...(raw || {}) };
  for (const key of Object.keys(RANGES)) s[key] = clampInt(s[key], RANGES[key], DEFAULTS[key]);
  for (const key of ['enabled', 'eyeEnabled', 'moveEnabled', 'sound', 'autoClose', 'showBadge', 'workHours', 'childMode']) {
    s[key] = Boolean(s[key]);
  }
  if (!['window', 'notification'].includes(s.breakMode)) s.breakMode = DEFAULTS.breakMode;
  if (!['auto', 'pl', 'en'].includes(s.language)) s.language = DEFAULTS.language;
  if (!TIME_RE.test(s.workStart)) s.workStart = DEFAULTS.workStart;
  if (!TIME_RE.test(s.workEnd)) s.workEnd = DEFAULTS.workEnd;
  s.workDays = Array.isArray(s.workDays)
    ? [...new Set(s.workDays.map(Number).filter((d) => Number.isInteger(d) && d >= 0 && d <= 6))].sort()
    : [...DEFAULTS.workDays];
  return s;
}

async function getSettings() {
  const { settings } = await api.storage.local.get('settings');
  return sanitizeSettings(settings);
}

async function saveSettings(patch) {
  const current = await getSettings();
  const next = sanitizeSettings({ ...current, ...patch });
  await api.storage.local.set({ settings: next });
  return next;
}

function dayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function emptyDay() {
  return { eyeDone: 0, eyeSkipped: 0, eyeReminded: 0, moveDone: 0, moveSkipped: 0, moveReminded: 0, activeMin: 0 };
}

async function getStats() {
  const { stats } = await api.storage.local.get('stats');
  return stats && typeof stats === 'object' ? stats : {};
}

function lastDays(stats, count = 7) {
  const out = [];
  const d = new Date();
  for (let i = count - 1; i >= 0; i--) {
    const day = new Date(d.getFullYear(), d.getMonth(), d.getDate() - i);
    const key = dayKey(day);
    out.push({ key, date: day, ...emptyDay(), ...(stats[key] || {}) });
  }
  return out;
}

function toMinutes(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function inWorkHours(s, now = new Date()) {
  if (!s.workHours) return true;
  if (!s.workDays.includes(now.getDay())) return false;
  const cur = now.getHours() * 60 + now.getMinutes();
  const start = toMinutes(s.workStart);
  const end = toMinutes(s.workEnd);
  if (start === end) return true;
  return start < end ? cur >= start && cur < end : cur >= start || cur < end; // także zmiana nocna
}

function formatDuration(min) {
  const m = Math.max(0, Math.round(min));
  const unitM = typeof t === 'function' ? t('min') : 'min';
  const unitH = typeof t === 'function' ? t('hours') : 'h';
  if (m < 60) return `${m} ${unitM}`;
  const h = Math.floor(m / 60);
  const r = m % 60;
  return r ? `${h} ${unitH} ${r} ${unitM}` : `${h} ${unitH}`;
}

function formatCountdown(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function formatClock(ts) {
  return new Date(ts).toLocaleTimeString(typeof t === 'function' ? t('locale') : 'pl-PL', { hour: '2-digit', minute: '2-digit' });
}
