"""Generuje ikony wtyczki (oko na turkusowym tle) do src/icons/ oraz grafikę 440x280 dla sklepów."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "src" / "icons"
STORE = ROOT / "store"
TEAL = (15, 118, 110, 255)
WHITE = (255, 255, 255, 255)
SS = 8  # nadpróbkowanie dla gładkich krawędzi


def eye_icon(size: int) -> Image.Image:
    s = size * SS
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([0, 0, s - 1, s - 1], radius=int(s * 0.22), fill=TEAL)

    # kształt oka: część wspólna dwóch dużych okręgów
    w, cy = s * 0.78, s * 0.5
    h = s * 0.46 if size > 16 else s * 0.52
    r = (w * w / 4 + h * h / 4) / h
    left = (s - w) / 2
    mask_a = Image.new("L", (s, s), 0)
    mask_b = Image.new("L", (s, s), 0)
    ImageDraw.Draw(mask_a).ellipse([s / 2 - r, cy - h / 2, s / 2 + r, cy - h / 2 + 2 * r], fill=255)
    ImageDraw.Draw(mask_b).ellipse([s / 2 - r, cy + h / 2 - 2 * r, s / 2 + r, cy + h / 2], fill=255)
    lens = Image.new("L", (s, s), 0)
    lens.paste(mask_b, (0, 0), mask_a)
    lens_box = Image.new("L", (s, s), 0)
    ImageDraw.Draw(lens_box).rectangle([left, 0, left + w, s], fill=255)
    lens = Image.composite(lens, Image.new("L", (s, s), 0), lens_box)
    img.paste(WHITE, (0, 0), lens)

    # tęczówka i źrenica
    ir = h * 0.36
    d.ellipse([s / 2 - ir, cy - ir, s / 2 + ir, cy + ir], fill=TEAL)
    pr = ir * 0.45
    d.ellipse([s / 2 - pr, cy - pr, s / 2 + pr, cy + pr], fill=WHITE)
    return img.resize((size, size), Image.LANCZOS)


def promo() -> Image.Image:
    w, h = 440, 280
    img = Image.new("RGBA", (w, h), TEAL)
    icon = eye_icon(128)
    img.paste(icon, (36, (h - 128) // 2), icon)
    d = ImageDraw.Draw(img)
    try:
        big = ImageFont.truetype("segoeuib.ttf", 40)
        small = ImageFont.truetype("segoeui.ttf", 18)
    except OSError:
        big = small = ImageFont.load_default()
    d.text((190, 82), "20-20-20", font=big, fill=WHITE)
    d.multiline_text((190, 140), "Przerwy dla oczu\ni kręgosłupa\nprzy komputerze", font=small, fill=WHITE, spacing=4)
    return img


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    STORE.mkdir(parents=True, exist_ok=True)
    for size in (16, 32, 48, 128):
        eye_icon(size).save(OUT / f"icon-{size}.png")
    promo().convert("RGB").save(STORE / "promo-440x280.png")
    print("OK")
