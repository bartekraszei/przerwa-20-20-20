'use strict';

// Ćwiczenia biurowe – bezpieczne, bez sprzętu, do wykonania przy biurku.
const EXERCISES = [
  {
    name: 'Wstań i przejdź się',
    steps: ['Wstań od biurka.', 'Przejdź się po pokoju lub do okna.', 'Napij się wody.'],
    target: 'krążenie, odciążenie kręgosłupa',
  },
  {
    name: 'Krążenia barków',
    steps: ['Stań lub usiądź prosto, ręce luźno wzdłuż ciała.', 'Zataczaj barkami duże koła do tyłu – 10 razy.', 'Potem 5 razy do przodu.'],
    target: 'barki, górna część pleców',
  },
  {
    name: 'Cofnięcie głowy („podwójny podbródek”)',
    steps: ['Usiądź prosto, patrz przed siebie.', 'Cofnij głowę poziomo do tyłu, aż pojawi się „podwójny podbródek” – bez pochylania.', 'Przytrzymaj 3 sekundy, rozluźnij. Powtórz 8–10 razy.'],
    target: 'kark – przeciwdziała wysuwaniu głowy do ekranu',
  },
  {
    name: 'Rozciąganie boku szyi',
    steps: ['Usiądź prosto, opuść barki.', 'Przechyl głowę w prawo, ucho w stronę barku – bez unoszenia barku.', 'Przytrzymaj 15–20 s, potem w lewo.'],
    target: 'mięśnie szyi i karku',
  },
  {
    name: 'Otwarcie klatki piersiowej',
    steps: ['Spleć dłonie za plecami (albo złap oparcie krzesła).', 'Ściągnij łopatki do siebie i lekko unieś mostek.', 'Oddychaj spokojnie przez 20 s.'],
    target: 'klatka piersiowa, postawa',
  },
  {
    name: 'Wyprost w staniu',
    steps: ['Stań, dłonie połóż na biodrach lub dolnej części pleców.', 'Delikatnie odchyl tułów do tyłu, patrząc przed siebie.', 'Wróć do pionu. Powtórz 5 razy, bez bólu.'],
    target: 'odcinek lędźwiowy po długim siedzeniu',
  },
  {
    name: 'Rozciąganie nadgarstków',
    steps: ['Wyprostuj rękę przed sobą, dłonią w dół.', 'Drugą ręką delikatnie przyciągnij palce w dół – 15 s.', 'Odwróć dłoń do góry i przyciągnij palce w dół – 15 s. Zmień rękę.'],
    target: 'nadgarstki i przedramiona (praca z myszą i klawiaturą)',
  },
  {
    name: 'Wspięcia na palce',
    steps: ['Stań prosto, możesz przytrzymać się biurka.', 'Wspinaj się na palce i powoli opuszczaj pięty.', '15 powtórzeń.'],
    target: 'łydki, krążenie w nogach',
  },
  {
    name: 'Wstawanie z krzesła',
    steps: ['Usiądź na brzegu krzesła, stopy na szerokość bioder.', 'Wstań bez pomocy rąk, potem powoli usiądź.', '10 powtórzeń.'],
    target: 'nogi i pośladki',
  },
  {
    name: 'Rozciąganie bioder w wykroku',
    steps: ['Zrób krok w przód, tylne kolano lekko ugięte.', 'Wypchnij biodra do przodu, tułów prosto – czujesz rozciąganie z przodu uda tylnej nogi.', '20 s na każdą stronę.'],
    target: 'zginacze bioder skrócone od siedzenia',
  },
];

const EYE_TIPS = [
  'Przy pracy z ekranem mrugamy znacznie rzadziej niż zwykle. Zamknij teraz powoli oczy i mrugnij kilka razy, domykając powieki do końca.',
  'Jasność ekranu ustaw podobnie do jasności otoczenia – ekran nie powinien „świecić” w ciemnym pokoju.',
  'Górna krawędź monitora powinna być na wysokości oczu lub nieco niżej, a ekran w odległości ok. 50–70 cm.',
  'Okno najlepiej mieć z boku monitora, nie za nim ani za Twoimi plecami – unikniesz olśnień i odblasków.',
  'Suche, piekące oczy pod koniec dnia? Pomaga nawilżenie powietrza i częstsze przerwy. Gdy objawy nie mijają, skonsultuj się z okulistą.',
  'Korzystasz z okularów lub soczewek? Nieaktualna korekcja to częsta przyczyna zmęczenia oczu przy komputerze.',
];

const EYE_TIPS_CHILD = [
  'Mrugnij 10 razy jak motyl skrzydłami!',
  'Poszukaj za oknem czegoś zielonego i patrz na to, aż licznik dojdzie do zera.',
  'Zabawa na dworze jest super dla oczu – najlepiej codziennie!',
];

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
      const t = now + i * 0.18;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.2, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.65);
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
  const { exerciseIdx = 0 } = await api.storage.local.get('exerciseIdx');
  const list = [];
  for (let i = 0; i < count; i++) list.push(EXERCISES[(exerciseIdx + i) % EXERCISES.length]);
  await api.storage.local.set({ exerciseIdx: (exerciseIdx + count) % EXERCISES.length });
  return list;
}

function renderSource(s) {
  const footer = $('source');
  if (TYPE === 'eye') {
    footer.append(
      'Zasada 20-20-20 jest zalecana przez American Academy of Ophthalmology. ',
      'Pieczenie, zamazane widzenie lub bóle głowy nie mijają mimo przerw? ',
      el('a', {
        href: utm(s.childMode ? LINKS.okulistaDzieciecy : LINKS.okulistyka, 'break-eye'),
        target: '_blank',
        rel: 'noopener',
        textContent: s.childMode ? 'Okulista dziecięcy – Przy Raszei' : 'Poradnia okulistyczna – Przy Raszei',
      }),
    );
  } else {
    footer.append(
      'Ćwicz bez bólu – jeśli ruch boli, przerwij go. Ból pleców, karku lub drętwienie rąk utrzymuje się? ',
      el('a', { href: utm(LINKS.ortopedia, 'break-move'), target: '_blank', rel: 'noopener', textContent: 'Ortopeda' }),
      ' lub ',
      el('a', { href: utm(LINKS.fizjoterapeuta, 'break-move'), target: '_blank', rel: 'noopener', textContent: 'fizjoterapeuta' }),
      ' – Centrum Medyczne Przy Raszei.',
    );
  }
}

async function main() {
  const s = await getSettings();
  const totalS = TYPE === 'eye' ? s.eyeDuration : s.moveDuration;
  const content = $('content');

  let segments = [];
  if (TYPE === 'eye') {
    $('kicker').textContent = s.childMode ? 'Przerwa dla oczu' : `Przerwa dla oczu · ${totalS} s`;
    $('title').textContent = s.childMode ? 'Popatrz daleko przez okno!' : 'Spójrz w dal – co najmniej 6 metrów';
    const tips = s.childMode ? EYE_TIPS_CHILD : EYE_TIPS;
    const { tipIdx = 0 } = await api.storage.local.get('tipIdx');
    await api.storage.local.set({ tipIdx: (tipIdx + 1) % tips.length });
    content.append(
      el('p', { className: 'lead', textContent: s.childMode
        ? 'Znajdź coś daleko – drzewo, dom albo chmurę – i patrz na to, aż licznik dojdzie do zera.'
        : 'Oderwij wzrok od ekranu i patrz na odległy punkt, np. za oknem. Mięsień odpowiedzialny za ostrość widzenia z bliska może się wtedy rozluźnić.' }),
      el('p', { className: 'tip', textContent: tips[tipIdx % tips.length] }),
    );
  } else {
    $('kicker').textContent = `Przerwa ruchowa · ${Math.round(totalS / 60)} min`;
    $('title').textContent = s.childMode ? 'Czas się poruszać!' : 'Wstań od biurka';
    const ex = await pickExercises(totalS >= 180 ? 4 : 3);
    const per = Math.floor(totalS / ex.length);
    segments = ex.map((e, i) => ({ ...e, from: i * per, to: i === ex.length - 1 ? totalS : (i + 1) * per }));
    const list = el('ol', { className: 'exercises' });
    segments.forEach((e, i) => {
      list.append(el('li', { id: `ex-${i}` }, [
        el('h2', { textContent: e.name }),
        el('p', { className: 'target', textContent: e.target }),
        el('ul', {}, e.steps.map((t) => el('li', { textContent: t }))),
      ]));
    });
    content.append(list);
  }
  renderSource(s);
  document.title = `${$('kicker').textContent} – Przerwa 20-20-20`;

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
      if (shown % 10 === 0) $('count-live').textContent = `Zostało ${shown} sekund`;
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
  $('count-live').textContent = 'Przerwa zakończona';
  $('title').textContent = TYPE === 'eye' ? 'Brawo! Oczy odpoczęły.' : 'Świetnie! Wracaj do pracy.';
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
