"""Składa grafiki do sklepów i katalogów (1280×800, logo 300×300) z surowych zrzutów interfejsu.

Użycie:  python tools/make_store_images.py <katalog_z_surowymi_zrzutami>
Surowe zrzuty (skala 2×): eye.png, move.png, popup.png, settings.png, doctor.png
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont

sys.path.insert(0, str(Path(__file__).resolve().parent))
from make_icons import eye_icon  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "store" / "screenshots"
W, H = 1280, 800
TEAL = (15, 118, 110)
TEAL_DARK = (10, 84, 78)
WHITE = (255, 255, 255)
SOFT = (204, 239, 233)

SLIDES = [
    ("eye.png", "1-przerwa-dla-oczu.png", "Co 20 minut –\n20 sekund w dal",
     "Okno z odliczaniem przypomina, by spojrzeć\nna coś oddalonego o co najmniej 6 metrów.\nZasada zalecana przez American Academy\nof Ophthalmology."),
    ("move.png", "2-przerwa-ruchowa.png", "Przerwy ruchowe\nz ćwiczeniami",
     "Co ok. 50 minut 2 minuty ćwiczeń przy biurku:\nkark, barki, plecy, nadgarstki i nogi.\n10 ćwiczeń w rotacji, krok po kroku."),
    ("popup.png", "3-liczniki-i-statystyki.png", "Liczniki, pauza\ni statystyki",
     "Czas do kolejnej przerwy, pauza na spotkanie\ni wykres aktywnej pracy z 7 dni.\nPo 5 minutach nieobecności liczniki\nstartują od nowa."),
    ("settings.png", "4-ustawienia.png", "Dopasuj do\nswojego dnia",
     "Godziny i dni pracy, długość przerw,\npowiadomienie lub okno, tryb dziecka\nz dziennym limitem czasu przed ekranem."),
    ("doctor.png", "5-kiedy-do-lekarza.png", "Poradnik\ni „Kiedy do lekarza”",
     "Jak ustawić monitor, krzesło i światło.\nObjawy, przy których warto iść do okulisty,\nortopedy, fizjoterapeuty lub neurologa."),
]


LANG_NOW = ["pl"]


def font(name: str, size: int):
    try:
        return ImageFont.truetype(name, size)
    except OSError:
        return ImageFont.load_default()


def background() -> Image.Image:
    img = Image.new("RGB", (W, H), TEAL)
    d = ImageDraw.Draw(img)
    for y in range(H):  # delikatny gradient pionowy
        t = y / H
        c = tuple(int(TEAL[i] * (1 - t) + TEAL_DARK[i] * t) for i in range(3))
        d.line([(0, y), (W, y)], fill=c)
    return img


def framed(shot: Image.Image, max_w: int, max_h: int) -> Image.Image:
    scale = min(max_w / shot.width, max_h / shot.height)
    shot = shot.resize((round(shot.width * scale), round(shot.height * scale)), Image.LANCZOS)
    radius = 14
    mask = Image.new("L", shot.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, shot.width - 1, shot.height - 1], radius=radius, fill=255)
    pad = 30
    layer = Image.new("RGBA", (shot.width + pad * 2, shot.height + pad * 2), (0, 0, 0, 0))
    shadow = Image.new("RGBA", layer.size, (0, 0, 0, 0))
    ImageDraw.Draw(shadow).rounded_rectangle([pad, pad + 8, pad + shot.width, pad + shot.height + 8], radius=radius, fill=(0, 0, 0, 110))
    layer = Image.alpha_composite(layer, shadow.filter(ImageFilter.GaussianBlur(14)))
    layer.paste(shot.convert("RGB"), (pad, pad), mask)
    return layer


def slide(raw: Path, title: str, body: str) -> Image.Image:
    img = background()
    d = ImageDraw.Draw(img)
    icon = eye_icon(64)
    img.paste(icon, (80, 96), icon)
    d.text((160, 108), BRAND[LANG_NOW[0]], font=font("segoeuib.ttf", 30), fill=WHITE)
    d.multiline_text((80, 220), title, font=font("segoeuib.ttf", 56), fill=WHITE, spacing=8)
    d.multiline_text((80, 400), body, font=font("segoeui.ttf", 24), fill=SOFT, spacing=10)
    d.text((80, 690), FOOTER[LANG_NOW[0]], font=font("segoeui.ttf", 20), fill=SOFT)

    shot = Image.open(raw)
    card = framed(shot, 560, 700)
    x = W - 70 - card.width + 30
    y = (H - card.height) // 2
    img.paste(card, (x, y), card)
    return img


SLIDES_EN = [
    ("eye.png", "1-eye-break.png", "Every 20 minutes –\n20 seconds far away",
     "A countdown window reminds you to look at\nsomething at least 6 metres (20 feet) away.\nRecommended by the American Academy\nof Ophthalmology."),
    ("move.png", "2-movement-break.png", "Movement breaks\nwith exercises",
     "About every 50 minutes, 2 minutes of desk\nexercises: neck, shoulders, back, wrists\nand legs. 10 exercises, step by step."),
    ("popup.png", "3-timers-and-stats.png", "Timers, pause\nand statistics",
     "Time to the next break, a pause for meetings\nand a 7-day chart of active time.\nAfter 5 minutes away, timers restart."),
    ("settings.png", "4-settings.png", "Fits your\nworking day",
     "Work hours and days, break length,\nwindow or notification, and a child mode\nwith a daily screen-time limit."),
    ("doctor.png", "5-when-to-see-a-doctor.png", "Guide and\n“When to see a doctor”",
     "How to set up your monitor, chair and light.\nSymptoms that call for an eye doctor,\northopaedist, physiotherapist or neurologist."),
]
FOOTER = {"pl": "Bez śledzenia · dane tylko w przeglądarce · przyraszei.pl",
          "en": "No tracking · data stays in your browser · przyraszei.pl"}
BRAND = {"pl": "Przerwa 20-20-20", "en": "20-20-20 Break"}


if __name__ == "__main__":
    raw_dir = Path(sys.argv[1])
    lang = sys.argv[2] if len(sys.argv) > 2 else "pl"
    out = OUT if lang == "pl" else OUT / lang
    out.mkdir(parents=True, exist_ok=True)
    LANG_NOW[0] = lang
    for src, dst, title, body in (SLIDES if lang == "pl" else SLIDES_EN):
        slide(raw_dir / src, title, body).save(out / dst, optimize=True)
    eye_icon(300).save(ROOT / "store" / "logo-300x300.png")
    print("OK", OUT)
