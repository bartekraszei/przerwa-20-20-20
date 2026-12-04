# Changelog

All notable changes to Przerwa 20-20-20 are documented here.

The format is based on Keep a Changelog (https://keepachangelog.com/en/1.1.0/), and this project adheres to Semantic Versioning (https://semver.org/spec/v2.0.0.html).

The version here matches `VERSION` in `tools/build.py`. Keep them in sync with every release.

## [1.2.1] – 2026-12-05

### Changed
- README and the English website no longer link the clinic's website; it is linked once per platform, from the project's main page only.

## [1.2.0] – 2026-12-05

### Changed
- The clinic's website is now linked from one place only: the "Sources" section of the settings page. The break windows and the popup name the clinic without a link.
- README, privacy policy and website list every address once; the clinic is linked only from the main description.

## [1.1.3] – 2026-12-02

### Changed
- Removed links to individual clinic pages from the break windows, the settings guide, the website and the README.

## [1.1.2] – 2026-12-01

### Added
- Website on GitHub Pages: https://bartekraszei.github.io/przerwa-20-20-20/ (Polish), https://bartekraszei.github.io/przerwa-20-20-20/en/ (English), privacy policy at https://bartekraszei.github.io/przerwa-20-20-20/privacy/ and https://bartekraszei.github.io/przerwa-20-20-20/prywatnosc/.

### Changed
- Extension `homepage_url` now points to the website.

## [1.1.1] – 2026-12-01

### Changed
- Every link now shows its full URL as the link text (no text anchors), in the extension and in the docs.

## [1.1.0] – 2026-12-01

### Added
- English interface (UI, notifications, exercises, tips, workstation guide, "when to see a doctor").
- Language setting: automatic (browser language), Polish or English. Store name and description are localised via `_locales` (default: English).
- Link to all clinic profiles in the sources section.

### Changed
- Strings moved to `src/i18n.js`; UTM parameters are added only to links pointing to przyraszei.pl.

## [1.0.0] – 2026-12-01

### Added
- Eye breaks (20-20-20 rule): countdown window with rotating ergonomics tips.
- Movement breaks: 2-minute sets drawn from 10 rotating desk exercises, with step-by-step instructions.
- Idle and lock detection: timers restart after 5 minutes away. While idle, a notification is shown instead of a window. No immediate break window after the computer wakes from sleep.
- Work hours (including overnight shifts), pause (30 min / 1 h / 2 h / until tomorrow).
- Statistics: active time, completed and skipped breaks, 7-day chart, toolbar badge with minutes to the next break.
- Child mode with a daily screen-time limit.
- Options page with a workstation guide, recommendations for children and a "when to see a doctor" section.
- Builds for Chromium (service worker) and Firefox (event page, `data_collection_permissions: none`).
