# 20-20-20 Break (Przerwa 20-20-20) – eye and posture breaks

A browser extension (Manifest V3) that reminds you to rest your eyes and move while working at a computer. One codebase runs on **Chrome, Edge, Opera, Brave, Vivaldi and Firefox**.

Health content prepared by **Centrum Medyczne Przy Raszei** (https://przyraszei.pl/), a private medical centre in Poznań, Poland. The interface is available in **English and Polish**: it follows the browser language and can be switched in the settings.

Current version: **1.1.2** – downloads: https://github.com/bartekraszei/przerwa-20-20-20/releases/latest

Website: https://bartekraszei.github.io/przerwa-20-20-20/ (Polish) · https://bartekraszei.github.io/przerwa-20-20-20/en/ (English) · Privacy policy: https://bartekraszei.github.io/przerwa-20-20-20/privacy/

Runs 100% locally: no network requests, no accounts, no analytics, no remote code.

<p>
  <img src="docs/screenshots/eye-break.png" alt="Eye break window with a 20-second countdown" width="260">
  <img src="docs/screenshots/popup.png" alt="Popup with timers, pause and 7-day statistics" width="230">
  <img src="docs/screenshots/move-break.png" alt="Movement break with desk exercises" width="200">
</p>

## Find it on

- Website (English): https://bartekraszei.github.io/przerwa-20-20-20/en/
- Website (Polish): https://bartekraszei.github.io/przerwa-20-20-20/
- Privacy policy: https://bartekraszei.github.io/przerwa-20-20-20/privacy/
- Downloads (latest release): https://github.com/bartekraszei/przerwa-20-20-20/releases/latest
- GitHub: https://github.com/bartekraszei/przerwa-20-20-20
- GitLab mirror: https://gitlab.com/bartekraszei/przerwa-20-20-20
- SourceForge: https://sourceforge.net/projects/przerwa-20-20-20/
- SaaSHub: https://www.saashub.com/20-20-20-break
- Centrum Medyczne Przy Raszei: https://przyraszei.pl/
- All clinic profiles: https://melioo.com/przy-raszei

## The 20-20-20 rule

Every **20 minutes**, look at something at least **20 feet (about 6 m)** away for **20 seconds**. Near work keeps the eye's focusing muscle contracted, and we blink much less while looking at a screen. A short look into the distance helps reduce symptoms of digital eye strain: burning, dryness, blurred vision and headaches. The rule is recommended by the American Academy of Ophthalmology and the American Optometric Association.

## Features

- **Eye breaks.** A small window with a 20-second countdown and a rotating tip about ergonomics, blinking or lighting.
- **Movement breaks.** About every 50 minutes, a 2-minute set of desk exercises for neck, shoulders, back, wrists and legs. Ten exercises rotate, each with step-by-step instructions.
- **Knows when you are away.** After 5 minutes without keyboard or mouse input (or a locked screen), timers restart. While you watch a video, a notification is shown instead of a window. After the computer wakes from sleep, no break window pops up straight away.
- **Work hours and pause.** Reminders only on selected days and hours, and a pause for 30 min, 1 h, 2 h or until tomorrow.
- **Statistics.** Active time plus completed and skipped breaks, with a 7-day chart. The toolbar badge shows minutes to the next break.
- **Child mode.** Simpler messages and a daily screen-time limit.
- **Workstation guide.** Monitor distance and height, lighting, chair and arm position, recommendations for children (WHO), and a "when to see a doctor" section with urgent symptoms.

## Install

Store listings are on the way:

- Chrome Web Store: pending
- Microsoft Edge Add-ons: pending
- Firefox Add-ons (AMO): pending
- Opera Add-ons: pending

Brave and Vivaldi will be able to install it from the Chrome Web Store listing.

Until then, download the zip from Releases (https://github.com/bartekraszei/przerwa-20-20-20/releases) and load it manually:

- **Chrome / Edge / Opera / Brave:** unzip `przerwa-20-20-20-chrome-*.zip` → open `chrome://extensions` → enable **Developer mode** → **Load unpacked** → select the unzipped folder.
- **Firefox:** `about:debugging#/runtime/this-firefox` → **Load Temporary Add-on** → select `manifest.json` from the unzipped `przerwa-20-20-20-firefox-*.zip`.

## Permissions and privacy

| Permission | Why |
|---|---|
| `alarms` | Count down to the next break, even while the popup is closed. |
| `idle` | Check whether the computer is in use (active, idle or locked). Pages you visit and anything you type are never recorded. |
| `notifications` | Show break reminders. |
| `storage` | Save settings and break statistics locally (last 14 days). |

There are no host permissions: the extension cannot read the pages you visit. Links to przyraszei.pl include UTM parameters so the clinic can count visits from the extension. See https://github.com/bartekraszei/przerwa-20-20-20/blob/main/PRIVACY.md.

## Build

The manifest is generated per browser, so `src/` has no `manifest.json`.

```bash
python tools/build.py        # → dist/chrome, dist/firefox and versioned .zip files
python tools/make_icons.py   # regenerate icons (needs Pillow)
```

```
src/
  common.js       settings, links, shared helpers
  i18n.js         English and Polish strings (UI, exercises, guide)
  _locales/       extension name and description per language
  background.js   break scheduling, idle detection, statistics, badge
  popup.*         toolbar popup
  break.*         break window (countdown, exercises, tips)
  options.*       settings, workstation guide, "when to see a doctor"
  icons/          16–128 px icons
tools/            build and icon scripts
docs/             GitHub Pages website (generated by tools/build_site.py) and README screenshots
```

The version is set in `tools/build.py` (`VERSION`); keep it in sync with https://github.com/bartekraszei/przerwa-20-20-20/blob/main/CHANGELOG.md.

## Sources

- American Academy of Ophthalmology: Computers, Digital Devices and Eye Strain
- American Optometric Association: Computer Vision Syndrome
- WHO guidelines on physical activity and sedentary behaviour (2020)
- WHO guidelines on physical activity, sedentary behaviour and sleep for children under 5 years of age (2019)

The extension is for educational purposes only and is not a substitute for medical advice.

---

## Po polsku

**Przerwa 20-20-20** (po angielsku *20-20-20 Break*) to bezpłatna wtyczka do przeglądarki, która przypomina o przerwach przy pracy z komputerem. Co 20 minut przez 20 sekund patrzysz w dal (co najmniej 6 m). Mniej więcej co godzinę dostajesz 2-minutowy zestaw ćwiczeń na kark, plecy i nadgarstki. Wtyczka ma też tryb dziecka z dziennym limitem czasu przed ekranem, poradnik ustawienia stanowiska pracy i sekcję „Kiedy iść do lekarza”. Nie wysyła żadnych danych. Interfejs jest po polsku i po angielsku: wtyczka dobiera język przeglądarki, a w ustawieniach można go zmienić.

Strona wtyczki: https://bartekraszei.github.io/przerwa-20-20-20/ · polityka prywatności: https://bartekraszei.github.io/przerwa-20-20-20/prywatnosc/
Kopie i katalogi: https://gitlab.com/bartekraszei/przerwa-20-20-20 · https://sourceforge.net/projects/przerwa-20-20-20/ · https://www.saashub.com/20-20-20-break

Treści przygotowało Centrum Medyczne Przy Raszei (https://przyraszei.pl/) w Poznaniu. Jeśli zmęczenie oczu lub bóle pleców nie mijają mimo przerw, warto skonsultować się ze specjalistą:

- Poradnia okulistyczna: https://przyraszei.pl/poradnie/okulistyka-poznan/
- Okulista dziecięcy: https://przyraszei.pl/lekarz-specjalizacja/okulista-dzieciecy-poznan/
- Poradnia ortopedyczna: https://przyraszei.pl/poradnie/ortopedia-poznan/
- Fizjoterapeuta: https://przyraszei.pl/lekarz-specjalizacja/fizjoterapeuta-poznan/
- Poradnia neurologiczna: https://przyraszei.pl/poradnie/neurologia-poznan/

Wszystkie profile kliniki (Instagram, Facebook, ZnanyLekarz, Booksy, Google Maps) w jednym miejscu: https://melioo.com/przy-raszei.

## License

MIT (https://github.com/bartekraszei/przerwa-20-20-20/blob/main/LICENSE)
