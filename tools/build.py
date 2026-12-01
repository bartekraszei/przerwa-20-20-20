"""Buduje paczki wtyczki: dist/chrome (Chrome, Edge, Opera, Brave, Vivaldi) i dist/firefox + pliki .zip.

Użycie:  python tools/build.py
"""
import json
import shutil
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"
DIST = ROOT / "dist"
VERSION = "1.0.0"

BASE = {
    "manifest_version": 3,
    "name": "Przerwa 20-20-20 – oczy i kręgosłup",
    "short_name": "Przerwa 20-20-20",
    "version": VERSION,
    "description": "Przypomnienia 20-20-20 dla oczu i przerwy ruchowe z ćwiczeniami przy pracy z komputerem. Bez śledzenia, dane tylko lokalnie.",
    "homepage_url": "https://przyraszei.pl/",
    "icons": {str(s): f"icons/icon-{s}.png" for s in (16, 32, 48, 128)},
    "action": {
        "default_title": "Przerwa 20-20-20",
        "default_popup": "popup.html",
        "default_icon": {str(s): f"icons/icon-{s}.png" for s in (16, 32, 48)},
    },
    "options_ui": {"page": "options.html", "open_in_tab": True},
    "permissions": ["alarms", "idle", "notifications", "storage"],
}


def manifest(target: str) -> dict:
    m = json.loads(json.dumps(BASE))
    if target == "chrome":
        m["background"] = {"service_worker": "background.js"}
        m["minimum_chrome_version"] = "116"
    else:
        m["background"] = {"scripts": ["common.js", "background.js"]}
        m["browser_specific_settings"] = {
            "gecko": {
                "id": "przerwa-20-20-20@przyraszei.pl",
                "strict_min_version": "128.0",
                "data_collection_permissions": {"required": ["none"]},
            }
        }
    return m


def build(target: str) -> Path:
    out = DIST / target
    if out.exists():
        shutil.rmtree(out)
    shutil.copytree(SRC, out)
    (out / "manifest.json").write_text(json.dumps(manifest(target), ensure_ascii=False, indent=2), encoding="utf-8")
    zip_path = DIST / f"przerwa-20-20-20-{target}-{VERSION}.zip"
    with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as z:
        for f in sorted(out.rglob("*")):
            if f.is_file():
                z.write(f, f.relative_to(out).as_posix())
    return zip_path


if __name__ == "__main__":
    DIST.mkdir(exist_ok=True)
    for t in ("chrome", "firefox"):
        print(build(t))
