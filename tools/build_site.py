"""Generuje stronę narzędzia na GitHub Pages (katalog docs/): PL, EN i polityki prywatności.

Użycie:  python tools/build_site.py
Zasada: tekst każdego linku to pełny adres URL (bez anchorów tekstowych).
"""
import html
import json
import shutil
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
VERSION = (ROOT / "tools" / "build.py").read_text(encoding="utf-8").split('VERSION = "')[1].split('"')[0]

BASE = "https://bartekraszei.github.io/przerwa-20-20-20/"
REPO = "https://github.com/bartekraszei/przerwa-20-20-20"
GITLAB = "https://gitlab.com/bartekraszei/przerwa-20-20-20"
SOURCEFORGE = "https://sourceforge.net/projects/przerwa-20-20-20/"
SAASHUB = "https://www.saashub.com/20-20-20-break"
RELEASES = REPO + "/releases/latest"
CLINIC = "https://przyraszei.pl/"
PROFILES = "https://melioo.com/przy-raszei"
L = {
    "okulistyka": "https://przyraszei.pl/poradnie/okulistyka-poznan/",
    "okulistaDzieciecy": "https://przyraszei.pl/lekarz-specjalizacja/okulista-dzieciecy-poznan/",
    "ortopedia": "https://przyraszei.pl/poradnie/ortopedia-poznan/",
    "fizjoterapeuta": "https://przyraszei.pl/lekarz-specjalizacja/fizjoterapeuta-poznan/",
    "neurologia": "https://przyraszei.pl/poradnie/neurologia-poznan/",
}
PAGES = {
    "pl": {"home": BASE, "privacy": BASE + "prywatnosc/"},
    "en": {"home": BASE + "en/", "privacy": BASE + "privacy/"},
}


def a(url: str) -> str:
    """Link, którego tekstem jest sam adres URL."""
    u = html.escape(url)
    ext = "" if url.startswith(BASE) else ' rel="noopener"'
    return f'<a href="{u}"{ext}>{u}</a>'


def labeled(label: str, url: str) -> str:
    return f"{html.escape(label)}: {a(url)}"


T = {
    "pl": {
        "locale": "pl_PL",
        "title": "Przerwa 20-20-20 – wtyczka z przerwami dla oczu i kręgosłupa (Chrome, Edge, Opera, Firefox)",
        "desc": "Bezpłatne rozszerzenie przeglądarki: przypomnienia 20-20-20 dla oczu, przerwy ruchowe z ćwiczeniami i poradnik stanowiska pracy. Bez śledzenia. Treści: Centrum Medyczne Przy Raszei.",
        "name": "Przerwa 20-20-20",
        "tagline": "Przerwy dla oczu i kręgosłupa przy pracy z komputerem",
        "other": ("English version", "en"),
        "h1": "Przerwa 20-20-20 – wtyczka dla oczu i kręgosłupa",
        "lead": "Bezpłatne rozszerzenie do Chrome, Edge, Opery, Brave, Vivaldi i Firefoksa. Co 20 minut przypomina, żeby przez 20 sekund spojrzeć w dal, a mniej więcej co godzinę proponuje 2 minuty prostych ćwiczeń przy biurku. Treści przygotowało Centrum Medyczne Przy Raszei w Poznaniu.",
        "dl_h": "Pobierz",
        "dl": [
            ("Najnowsza wersja " + VERSION + " (GitHub)", RELEASES),
            ("Kod źródłowy", REPO),
        ],
        "stores_note": "Wtyczka czeka na publikację w Chrome Web Store, Microsoft Edge Add-ons, Firefox Add-ons i Opera Add-ons. Do tego czasu można ją zainstalować ręcznie (instrukcja niżej).",
        "shots": [
            ("1-przerwa-dla-oczu", "Okno przerwy dla oczu z 20-sekundowym odliczaniem i wskazówką"),
            ("2-przerwa-ruchowa", "Przerwa ruchowa z ćwiczeniami opisanymi krok po kroku"),
            ("3-liczniki-i-statystyki", "Okienko wtyczki z licznikami, pauzą i statystykami z 7 dni"),
            ("5-kiedy-do-lekarza", "Sekcja „Kiedy iść do lekarza” w ustawieniach"),
        ],
        "shots_dir": "pl",
        "feat_h": "Co robi wtyczka",
        "feat": [
            "<strong>Przerwa dla oczu</strong> – co 20 minut okno z 20-sekundowym odliczaniem i krótką wskazówką (ergonomia, mruganie, oświetlenie).",
            "<strong>Przerwa ruchowa</strong> – co ok. 50 minut 2-minutowy zestaw ćwiczeń na kark, barki, plecy, nadgarstki i nogi; 10 ćwiczeń w rotacji.",
            "<strong>Wykrywanie nieobecności</strong> – po 5 minutach z dala od komputera liczniki startują od nowa; przy oglądaniu filmu tylko powiadomienie zamiast okna.",
            "<strong>Godziny pracy i pauza</strong> – przypomnienia tylko w wybrane dni i godziny, pauza na spotkanie.",
            "<strong>Statystyki</strong> – czas aktywnej pracy oraz wykonane i pominięte przerwy z ostatnich 7 dni.",
            "<strong>Tryb dziecka</strong> – prostsze komunikaty i dzienny limit czasu przed ekranem.",
            "<strong>Polski i angielski</strong> – język przeglądarki albo wybrany w ustawieniach.",
        ],
        "rule_h": "Czym jest zasada 20-20-20?",
        "rule": "Co 20 minut patrz przez 20 sekund na obiekt oddalony o co najmniej 20 stóp, czyli ok. 6 metrów. Podczas pracy z bliska oko stale napina mięsień odpowiedzialny za ostrość widzenia, a przy ekranie mrugamy wyraźnie rzadziej. Krótkie spojrzenie w dal pozwala oczom odpocząć. Zasadę zalecają American Academy of Ophthalmology i American Optometric Association. Nie leczy wad wzroku i nie zastąpi badania okulistycznego.",
        "setup_h": "Jak ustawić stanowisko pracy",
        "setup": [
            "Monitor ok. 50–70 cm od oczu, górna krawędź na wysokości oczu lub nieco niżej.",
            "Okno z boku monitora, jasność ekranu zbliżona do jasności pokoju.",
            "Stopy płasko na podłodze, plecy oparte, łokcie zgięte mniej więcej pod kątem prostym, nadgarstki proste.",
            "Powiększ czcionkę (Ctrl + plus) zamiast przybliżać się do ekranu.",
        ],
        "doc_h": "Kiedy iść do lekarza",
        "doc": [
            ("Okulista", [
                "zmęczenie oczu, pieczenie lub zamazane widzenie, które nie mijają mimo przerw",
                "częste bóle głowy po pracy przy komputerze",
                "ostatnie badanie wzroku ponad 2 lata temu",
            ], "Pilnie: nagłe pogorszenie widzenia, ból oka, błyski, „zasłona” lub nagły wysyp mętów w polu widzenia.",
             [("Poradnia okulistyczna", L["okulistyka"]), ("Okulista dziecięcy", L["okulistaDzieciecy"])]),
            ("Ortopeda lub fizjoterapeuta", [
                "ból karku, pleców lub barków trwający dłużej niż kilka tygodni",
                "ból nadgarstka, mrowienie palców (zwłaszcza w nocy)",
                "ograniczona ruchomość szyi lub pleców",
            ], "", [("Poradnia ortopedyczna", L["ortopedia"]), ("Fizjoterapeuta", L["fizjoterapeuta"])]),
            ("Neurolog", [
                "ból pleców lub karku promieniujący do ręki albo nogi",
                "drętwienie lub osłabienie siły w rękach",
                "nawracające, silne bóle głowy",
            ], "Pilnie (112): nagły, bardzo silny ból głowy, zaburzenia mowy, opadnięcie kącika ust, niedowład ręki lub nogi.",
             [("Poradnia neurologiczna", L["neurologia"])]),
        ],
        "doc_note": "Wtyczka i ta strona mają charakter edukacyjny i nie zastępują porady lekarskiej.",
        "inst_h": "Instalacja ręczna (zanim wtyczka trafi do sklepów)",
        "inst": [
            "Pobierz paczkę ze strony wydania (adres wyżej): <code>przerwa-20-20-20-chrome-*.zip</code> dla Chrome, Edge, Opery, Brave i Vivaldi albo <code>przerwa-20-20-20-firefox-*.zip</code> dla Firefoksa.",
            "Chrome i pochodne: rozpakuj paczkę, otwórz <code>chrome://extensions</code>, włącz „Tryb dewelopera” i wybierz „Załaduj rozpakowane”.",
            "Firefox: otwórz <code>about:debugging#/runtime/this-firefox</code>, wybierz „Załaduj tymczasowy dodatek” i wskaż plik <code>manifest.json</code> z rozpakowanej paczki.",
        ],
        "priv_h": "Prywatność",
        "priv": "Wtyczka nie wysyła żadnych danych: nie ma kont, analityki, reklam ani połączeń z serwerem. Ustawienia i statystyki zostają w przeglądarce. Pełna polityka prywatności:",
        "src_h": "Źródła",
        "src": [
            "American Academy of Ophthalmology – Computers, Digital Devices and Eye Strain",
            "American Optometric Association – Computer Vision Syndrome",
            "WHO – wytyczne dotyczące aktywności fizycznej i siedzącego trybu życia (2020)",
            "WHO – wytyczne dla dzieci poniżej 5. roku życia (2019)",
        ],
        "foot": [
            ("Treści medyczne: Centrum Medyczne Przy Raszei, Poznań", CLINIC),
            ("Wszystkie profile kliniki", PROFILES),
            ("Kod (GitHub)", REPO),
            ("Kopia kodu (GitLab)", GITLAB),
            ("SourceForge", SOURCEFORGE),
            ("SaaSHub", SAASHUB),
        ],
        "foot_addr": "ul. Michała Barzyńskiego 6, 60-866 Poznań · rejestracja@przyraszei.pl",
        "back": "Strona główna wtyczki",
        "license": "Licencja MIT",
    },
    "en": {
        "locale": "en_GB",
        "title": "20-20-20 Break – eye and posture break reminder extension (Chrome, Edge, Opera, Firefox)",
        "desc": "Free browser extension: 20-20-20 eye-break reminders, guided desk-exercise breaks and a workstation guide. No tracking. Health content by Centrum Medyczne Przy Raszei.",
        "name": "20-20-20 Break",
        "tagline": "Eye and posture breaks for computer work",
        "other": ("Wersja polska", "pl"),
        "h1": "20-20-20 Break – eye and posture break reminders",
        "lead": "A free extension for Chrome, Edge, Opera, Brave, Vivaldi and Firefox. Every 20 minutes it reminds you to look into the distance for 20 seconds, and about once an hour it suggests 2 minutes of simple desk exercises. Health content by Centrum Medyczne Przy Raszei, a medical centre in Poznań, Poland.",
        "dl_h": "Download",
        "dl": [
            ("Latest version " + VERSION + " (GitHub)", RELEASES),
            ("Source code", REPO),
        ],
        "stores_note": "The extension is awaiting publication in the Chrome Web Store, Microsoft Edge Add-ons, Firefox Add-ons and Opera Add-ons. Until then you can install it manually (instructions below).",
        "shots": [
            ("1-eye-break", "Eye break window with a 20-second countdown and a tip"),
            ("2-movement-break", "Movement break with step-by-step exercises"),
            ("3-timers-and-stats", "Extension popup with timers, pause and 7-day statistics"),
            ("5-when-to-see-a-doctor", "The “When to see a doctor” section in the settings"),
        ],
        "shots_dir": "en",
        "feat_h": "What it does",
        "feat": [
            "<strong>Eye breaks</strong> – every 20 minutes a window with a 20-second countdown and a short tip (ergonomics, blinking, lighting).",
            "<strong>Movement breaks</strong> – about every 50 minutes, a 2-minute set of exercises for neck, shoulders, back, wrists and legs; 10 exercises in rotation.",
            "<strong>Knows when you are away</strong> – after 5 minutes away, timers restart; while you watch a video, only a notification is shown.",
            "<strong>Work hours and pause</strong> – reminders only on selected days and hours, pause for meetings.",
            "<strong>Statistics</strong> – active time plus completed and skipped breaks over the last 7 days.",
            "<strong>Child mode</strong> – simpler messages and a daily screen-time limit.",
            "<strong>English and Polish</strong> – follows the browser language or the one chosen in settings.",
        ],
        "rule_h": "What is the 20-20-20 rule?",
        "rule": "Every 20 minutes, look at something at least 20 feet (about 6 metres) away for 20 seconds. Near work keeps the eye's focusing muscle contracted, and we blink much less while looking at a screen. A short look into the distance lets the eyes rest. The rule is recommended by the American Academy of Ophthalmology and the American Optometric Association. It does not treat vision problems and does not replace an eye examination.",
        "setup_h": "How to set up your workstation",
        "setup": [
            "Monitor about 50–70 cm from your eyes, top edge at or slightly below eye level.",
            "Window to the side of the monitor, screen brightness similar to the room.",
            "Feet flat on the floor, back supported, elbows bent at roughly a right angle, wrists straight.",
            "Enlarge the font (Ctrl + plus) instead of leaning towards the screen.",
        ],
        "doc_h": "When to see a doctor",
        "doc": [
            ("Eye doctor", [
                "eye strain, burning or blurred vision that do not go away despite breaks",
                "frequent headaches after computer work",
                "last eye test more than 2 years ago",
            ], "Urgent: sudden loss of vision, eye pain, flashes of light, a “curtain” or a sudden shower of floaters.",
             [("Ophthalmology (Poznań, Polish page)", L["okulistyka"]), ("Children's eye doctor (Poznań, Polish page)", L["okulistaDzieciecy"])]),
            ("Orthopaedist or physiotherapist", [
                "neck, back or shoulder pain lasting more than a few weeks",
                "wrist pain, tingling fingers (especially at night)",
                "reduced mobility of the neck or back",
            ], "", [("Orthopaedics (Poznań, Polish page)", L["ortopedia"]), ("Physiotherapy (Poznań, Polish page)", L["fizjoterapeuta"])]),
            ("Neurologist", [
                "back or neck pain radiating to an arm or leg",
                "numbness or weakness in the hands",
                "recurring, severe headaches",
            ], "Call emergency services (112 / 911): sudden, very severe headache, difficulty speaking, a drooping corner of the mouth, weakness in an arm or leg.",
             [("Neurology (Poznań, Polish page)", L["neurologia"])]),
        ],
        "doc_note": "The extension and this page are for educational purposes only and are not a substitute for medical advice.",
        "inst_h": "Manual installation (until the extension is in the stores)",
        "inst": [
            "Download a package from the release page (address above): <code>przerwa-20-20-20-chrome-*.zip</code> for Chrome, Edge, Opera, Brave and Vivaldi, or <code>przerwa-20-20-20-firefox-*.zip</code> for Firefox.",
            "Chrome and Chromium browsers: unzip, open <code>chrome://extensions</code>, enable “Developer mode” and choose “Load unpacked”.",
            "Firefox: open <code>about:debugging#/runtime/this-firefox</code>, choose “Load Temporary Add-on” and select <code>manifest.json</code> from the unzipped package.",
        ],
        "priv_h": "Privacy",
        "priv": "The extension sends no data at all: no accounts, analytics, ads or server connections. Settings and statistics stay in your browser. Full privacy policy:",
        "src_h": "Sources",
        "src": [
            "American Academy of Ophthalmology – Computers, Digital Devices and Eye Strain",
            "American Optometric Association – Computer Vision Syndrome",
            "WHO guidelines on physical activity and sedentary behaviour (2020)",
            "WHO guidelines on physical activity, sedentary behaviour and sleep for children under 5 years of age (2019)",
        ],
        "foot": [
            ("Health content: Centrum Medyczne Przy Raszei, Poznań, Poland", CLINIC),
            ("All clinic profiles", PROFILES),
            ("Source code (GitHub)", REPO),
            ("Source mirror (GitLab)", GITLAB),
            ("SourceForge", SOURCEFORGE),
            ("SaaSHub", SAASHUB),
        ],
        "foot_addr": "ul. Michała Barzyńskiego 6, 60-866 Poznań, Poland · rejestracja@przyraszei.pl",
        "back": "Extension home page",
        "license": "MIT licence",
    },
}

PRIVACY = {
    "pl": ("Polityka prywatności – Przerwa 20-20-20", "Polityka prywatności rozszerzenia Przerwa 20-20-20", ROOT / "store" / "POLITYKA-PRYWATNOSCI.md"),
    "en": ("Privacy policy – 20-20-20 Break", "Privacy policy of the 20-20-20 Break extension", ROOT / "PRIVACY.md"),
}


def head(lang: str, title: str, desc: str, page: str, rel: str) -> str:
    alt = "en" if lang == "pl" else "pl"
    return f"""<!doctype html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>{html.escape(title)}</title>
<meta name="description" content="{html.escape(desc)}">
<link rel="canonical" href="{PAGES[lang][page]}">
<link rel="alternate" hreflang="{lang}" href="{PAGES[lang][page]}">
<link rel="alternate" hreflang="{alt}" href="{PAGES[alt][page]}">
<link rel="alternate" hreflang="x-default" href="{PAGES['en'][page]}">
<meta property="og:type" content="website">
<meta property="og:title" content="{html.escape(title)}">
<meta property="og:description" content="{html.escape(desc)}">
<meta property="og:url" content="{PAGES[lang][page]}">
<meta property="og:locale" content="{T[lang]['locale']}">
<meta property="og:image" content="{BASE}assets/screens/{T[lang]['shots_dir']}/{T[lang]['shots'][0][0]}.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{rel}assets/icon-128.png">
<link rel="stylesheet" href="{rel}assets/site.css">
</head>
<body>
"""


def header(lang: str, page: str, rel: str) -> str:
    t = T[lang]
    other_label, other_lang = t["other"]
    return f"""<header class="top">
  <a class="brand" href="{PAGES[lang]['home']}"><img src="{rel}assets/icon-128.png" alt="" width="40" height="40"> <span>{html.escape(t['name'])}</span></a>
  <p class="lang">{labeled(other_label, PAGES[other_lang][page])}</p>
</header>
"""


def footer(lang: str) -> str:
    t = T[lang]
    items = "\n".join(f"    <li>{labeled(lbl, url)}</li>" for lbl, url in t["foot"])
    return f"""<footer class="foot">
  <ul>
{items}
  </ul>
  <p>{html.escape(t['foot_addr'])}</p>
  <p>{html.escape(t['license'])} · v{VERSION}</p>
</footer>
</body>
</html>
"""


def jsonld(lang: str) -> str:
    t = T[lang]
    data = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": t["name"],
        "alternateName": T["en" if lang == "pl" else "pl"]["name"],
        "applicationCategory": "HealthApplication",
        "applicationSubCategory": "Browser extension",
        "operatingSystem": "Chrome, Edge, Opera, Brave, Vivaldi, Firefox",
        "softwareVersion": VERSION,
        "inLanguage": ["pl", "en"],
        "isAccessibleForFree": True,
        "offers": {"@type": "Offer", "price": "0", "priceCurrency": "PLN"},
        "description": t["desc"],
        "url": PAGES[lang]["home"],
        "downloadUrl": RELEASES,
        "license": "https://opensource.org/license/mit",
        "codeRepository": REPO,
        "sameAs": [REPO, GITLAB, SOURCEFORGE, SAASHUB],
        "screenshot": [f"{BASE}assets/screens/{t['shots_dir']}/{s}.png" for s, _ in t["shots"]],
        "publisher": {
            "@type": "MedicalClinic",
            "name": "Centrum Medyczne Przy Raszei",
            "url": CLINIC,
            "sameAs": [PROFILES, "https://github.com/bartekraszei", "https://gitlab.com/bartekraszei", "https://sourceforge.net/u/bartekraszei/profile/"],
            "address": {
                "@type": "PostalAddress",
                "streetAddress": "ul. Michała Barzyńskiego 6",
                "postalCode": "60-866",
                "addressLocality": "Poznań",
                "addressCountry": "PL",
            },
        },
    }
    return '<script type="application/ld+json">\n' + json.dumps(data, ensure_ascii=False, indent=2) + "\n</script>\n"


def home(lang: str) -> str:
    t = T[lang]
    rel = "" if lang == "pl" else "../"
    shots = []
    for i, (name, alt) in enumerate(t["shots"]):
        prio = ' fetchpriority="high"' if i == 0 else ' loading="lazy"'
        shots.append(
            f'    <figure><img src="{rel}assets/screens/{t["shots_dir"]}/{name}.webp" alt="{html.escape(alt)}" width="1280" height="800"{prio}>'
            f"<figcaption>{html.escape(alt)}</figcaption></figure>"
        )
    cards = []
    for title, items, urgent, links in t["doc"]:
        lis = "".join(f"<li>{html.escape(x)}</li>" for x in items)
        urg = f'<p class="urgent">{html.escape(urgent)}</p>' if urgent else ""
        lk = "<br>".join(labeled(lbl, url) for lbl, url in links)
        cards.append(f'    <div class="card"><h3>{html.escape(title)}</h3><ul>{lis}</ul>{urg}<p class="links">{lk}</p></div>')
    dl = "\n".join(f"    <li>{labeled(lbl, url)}</li>" for lbl, url in t["dl"])
    feats = "\n".join(f"    <li>{f}</li>" for f in t["feat"])
    setup = "\n".join(f"    <li>{html.escape(x)}</li>" for x in t["setup"])
    inst = "\n".join(f"    <li>{x}</li>" for x in t["inst"])
    src = "\n".join(f"    <li>{html.escape(x)}</li>" for x in t["src"])
    return (
        head(lang, t["title"], t["desc"], "home", rel)
        + header(lang, "home", rel)
        + f"""<main>
<section class="hero">
  <h1>{html.escape(t['h1'])}</h1>
  <p class="lead">{html.escape(t['lead'])}</p>
  <h2 class="dl-h">{html.escape(t['dl_h'])}</h2>
  <ul class="dl">
{dl}
  </ul>
  <p class="note">{html.escape(t['stores_note'])}</p>
</section>

<section class="shots">
{chr(10).join(shots)}
</section>

<section>
  <h2>{html.escape(t['feat_h'])}</h2>
  <ul class="feat">
{feats}
  </ul>
</section>

<section>
  <h2>{html.escape(t['rule_h'])}</h2>
  <p>{html.escape(t['rule'])}</p>
</section>

<section>
  <h2>{html.escape(t['setup_h'])}</h2>
  <ul>
{setup}
  </ul>
</section>

<section id="doctor">
  <h2>{html.escape(t['doc_h'])}</h2>
  <div class="cards">
{chr(10).join(cards)}
  </div>
  <p class="note">{html.escape(t['doc_note'])}</p>
</section>

<section id="install">
  <h2>{html.escape(t['inst_h'])}</h2>
  <ol>
{inst}
  </ol>
</section>

<section>
  <h2>{html.escape(t['priv_h'])}</h2>
  <p>{html.escape(t['priv'])} {a(PAGES[lang]['privacy'])}</p>
</section>

<section>
  <h2>{html.escape(t['src_h'])}</h2>
  <ul class="src">
{src}
  </ul>
</section>
</main>
{jsonld(lang)}"""
        + footer(lang)
    )


def md_to_html(md: str) -> str:
    """Minimalna konwersja polityki prywatności (nagłówki, listy, akapity, **pogrubienia**, URL-e)."""
    import re

    out, in_list = [], False
    for raw in md.splitlines():
        line = raw.strip()
        if not line or line == "---" or line.startswith("*Do opublikowania"):
            if in_list:
                out.append("</ul>")
                in_list = False
            continue
        esc = html.escape(line)
        esc = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", esc)
        esc = re.sub(r"`([^`]+)`", r"<code>\1</code>", esc)
        esc = re.sub(r"(https://[^\s)<]+[^\s)<.,])", lambda m: f'<a href="{m.group(1)}" rel="noopener">{m.group(1)}</a>', esc)
        if line.startswith("# "):
            continue  # tytuł strony dajemy osobno
        if line.startswith("## "):
            out.append(f"<h2>{esc[3:]}</h2>")
        elif line.startswith("- "):
            if not in_list:
                out.append("<ul>")
                in_list = True
            out.append(f"<li>{esc[2:]}</li>")
        else:
            if in_list:
                out.append("</ul>")
                in_list = False
            out.append(f"<p>{esc}</p>")
    if in_list:
        out.append("</ul>")
    return "\n".join(out)


def privacy(lang: str) -> str:
    title, h1, src = PRIVACY[lang]
    body = md_to_html(src.read_text(encoding="utf-8"))
    rel = "../"
    return (
        head(lang, title, h1, "privacy", rel)
        + header(lang, "privacy", rel)
        + f"""<main class="doc">
<h1>{html.escape(h1)}</h1>
{body}
<p>{labeled(T[lang]['back'], PAGES[lang]['home'])}</p>
</main>
"""
        + footer(lang)
    )


def assets():
    out = DOCS / "assets"
    (out / "screens" / "pl").mkdir(parents=True, exist_ok=True)
    (out / "screens" / "en").mkdir(parents=True, exist_ok=True)
    shutil.copy(ROOT / "src" / "icons" / "icon-128.png", out / "icon-128.png")
    for lang, d in (("pl", ROOT / "store" / "screenshots"), ("en", ROOT / "store" / "screenshots" / "en")):
        for name, _ in T[lang]["shots"]:
            png = d / f"{name}.png"
            shutil.copy(png, out / "screens" / lang / f"{name}.png")  # og:image / JSON-LD
            Image.open(png).convert("RGB").save(out / "screens" / lang / f"{name}.webp", quality=82, method=6)


def sitemap() -> str:
    urls = "\n".join(
        f"  <url><loc>{u}</loc></url>" for lang in ("pl", "en") for u in (PAGES[lang]["home"], PAGES[lang]["privacy"])
    )
    return f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{urls}\n</urlset>\n'


if __name__ == "__main__":
    assets()
    (DOCS / ".nojekyll").write_text("", encoding="utf-8")
    (DOCS / "index.html").write_text(home("pl"), encoding="utf-8")
    (DOCS / "en").mkdir(exist_ok=True)
    (DOCS / "en" / "index.html").write_text(home("en"), encoding="utf-8")
    (DOCS / "prywatnosc").mkdir(exist_ok=True)
    (DOCS / "prywatnosc" / "index.html").write_text(privacy("pl"), encoding="utf-8")
    (DOCS / "privacy").mkdir(exist_ok=True)
    (DOCS / "privacy" / "index.html").write_text(privacy("en"), encoding="utf-8")
    (DOCS / "sitemap.xml").write_text(sitemap(), encoding="utf-8")
    print("OK", VERSION)
