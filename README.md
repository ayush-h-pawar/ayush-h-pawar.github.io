# Ayush Pawar — Portfolio

A lightweight, cinematic portfolio with a Java-focused introduction, six project case studies, authentic project visuals, a 20-second silent visual reel, résumé download, and direct contact links.

## Run locally

No package installation or build is required. From this directory:

```bash
python3 -m http.server 8000 --directory docs
```

Open http://localhost:8000. On Windows use `py` instead of `python3`.

## Structure

- `docs/index.html` — page content, sections, metadata, dialogs.
- `docs/style.css` — responsive layout, typography, transitions.
- `docs/app.js` — project content, details, reel control, clipboard, motion preferences.
- `docs/assets/` — local images, fonts, résumé, video, captions.
- `scripts/create-reel.py` — reproducible reel composition (Pillow, FFmpeg, Manrope fonts).
- `docs/.nojekyll` — static hosting marker. Serve the `docs` directory on any static host.

All runtime assets are local. No API keys, analytics, forms, external fonts, or database are required. Contact uses email links and a copy button. Dialogs use native focus handling and Escape-to-close. Motion respects the operating system preference and can be paused manually.

## Project order

AeroClick, Personal Expense Tracker, Sign Language Detection, EduVise, Testify, Job Eligibility Checker.

## Asset provenance

- Portraits and résumé supplied by Ayush Pawar on 12 December 2026.
- AeroClick: actual Qt application dashboard rendered offscreen with camera off, demo local account; original project source preserves upstream GPL attribution.
- Expense Tracker: actual running application screenshot from its repository, fictional demo data.
- Sign Language Detection: original Flask landing template rendered with static URLs resolved. No inference or camera activity is implied.
- EduVise/Testify: original PHP public frontend markup rendered with literal includes resolved. Database-dependent functions were not run for screenshots.
- Job Eligibility Checker: actual browser application with the built-in example loaded.
- Reel: authored photo-and-project montage, not a recording of Ayush speaking or operating the applications. All text is also in the captions.
- Manrope: SIL Open Font License; see `docs/assets/FONT-LICENSE.txt`.
- The user-provided sample was used as visual direction. Its unrelated person's video and original implementation are not distributed here.

## Validation

Checked JavaScript syntax, all local asset paths, six-project order, desktop rendering, 390px and 320px mobile frames without horizontal overflow, project dialog open/close, video playback (20 seconds), pause-on-close, and copy-email success. Public deployment is tracked separately by the hosting service.

## Editing

Update project entries in `docs/app.js`. Update personal content in `docs/index.html`. Replace images and résumé using the existing asset names. The source is framework-free so it remains easy to host and maintain.

## Presentation update

Revised copy and larger body text; plain Resume labels; Bharat Forge Limited, Pune highlighted in the hero; interactive name highlight; animated decorative canvas; hover card depth; fixed navigation and reading progress. Motion stops when hidden/offscreen and respects reduced-motion preferences. Published through GitHub Pages from the docs directory.

## Live website

https://ayush-h-pawar.github.io/

Portrait presentation uses a background-extracted version of the supplied portrait, integrated with decorative CSS rings and a soft bottom fade. The original portrait remains included.

## Update your resume without editing code

Open https://ayush-h-pawar.github.io/manage.html. Choose your updated PDF, download the correctly named copy, then follow the GitHub upload link and commit it to main. It replaces `docs/assets/Ayush-Pawar-Resume.pdf`; all resume buttons keep working. The helper never asks for a token or password. GitHub handles authentication and publishing.

## Automatic public activity statistics

`Refresh stats and publish portfolio` runs on main pushes, manually, and every six hours (at minute 23 UTC). It retrieves public repository counts from GitHub REST, public contributions over the last year from GitHub's contribution summary, and unique accepted problems from LeetCode's profile GraphQL endpoint. Featured projects are counted from the rendered portfolio cards. No private repository data or credentials are sent to visitors.

`docs/stats.json` is a verified fallback. Each deployment refreshes it in the published artifact without adding automated commits to your contribution graph. The last published per-source value is retained if a service fails; dates remain accurate and the interface labels stale values. LeetCode's profile endpoint is not a guaranteed public API and may change. GitHub contributions may lag by up to 24 hours. Schedules can be delayed and GitHub disables scheduled runs after 60 days of repository inactivity; a normal portfolio update or manual workflow run can republish, and disabled schedules can be re-enabled in Actions. No promise of instant synchronization is made.
