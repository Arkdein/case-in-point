# 旁征博引 · Case in Point

Bilingual evidence cards for Singapore H1 Chinese students writing argumentative and expository essays. Each card gives the background and key figures behind one real development, the points it can support (for and against), model sentences that cite the evidence and link it to an argument, key vocabulary, and its sources.

Live site: https://arkdein.github.io/case-in-point/

Part of the 语文 AI 实验室 Languages AI Lab, by 元鼎 · arkdein.

## How it works

- Plain HTML, CSS and JavaScript on GitHub Pages. No build service, no database, no logins, no tracking.
- Each card is one JSON file in `data/cards/YYYY/MM/`. `python3 tools/build.py` checks every card and writes `data/index.json`, which the site searches in the browser.
- A scheduled task adds and updates cards every month and records each run in `data/log.json`, shown on the site's update log. Its instructions are in [RUNBOOK.md](RUNBOOK.md).

## Settings

`assets/config.js` holds the Google Form link for error reports. Leave it empty to send readers to the About page.

## Credits

- ZCOOL KuaiLe and Shantell Sans, SIL Open Font License (licences in `assets/fonts/`)
- MiniSearch, MIT licence (`assets/vendor/`)
- Sources belong to their publishers; cards summarise them in new words and link to the originals.
