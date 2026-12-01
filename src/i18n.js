'use strict';

// Tłumaczenia interfejsu (PL / EN). Język: ustawienie użytkownika albo język przeglądarki.
// Treści HTML (data-i18n-html) pochodzą wyłącznie z tego pliku – nie z danych użytkownika.

const STRINGS = {
  pl: {
    appName: 'Przerwa 20-20-20',
    appTagline: 'Przerwy dla oczu i kręgosłupa przy pracy z komputerem',
    locale: 'pl-PL',
    min: 'min',
    hours: 'godz.',
    seconds: 's',

    // popup
    toggleTitle: 'Włącz lub wyłącz przypomnienia',
    toggleAria: 'Przypomnienia włączone',
    timerEye: 'Oczy',
    timerMove: 'Ruch',
    breakNow: 'Przerwa teraz',
    pause: 'Wstrzymaj',
    pause30: 'na 30 min',
    pause60: 'na 1 godz.',
    pause120: 'na 2 godz.',
    pauseTomorrow: 'do jutra',
    resume: 'Wznów',
    today: 'Dziś',
    activeTime: 'Czas aktywnej pracy',
    eyeBreaks: 'Przerwy dla oczu',
    moveBreaks: 'Przerwy ruchowe',
    statsLine: '{done} wykonane · {skipped} pominięte',
    limitSuffix: ' / limit {limit}',
    off: 'wył.',
    statusDisabled: 'Przypomnienia są wyłączone.',
    statusPaused: 'Wstrzymane do {time}.',
    statusOutside: 'Poza godzinami pracy ({start}–{end}).',
    statusAway: 'Nie ma Cię przy komputerze – liczniki ruszą po powrocie.',
    statusRunning: 'Przypomnienia działają.',
    weekAria: 'Czas aktywnej pracy w ostatnich 7 dniach: {list}',
    settingsLink: 'Ustawienia',
    setupLink: 'Jak ustawić stanowisko',
    tipsBy: 'Wskazówki:',
    clinicName: 'Centrum Medyczne Przy Raszei',

    // tło
    badgeOff: 'wyłączona',
    badgePaused: 'wstrzymana do {time}',
    badgeOutside: 'poza godzinami pracy',
    badgeEye: 'przerwa dla oczu za {n} min',
    badgeMove: 'przerwa ruchowa za {n} min',
    notifEyeTitle: 'Przerwa dla oczu – 20 sekund',
    notifEyeMsg: 'Spójrz na coś oddalonego o co najmniej 6 metrów przez {n} s i kilka razy mrugnij.',
    notifEyeTitleChild: 'Czas na przerwę dla oczu!',
    notifEyeMsgChild: 'Popatrz przez okno na coś daleko – drzewo, dom albo chmurę – i policz do 20.',
    notifMoveTitle: 'Przerwa ruchowa',
    notifMoveMsg: 'Wstań od biurka na {n} min. Kliknij, aby zobaczyć ćwiczenia.',
    notifMoveTitleChild: 'Czas się poruszać!',
    notifMoveMsgChild: 'Wstań, przeciągnij się i zrób 10 podskoków albo przysiadów.',
    notifLimitTitle: 'Dzisiejszy limit czasu przed ekranem minął',
    notifLimitMsg: 'Przy komputerze już {used} (limit: {limit}). Czas na zabawę z dala od ekranu!',

    // okno przerwy
    eyeKicker: 'Przerwa dla oczu',
    eyeTitle: 'Spójrz w dal – co najmniej 6 metrów',
    eyeTitleChild: 'Popatrz daleko przez okno!',
    eyeLead: 'Oderwij wzrok od ekranu i patrz na odległy punkt, np. za oknem. Mięsień odpowiedzialny za ostrość widzenia z bliska może się wtedy rozluźnić.',
    eyeLeadChild: 'Znajdź coś daleko – drzewo, dom albo chmurę – i patrz na to, aż licznik dojdzie do zera.',
    moveKicker: 'Przerwa ruchowa',
    moveTitle: 'Wstań od biurka',
    moveTitleChild: 'Czas się poruszać!',
    done: 'Gotowe',
    snooze: 'Za 5 minut',
    skip: 'Pomiń',
    secondsLeft: 'Zostało {n} sekund',
    breakFinished: 'Przerwa zakończona',
    eyeComplete: 'Brawo! Oczy odpoczęły.',
    moveComplete: 'Świetnie! Wracaj do pracy.',
    sourceEye: 'Zasada 20-20-20 jest zalecana przez American Academy of Ophthalmology. Pieczenie, zamazane widzenie lub bóle głowy nie mijają mimo przerw? ',
    linkEye: 'Poradnia okulistyczna – Przy Raszei',
    linkEyeChild: 'Okulista dziecięcy – Przy Raszei',
    sourceMove: 'Ćwicz bez bólu – jeśli ruch boli, przerwij go. Ból pleców, karku lub drętwienie rąk utrzymuje się? ',
    linkOrtho: 'Ortopeda',
    or: ' · ',
    linkPhysio: 'fizjoterapeuta',
    sourceMoveEnd: ' (Centrum Medyczne Przy Raszei).',
    eyeTips: [
      'Przy pracy z ekranem mrugamy znacznie rzadziej niż zwykle. Zamknij teraz powoli oczy i mrugnij kilka razy, domykając powieki do końca.',
      'Jasność ekranu ustaw podobnie do jasności otoczenia – ekran nie powinien „świecić” w ciemnym pokoju.',
      'Górna krawędź monitora powinna być na wysokości oczu lub nieco niżej, a ekran w odległości ok. 50–70 cm.',
      'Okno najlepiej mieć z boku monitora, nie za nim ani za Twoimi plecami – unikniesz olśnień i odblasków.',
      'Suche, piekące oczy pod koniec dnia? Pomaga nawilżenie powietrza i częstsze przerwy. Gdy objawy nie mijają, skonsultuj się z okulistą.',
      'Korzystasz z okularów lub soczewek? Nieaktualna korekcja to częsta przyczyna zmęczenia oczu przy komputerze.',
    ],
    eyeTipsChild: [
      'Mrugnij 10 razy jak motyl skrzydłami!',
      'Poszukaj za oknem czegoś zielonego i patrz na to, aż licznik dojdzie do zera.',
      'Zabawa na dworze jest super dla oczu – najlepiej codziennie!',
    ],
    exercises: [
      { name: 'Wstań i przejdź się', target: 'krążenie, odciążenie kręgosłupa',
        steps: ['Wstań od biurka.', 'Przejdź się po pokoju lub do okna.', 'Napij się wody.'] },
      { name: 'Krążenia barków', target: 'barki, górna część pleców',
        steps: ['Stań lub usiądź prosto, ręce luźno wzdłuż ciała.', 'Zataczaj barkami duże koła do tyłu – 10 razy.', 'Potem 5 razy do przodu.'] },
      { name: 'Cofnięcie głowy („podwójny podbródek”)', target: 'kark – przeciwdziała wysuwaniu głowy do ekranu',
        steps: ['Usiądź prosto, patrz przed siebie.', 'Cofnij głowę poziomo do tyłu, aż pojawi się „podwójny podbródek” – bez pochylania.', 'Przytrzymaj 3 sekundy, rozluźnij. Powtórz 8–10 razy.'] },
      { name: 'Rozciąganie boku szyi', target: 'mięśnie szyi i karku',
        steps: ['Usiądź prosto, opuść barki.', 'Przechyl głowę w prawo, ucho w stronę barku – bez unoszenia barku.', 'Przytrzymaj 15–20 s, potem w lewo.'] },
      { name: 'Otwarcie klatki piersiowej', target: 'klatka piersiowa, postawa',
        steps: ['Spleć dłonie za plecami (albo złap oparcie krzesła).', 'Ściągnij łopatki do siebie i lekko unieś mostek.', 'Oddychaj spokojnie przez 20 s.'] },
      { name: 'Wyprost w staniu', target: 'odcinek lędźwiowy po długim siedzeniu',
        steps: ['Stań, dłonie połóż na biodrach lub dolnej części pleców.', 'Delikatnie odchyl tułów do tyłu, patrząc przed siebie.', 'Wróć do pionu. Powtórz 5 razy, bez bólu.'] },
      { name: 'Rozciąganie nadgarstków', target: 'nadgarstki i przedramiona (praca z myszą i klawiaturą)',
        steps: ['Wyprostuj rękę przed sobą, dłonią w dół.', 'Drugą ręką delikatnie przyciągnij palce w dół – 15 s.', 'Odwróć dłoń do góry i przyciągnij palce w dół – 15 s. Zmień rękę.'] },
      { name: 'Wspięcia na palce', target: 'łydki, krążenie w nogach',
        steps: ['Stań prosto, możesz przytrzymać się biurka.', 'Wspinaj się na palce i powoli opuszczaj pięty.', '15 powtórzeń.'] },
      { name: 'Wstawanie z krzesła', target: 'nogi i pośladki',
        steps: ['Usiądź na brzegu krzesła, stopy na szerokość bioder.', 'Wstań bez pomocy rąk, potem powoli usiądź.', '10 powtórzeń.'] },
      { name: 'Rozciąganie bioder w wykroku', target: 'zginacze bioder skrócone od siedzenia',
        steps: ['Zrób krok w przód, tylne kolano lekko ugięte.', 'Wypchnij biodra do przodu, tułów prosto – czujesz rozciąganie z przodu uda tylnej nogi.', '20 s na każdą stronę.'] },
    ],

    // ustawienia
    optionsTitle: 'Ustawienia – Przerwa 20-20-20',
    tocSettings: 'Ustawienia',
    tocSetup: 'Stanowisko pracy',
    tocEyes: 'Oczy',
    tocMove: 'Ruch',
    tocKids: 'Dzieci',
    tocDoctor: 'Kiedy do lekarza',
    tocPrivacy: 'Prywatność',
    welcomeTitle: 'Wtyczka działa',
    welcomeHtml: '<p>Co <strong>20 minut</strong> przypomnimy Ci, żeby przez <strong>20 sekund</strong> spojrzeć na coś oddalonego o co najmniej <strong>6 metrów</strong> (20 stóp – stąd nazwa). Mniej więcej co godzinę zaproponujemy krótką przerwę ruchową z ćwiczeniami. Gdy odejdziesz od komputera na dłużej niż 5 minut, liczniki zaczną się od nowa, bo to też jest przerwa.</p><p>Ustawienia poniżej możesz zmienić w każdej chwili. Zmiany zapisują się od razu.</p>',
    settingsHeading: 'Ustawienia',
    fsLanguage: 'Język',
    langAuto: 'Automatycznie (język przeglądarki)',
    fsEye: 'Przerwa dla oczu',
    eyeEnabled: 'Przypominaj o przerwie dla oczu',
    everyMinutes: 'Co ile minut',
    durationSeconds: 'Czas trwania (sekundy)',
    fsMove: 'Przerwa ruchowa',
    moveEnabled: 'Przypominaj o przerwie ruchowej',
    fsMode: 'Sposób przypominania',
    modeWindow: 'Okno z odliczaniem i ćwiczeniami',
    modeNotification: 'Tylko powiadomienie systemowe',
    sound: 'Dźwięk na koniec przerwy',
    autoClose: 'Zamykaj okno po zakończeniu przerwy',
    showBadge: 'Pokazuj minuty do przerwy na ikonie',
    modeHint: 'Gdy nie używasz klawiatury ani myszy (np. oglądasz film), zamiast okna pojawi się tylko powiadomienie.',
    fsWork: 'Godziny pracy',
    workHours: 'Przypominaj tylko w godzinach pracy',
    from: 'Od',
    to: 'Do',
    workDaysAria: 'Dni pracy',
    days: ['nd', 'pn', 'wt', 'śr', 'cz', 'pt', 'sb'],
    fsChild: 'Tryb dziecka',
    childMode: 'Włącz tryb dziecka (prostsze komunikaty, dzienny limit czasu)',
    childLimit: 'Dzienny limit aktywnego czasu (minuty)',
    childHint: 'Czas liczony jest wtedy, gdy przeglądarka jest otwarta, a dziecko używa klawiatury lub myszy. Wynik jest przybliżony: nie obejmuje np. oglądania filmów bez dotykania komputera ani innych urządzeń.',
    saved: 'Zapisano.',
    resetDone: 'Przywrócono ustawienia domyślne.',
    reset: 'Przywróć ustawienia domyślne',
    guideHtml: `
<section id="stanowisko">
  <h2>Jak ustawić stanowisko pracy</h2>
  <ul>
    <li><strong>Odległość:</strong> ekran ok. 50–70 cm od oczu, mniej więcej na długość wyciągniętej ręki.</li>
    <li><strong>Wysokość:</strong> górna krawędź monitora na wysokości oczu lub trochę niżej, tak by patrzeć lekko w dół. Przy laptopie pomaga podstawka oraz osobna klawiatura i mysz.</li>
    <li><strong>Światło:</strong> okno z boku monitora, nie za nim ani za plecami. Jasność ekranu podobna do jasności pokoju.</li>
    <li><strong>Krzesło:</strong> stopy płasko na podłodze (albo na podnóżku), kolana mniej więcej na wysokości bioder, plecy oparte, lędźwie podparte.</li>
    <li><strong>Ręce:</strong> łokcie blisko tułowia, ugięte mniej więcej pod kątem prostym. Nadgarstki proste, nie zgięte w górę na klawiaturze.</li>
    <li><strong>Tekst:</strong> powiększ czcionkę (Ctrl + plus), zamiast przybliżać się do ekranu.</li>
  </ul>
</section>
<section id="oczy">
  <h2>Dlaczego oczy męczą się przy ekranie</h2>
  <p>Patrząc z bliska, oko cały czas napina mięsień odpowiedzialny za ostrość (akomodację). Do tego przy ekranie mrugamy wyraźnie rzadziej, więc powierzchnia oka szybciej wysycha. Skutkiem bywa pieczenie, uczucie piasku pod powiekami, zamazane widzenie pod koniec dnia i bóle głowy. Mówi się wtedy o <em>cyfrowym zmęczeniu oczu</em> (zespół widzenia komputerowego).</p>
  <p>Zasada <strong>20-20-20</strong> (co 20 minut, przez 20 sekund, na odległość 20 stóp, czyli ok. 6 m) jest zalecana przez American Academy of Ophthalmology i American Optometric Association jako prosty sposób na zmniejszenie tych objawów. Nie leczy wad wzroku i nie zastąpi badania okulistycznego.</p>
</section>
<section id="ruch">
  <h2>Dlaczego przerwy ruchowe</h2>
  <p>Światowa Organizacja Zdrowia (WHO) w wytycznych z 2020 roku zaleca dorosłym ograniczanie czasu spędzanego na siedząco i zastępowanie go aktywnością fizyczną o dowolnej intensywności, bo nawet lekki ruch przynosi korzyści. Wstawanie od biurka co 30–60 minut to powszechne zalecenie ergonomiczne. Krótka przerwa odciąża kręgosłup, poprawia krążenie w nogach i rozluźnia napięte mięśnie karku i barków.</p>
  <p>Ćwiczenia w przerwach są proste i bezpieczne dla większości osób. Wykonuj je bez bólu. Jeśli masz chorobę kręgosłupa lub stawów albo jesteś po urazie, zapytaj ortopedę lub fizjoterapeutę, które ruchy są dla Ciebie odpowiednie.</p>
</section>
<section id="dzieci">
  <h2>Dzieci i ekrany</h2>
  <ul>
    <li>WHO (2019) zaleca, by dzieci poniżej 2. roku życia nie spędzały czasu przed ekranem, a dzieci w wieku 2–4 lat najwyżej godzinę dziennie (im mniej, tym lepiej).</li>
    <li>Starsze dzieci i nastolatki też potrzebują ustalonych zasad: przerw, ekranów wyłączonych przed snem i czasu na ruch.</li>
    <li>Badania wskazują, że codzienne przebywanie na świeżym powietrzu (zalecane ok. 2 godzin) zmniejsza ryzyko rozwoju krótkowzroczności u dzieci.</li>
    <li>Dziecko mruży oczy, przybliża się do ekranu lub książki, skarży się na bóle głowy? To powód do wizyty u okulisty dziecięcego.</li>
  </ul>
</section>
<section id="lekarz">
  <h2>Kiedy iść do lekarza</h2>
  <div class="cards">
    <div class="card">
      <h3>Okulista</h3>
      <ul>
        <li>zmęczenie oczu, pieczenie lub zamazane widzenie, które nie mijają mimo przerw,</li>
        <li>częste bóle głowy po pracy przy komputerze,</li>
        <li>ostatnie badanie wzroku było ponad 2 lata temu.</li>
      </ul>
      <p class="urgent"><strong>Pilnie:</strong> nagłe pogorszenie widzenia, ból oka, błyski, „zasłona” lub nagły wysyp mętów w polu widzenia.</p>
      <p>Poradnia okulistyczna – Przy Raszei: <a data-link="okulistyka" target="_blank" rel="noopener"></a><br>
         Okulista dziecięcy – Przy Raszei: <a data-link="okulistaDzieciecy" target="_blank" rel="noopener"></a></p>
    </div>
    <div class="card">
      <h3>Ortopeda lub fizjoterapeuta</h3>
      <ul>
        <li>ból karku, pleców lub barków, który utrzymuje się dłużej niż kilka tygodni,</li>
        <li>ból nadgarstka, mrowienie palców (zwłaszcza w nocy),</li>
        <li>ograniczona ruchomość szyi lub pleców.</li>
      </ul>
      <p>Poradnia ortopedyczna – Przy Raszei: <a data-link="ortopedia" target="_blank" rel="noopener"></a><br>
         Fizjoterapeuta – Przy Raszei: <a data-link="fizjoterapeuta" target="_blank" rel="noopener"></a></p>
    </div>
    <div class="card">
      <h3>Neurolog</h3>
      <ul>
        <li>ból pleców lub karku promieniujący do ręki albo nogi,</li>
        <li>drętwienie lub osłabienie siły w rękach,</li>
        <li>nawracające, silne bóle głowy.</li>
      </ul>
      <p class="urgent"><strong>Pilnie (112):</strong> nagły, bardzo silny ból głowy, zaburzenia mowy, opadnięcie kącika ust, niedowład ręki lub nogi.</p>
      <p>Poradnia neurologiczna – Przy Raszei: <a data-link="neurologia" target="_blank" rel="noopener"></a></p>
    </div>
  </div>
  <p class="hint">Wtyczka i jej treści mają charakter edukacyjny i nie zastępują porady lekarskiej.</p>
</section>
<section id="prywatnosc">
  <h2>Prywatność</h2>
  <p>Wtyczka nie wysyła żadnych danych. Ustawienia i statystyki przerw są zapisane wyłącznie w Twojej przeglądarce. Nie ma kont, analityki ani reklam. Uprawnienia: <em>alarms</em> (odmierzanie czasu), <em>idle</em> (czy jesteś przy komputerze – bez rejestrowania, co robisz), <em>notifications</em> (przypomnienia), <em>storage</em> (zapis ustawień).</p>
</section>
<section id="zrodla">
  <h2>Źródła</h2>
  <ul class="sources">
    <li>American Academy of Ophthalmology – Computers, Digital Devices and Eye Strain.</li>
    <li>American Optometric Association – Computer Vision Syndrome.</li>
    <li>WHO guidelines on physical activity and sedentary behaviour, 2020.</li>
    <li>WHO guidelines on physical activity, sedentary behaviour and sleep for children under 5 years of age, 2019.</li>
    <li>International Myopia Institute – zalecenia dotyczące czasu spędzanego na zewnątrz.</li>
  </ul>
  <p>Opracowanie: Centrum Medyczne Przy Raszei, Poznań – <a data-link="clinic" target="_blank" rel="noopener"></a> · wszystkie profile kliniki: <a data-link="profiles" target="_blank" rel="noopener"></a></p>
</section>`,
  },

  en: {
    appName: '20-20-20 Break',
    appTagline: 'Eye and posture breaks for computer work',
    locale: 'en-GB',
    min: 'min',
    hours: 'h',
    seconds: 's',

    toggleTitle: 'Turn reminders on or off',
    toggleAria: 'Reminders on',
    timerEye: 'Eyes',
    timerMove: 'Move',
    breakNow: 'Break now',
    pause: 'Pause',
    pause30: '30 min',
    pause60: '1 hour',
    pause120: '2 hours',
    pauseTomorrow: 'until tomorrow',
    resume: 'Resume',
    today: 'Today',
    activeTime: 'Active time',
    eyeBreaks: 'Eye breaks',
    moveBreaks: 'Movement breaks',
    statsLine: '{done} done · {skipped} skipped',
    limitSuffix: ' / limit {limit}',
    off: 'off',
    statusDisabled: 'Reminders are off.',
    statusPaused: 'Paused until {time}.',
    statusOutside: 'Outside work hours ({start}–{end}).',
    statusAway: 'You seem to be away – timers resume when you are back.',
    statusRunning: 'Reminders are running.',
    weekAria: 'Active time over the last 7 days: {list}',
    settingsLink: 'Settings',
    setupLink: 'Workstation setup',
    tipsBy: 'Health tips by',
    clinicName: 'Centrum Medyczne Przy Raszei',

    badgeOff: 'off',
    badgePaused: 'paused until {time}',
    badgeOutside: 'outside work hours',
    badgeEye: 'eye break in {n} min',
    badgeMove: 'movement break in {n} min',
    notifEyeTitle: 'Eye break – 20 seconds',
    notifEyeMsg: 'Look at something at least 6 metres (20 feet) away for {n} s and blink a few times.',
    notifEyeTitleChild: 'Time for an eye break!',
    notifEyeMsgChild: 'Look out of the window at something far away – a tree, a house or a cloud – and count to 20.',
    notifMoveTitle: 'Movement break',
    notifMoveMsg: 'Stand up from your desk for {n} min. Click to see the exercises.',
    notifMoveTitleChild: 'Time to move!',
    notifMoveMsgChild: 'Stand up, stretch and do 10 jumping jacks or squats.',
    notifLimitTitle: "Today's screen-time limit is up",
    notifLimitMsg: 'Already {used} at the computer (limit: {limit}). Time to play away from the screen!',

    eyeKicker: 'Eye break',
    eyeTitle: 'Look into the distance – at least 6 metres',
    eyeTitleChild: 'Look far out of the window!',
    eyeLead: 'Take your eyes off the screen and look at a distant point, for example out of the window. This lets the muscle that focuses your eyes up close relax.',
    eyeLeadChild: 'Find something far away – a tree, a house or a cloud – and look at it until the counter reaches zero.',
    moveKicker: 'Movement break',
    moveTitle: 'Stand up from your desk',
    moveTitleChild: 'Time to move!',
    done: 'Done',
    snooze: 'In 5 minutes',
    skip: 'Skip',
    secondsLeft: '{n} seconds left',
    breakFinished: 'Break finished',
    eyeComplete: 'Well done! Your eyes got a rest.',
    moveComplete: 'Great! Back to work.',
    sourceEye: 'The 20-20-20 rule is recommended by the American Academy of Ophthalmology. Burning, blurred vision or headaches that do not go away despite breaks? ',
    linkEye: 'See an eye doctor – Przy Raszei, Poznań',
    linkEyeChild: "Children's eye doctor – Przy Raszei, Poznań",
    sourceMove: 'Exercise without pain – if a movement hurts, stop. Back or neck pain, or numb hands that persist? ',
    linkOrtho: 'Orthopaedist',
    or: ' · ',
    linkPhysio: 'physiotherapist',
    sourceMoveEnd: ' (Centrum Medyczne Przy Raszei, Poznań).',
    eyeTips: [
      'We blink much less often while looking at a screen. Close your eyes slowly now and blink a few times, closing your eyelids fully.',
      'Set screen brightness close to the brightness of the room – the screen should not "glow" in a dark room.',
      'The top edge of the monitor should be at or slightly below eye level, with the screen about 50–70 cm away.',
      'Ideally, keep the window to the side of the monitor, not behind it or behind you – this avoids glare and reflections.',
      'Dry, burning eyes at the end of the day? Humidifying the air and taking breaks more often helps. If symptoms persist, see an eye doctor.',
      'Do you wear glasses or contact lenses? An outdated prescription is a common cause of eye strain at the computer.',
    ],
    eyeTipsChild: [
      'Blink 10 times, like a butterfly flapping its wings!',
      'Find something green outside and look at it until the counter reaches zero.',
      'Playing outdoors is great for your eyes – ideally every day!',
    ],
    exercises: [
      { name: 'Stand up and walk', target: 'circulation, relief for the spine',
        steps: ['Stand up from your desk.', 'Walk around the room or to the window.', 'Drink some water.'] },
      { name: 'Shoulder rolls', target: 'shoulders, upper back',
        steps: ['Stand or sit up straight, arms relaxed by your sides.', 'Roll your shoulders in big circles backwards – 10 times.', 'Then 5 times forwards.'] },
      { name: 'Chin tuck', target: 'neck – counteracts pushing your head towards the screen',
        steps: ['Sit up straight, looking ahead.', 'Draw your head straight back until you get a "double chin" – without tilting.', 'Hold for 3 seconds, relax. Repeat 8–10 times.'] },
      { name: 'Side neck stretch', target: 'neck muscles',
        steps: ['Sit up straight, drop your shoulders.', 'Tilt your head to the right, ear towards the shoulder – without lifting the shoulder.', 'Hold for 15–20 s, then the left side.'] },
      { name: 'Chest opener', target: 'chest, posture',
        steps: ['Clasp your hands behind your back (or hold the back of the chair).', 'Squeeze your shoulder blades together and lift your chest slightly.', 'Breathe calmly for 20 s.'] },
      { name: 'Standing back extension', target: 'lower back after long sitting',
        steps: ['Stand with your hands on your hips or lower back.', 'Gently lean your upper body back, looking ahead.', 'Return upright. Repeat 5 times, without pain.'] },
      { name: 'Wrist stretch', target: 'wrists and forearms (mouse and keyboard work)',
        steps: ['Stretch one arm out in front, palm down.', 'With the other hand, gently pull the fingers down – 15 s.', 'Turn the palm up and pull the fingers down – 15 s. Switch arms.'] },
      { name: 'Calf raises', target: 'calves, circulation in the legs',
        steps: ['Stand up straight; you can hold the desk.', 'Rise onto your toes and slowly lower your heels.', '15 repetitions.'] },
      { name: 'Sit-to-stand', target: 'legs and glutes',
        steps: ['Sit on the edge of the chair, feet hip-width apart.', 'Stand up without using your hands, then sit down slowly.', '10 repetitions.'] },
      { name: 'Lunge hip stretch', target: 'hip flexors tightened by sitting',
        steps: ['Step forward, back knee slightly bent.', 'Push your hips forward, upper body straight – you feel a stretch at the front of the back thigh.', '20 s on each side.'] },
    ],

    optionsTitle: 'Settings – 20-20-20 Break',
    tocSettings: 'Settings',
    tocSetup: 'Workstation',
    tocEyes: 'Eyes',
    tocMove: 'Movement',
    tocKids: 'Children',
    tocDoctor: 'When to see a doctor',
    tocPrivacy: 'Privacy',
    welcomeTitle: 'The extension is running',
    welcomeHtml: '<p>Every <strong>20 minutes</strong> we will remind you to look at something at least <strong>6 metres (20 feet)</strong> away for <strong>20 seconds</strong>. About once an hour we will suggest a short movement break with exercises. If you step away from the computer for more than 5 minutes, the timers start again – that was a break too.</p><p>You can change the settings below at any time. Changes are saved immediately.</p>',
    settingsHeading: 'Settings',
    fsLanguage: 'Language',
    langAuto: 'Automatic (browser language)',
    fsEye: 'Eye break',
    eyeEnabled: 'Remind me to take eye breaks',
    everyMinutes: 'Every (minutes)',
    durationSeconds: 'Duration (seconds)',
    fsMove: 'Movement break',
    moveEnabled: 'Remind me to take movement breaks',
    fsMode: 'How to remind',
    modeWindow: 'Window with countdown and exercises',
    modeNotification: 'System notification only',
    sound: 'Sound at the end of a break',
    autoClose: 'Close the window when the break ends',
    showBadge: 'Show minutes to the next break on the icon',
    modeHint: 'When you are not using the keyboard or mouse (for example, watching a video), only a notification is shown instead of a window.',
    fsWork: 'Work hours',
    workHours: 'Remind me only during work hours',
    from: 'From',
    to: 'To',
    workDaysAria: 'Work days',
    days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    fsChild: 'Child mode',
    childMode: 'Turn on child mode (simpler messages, daily time limit)',
    childLimit: 'Daily active time limit (minutes)',
    childHint: 'Time is counted while the browser is open and the child is using the keyboard or mouse. It is an estimate: it does not include, for example, watching videos without touching the computer, or other devices.',
    saved: 'Saved.',
    resetDone: 'Default settings restored.',
    reset: 'Restore default settings',
    guideHtml: `
<section id="stanowisko">
  <h2>How to set up your workstation</h2>
  <ul>
    <li><strong>Distance:</strong> screen about 50–70 cm from your eyes, roughly an arm's length.</li>
    <li><strong>Height:</strong> top edge of the monitor at or slightly below eye level, so you look slightly down. With a laptop, a stand and a separate keyboard and mouse help.</li>
    <li><strong>Light:</strong> window to the side of the monitor, not behind it or behind you. Screen brightness similar to the room.</li>
    <li><strong>Chair:</strong> feet flat on the floor (or on a footrest), knees roughly level with your hips, back supported, lower back supported.</li>
    <li><strong>Arms:</strong> elbows close to your body, bent at roughly a right angle. Wrists straight, not bent upwards on the keyboard.</li>
    <li><strong>Text:</strong> enlarge the font (Ctrl + plus) instead of leaning towards the screen.</li>
  </ul>
</section>
<section id="oczy">
  <h2>Why your eyes get tired at a screen</h2>
  <p>When you look at something close, the eye keeps tensing the muscle responsible for focus (accommodation). On top of that, we blink noticeably less while looking at a screen, so the surface of the eye dries out faster. The result can be burning, a gritty feeling, blurred vision at the end of the day and headaches. This is known as <em>digital eye strain</em> (computer vision syndrome).</p>
  <p>The <strong>20-20-20</strong> rule (every 20 minutes, for 20 seconds, at 20 feet – about 6 m) is recommended by the American Academy of Ophthalmology and the American Optometric Association as a simple way to reduce these symptoms. It does not treat vision problems and does not replace an eye examination.</p>
</section>
<section id="ruch">
  <h2>Why movement breaks</h2>
  <p>The World Health Organization (WHO) 2020 guidelines recommend that adults limit the time they spend sitting and replace it with physical activity of any intensity, because even light movement brings benefits. Getting up from the desk every 30–60 minutes is common ergonomic advice. A short break relieves the spine, improves circulation in the legs and relaxes tense neck and shoulder muscles.</p>
  <p>The exercises are simple and safe for most people. Do them without pain. If you have a spine or joint condition, or an injury, ask an orthopaedist or physiotherapist which movements are right for you.</p>
</section>
<section id="dzieci">
  <h2>Children and screens</h2>
  <ul>
    <li>WHO (2019) recommends no screen time for children under 2, and no more than one hour a day for children aged 2–4 (less is better).</li>
    <li>Older children and teenagers also need clear rules: breaks, screens off before bedtime and time for physical activity.</li>
    <li>Research shows that time outdoors every day (about 2 hours is recommended) reduces the risk of children developing short-sightedness (myopia).</li>
    <li>Does your child squint, sit very close to the screen or a book, or complain of headaches? That is a reason to see a children's eye doctor.</li>
  </ul>
</section>
<section id="lekarz">
  <h2>When to see a doctor</h2>
  <div class="cards">
    <div class="card">
      <h3>Eye doctor</h3>
      <ul>
        <li>eye strain, burning or blurred vision that do not go away despite breaks,</li>
        <li>frequent headaches after computer work,</li>
        <li>your last eye test was more than 2 years ago.</li>
      </ul>
      <p class="urgent"><strong>Urgent:</strong> sudden loss of vision, eye pain, flashes of light, a "curtain" or a sudden shower of floaters in your field of vision.</p>
      <p>Ophthalmology – Przy Raszei, Poznań: <a data-link="okulistyka" target="_blank" rel="noopener"></a><br>
         Children's eye doctor – Przy Raszei, Poznań: <a data-link="okulistaDzieciecy" target="_blank" rel="noopener"></a></p>
    </div>
    <div class="card">
      <h3>Orthopaedist or physiotherapist</h3>
      <ul>
        <li>neck, back or shoulder pain lasting more than a few weeks,</li>
        <li>wrist pain, tingling fingers (especially at night),</li>
        <li>reduced mobility of the neck or back.</li>
      </ul>
      <p>Orthopaedics – Przy Raszei, Poznań: <a data-link="ortopedia" target="_blank" rel="noopener"></a><br>
         Physiotherapy – Przy Raszei, Poznań: <a data-link="fizjoterapeuta" target="_blank" rel="noopener"></a></p>
    </div>
    <div class="card">
      <h3>Neurologist</h3>
      <ul>
        <li>back or neck pain radiating to an arm or leg,</li>
        <li>numbness or weakness in the hands,</li>
        <li>recurring, severe headaches.</li>
      </ul>
      <p class="urgent"><strong>Call emergency services (112 / 911):</strong> sudden, very severe headache, difficulty speaking, a drooping corner of the mouth, weakness in an arm or leg.</p>
      <p>Neurology – Przy Raszei, Poznań: <a data-link="neurologia" target="_blank" rel="noopener"></a></p>
    </div>
  </div>
  <p class="hint">The extension and its content are for educational purposes only and are not a substitute for medical advice. Linked clinic pages are in Polish.</p>
</section>
<section id="prywatnosc">
  <h2>Privacy</h2>
  <p>The extension sends no data at all. Settings and break statistics are stored only in your browser. No accounts, analytics or ads. Permissions: <em>alarms</em> (timing), <em>idle</em> (whether you are at the computer – without recording what you do), <em>notifications</em> (reminders), <em>storage</em> (saving settings).</p>
</section>
<section id="zrodla">
  <h2>Sources</h2>
  <ul class="sources">
    <li>American Academy of Ophthalmology – Computers, Digital Devices and Eye Strain.</li>
    <li>American Optometric Association – Computer Vision Syndrome.</li>
    <li>WHO guidelines on physical activity and sedentary behaviour, 2020.</li>
    <li>WHO guidelines on physical activity, sedentary behaviour and sleep for children under 5 years of age, 2019.</li>
    <li>International Myopia Institute – recommendations on time spent outdoors.</li>
  </ul>
  <p>Prepared by Centrum Medyczne Przy Raszei, Poznań, Poland – <a data-link="clinic" target="_blank" rel="noopener"></a> · all clinic profiles: <a data-link="profiles" target="_blank" rel="noopener"></a></p>
</section>`,
  },
};

let LANG = 'pl';

function resolveLang(settings) {
  const pref = settings && settings.language;
  if (pref === 'pl' || pref === 'en') return pref;
  let ui = '';
  try { ui = (api.i18n && api.i18n.getUILanguage && api.i18n.getUILanguage()) || ''; } catch (_) { /* brak API */ }
  if (!ui && typeof navigator !== 'undefined') ui = navigator.language || '';
  return ui.toLowerCase().startsWith('pl') ? 'pl' : 'en';
}

function setLang(settings) {
  LANG = resolveLang(settings);
  if (typeof document !== 'undefined') document.documentElement.lang = LANG;
  return LANG;
}

function t(key, vars) {
  const v = STRINGS[LANG][key] ?? STRINGS.pl[key];
  if (typeof v !== 'string' || !vars) return v;
  return v.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? vars[k] : `{${k}}`));
}

function applyI18n(root = document) {
  for (const el of root.querySelectorAll('[data-i18n]')) el.textContent = t(el.dataset.i18n);
  for (const el of root.querySelectorAll('[data-i18n-html]')) el.innerHTML = t(el.dataset.i18nHtml); // treść statyczna z tego pliku
  for (const el of root.querySelectorAll('[data-i18n-attr]')) {
    for (const pair of el.dataset.i18nAttr.split(';')) {
      const [attr, key] = pair.split(':');
      el.setAttribute(attr.trim(), t(key.trim()));
    }
  }
}
