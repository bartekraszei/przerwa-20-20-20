# Changelog

All notable changes to Przerwa 20-20-20 are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

The version here matches `VERSION` in `tools/build.py`. Keep them in sync with every release.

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
