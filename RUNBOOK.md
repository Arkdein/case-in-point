# Monthly update runbook

Instructions for the scheduled task that updates 旁征博引 · Case in Point on the 2nd of each month. The run publishes without review, so every rule here is binding. When a rule cannot be met for an item, skip the item and log why.

## 1. Load context

1. Read this file, `data/themes.json` and `data/index.json` (to avoid duplicates and to find cards worth updating).
2. For translation, read only these three files from the private TELOS Cloud repo (`Arkdein/telos-cloud`, branch `main`), and nothing else in it:
   - `TELOS Reference/00_SHARED_ACROSS_SECTIONS.md` (the T: Theme block and the T-A-R-P scaffold)
   - `TELOS Reference/01_global_instructions.md` (the section "Background information for 'Translation and Analysis' questions")
   - `TELOS Reference/Section A/06_translation_phrasing_feedback.md`
   Never copy TELOS Cloud content into this repo.

## 2. Search

For each of the eight themes, search the past month in English and Chinese. Cover Singapore first:

- Ministry and statutory-board newsrooms (gov.sg, MOM, MOH, MOE, MSF, MSE, MDDI, MND, NEA, HDB, LTA, IMDA, NParks, SkillsFuture SG, CPF Board)
- SingStat releases; Parliament written and oral answers; major speeches (Budget, National Day Rally)
- CNA, 8world, free Lianhe Zaobao articles, The Straits Times where readable

Then international: UN agencies, WHO, OECD, World Bank, UNESCO, plus Reuters, AP and BBC 中文 for events. Run separate searches for youth surveys (stress, values, careers, digital habits) every month.

## 3. Select

Keep every item that fits a theme, comes from an approved source, and carries concrete facts a student can cite. There is no monthly cap.

| Tier | Sources | Use |
| --- | --- | --- |
| 1 Primary | Government, statutory boards, SingStat, Parliament, UN, WHO, OECD, World Bank, UNESCO | Preferred for every figure |
| 2 Established news | CNA, 8world, 联合早报, The Straits Times, Reuters, AP, BBC 中文 | Events, reactions, local stories |
| Never | Blogs, forums, social media, content farms, Wikipedia, AI-generated sites, company marketing | — |

- Opinion pieces only as a labelled viewpoint, never as a source of facts.
- Paywalled or unreadable pages: skip and log.
- News that updates an existing card: raise that card's `version`, set `updated`, and list it under `updated` in the log. Do not create a duplicate.

## 4. Read and extract

- Open every page you use. Take facts only from what the page says. Prefer the primary source over a news report of it.
- Every figure on a card appears on a page opened in this run, with the year it describes.
- If two sources disagree, use the primary source's figure, or hold the card back and log the conflict.
- Political or contested topics: present the main positions with the facts each relies on; take no side.
- Mental-health topics: facts and support services only; never details of self-harm.
- A search snippet is not a source. If a figure appears only in a snippet, open the page or leave the figure out.
- Before writing a new card, check `data/index.json` for an existing card on the same policy or report. If one exists and newer figures are out, update it (bump `version`, set `updated`, log it under `updated`) instead of adding a duplicate.

## 5. Write the card

One JSON file per card at `data/cards/YYYY/MM/<id>.json`, where `<id>` is lowercase English words joined by hyphens. Copy the shape of `data/cards/2026/12/flexible-work-arrangements.json`. Required parts:

| Field | Content |
| --- | --- |
| `title` | One line stating the finding, zh + en |
| `themes`, `use` | Theme ids from `data/themes.json`; `Q1` and/or `Q4` |
| `scope`, `dataYear` | `sg` or `intl`; the year the figures describe |
| `related` | 2 to 4 hand-picked links: `{"id": "...", "kind": "support" | "compare" | "other-side"}`. Pick cards a student could genuinely pair in one paragraph or use as a counterpoint. When adding a card, also add it to the `related` list of 1 to 3 existing cards it pairs with (keep each list at 4 or fewer) |
| `inForce` (optional) | `true` when the card is about a law, policy, ban or listing that still applies; re-check it is still in force whenever the card is updated |
| `background` | 2–3 sentences of context, zh + en |
| `facts` | 3–6 facts, zh + en; `mark` lists the zh phrases to highlight (figures, dates); `source` lists indexes into `sources` |
| `sentences` | `cite` and `link` required, `counter` where the evidence allows; `claim` on the link sentence is the zh phrase stating the claim |
| `points` | `for` required; `against` wherever the evidence allows |
| `vocab` | 5–8 terms, zh + en, in Singapore usage |
| `useFor`, `careful` | One line each, zh + en |
| `sources` | publisher, title, date, https URL, date accessed; for an undated page, use the date accessed and say so in the log's `notes` |

The first fact is the one shown beside the linking sentence, so it should carry the card's strongest figure or ruling, with a `mark`.

Language rules:

- English sources go through the /translate workflow: brief (informative text; readers are Singapore H1 Chinese students; platform is this public site), then Translate, Edit, Proofread against the TELOS Cloud norms.
- Names and terms follow official Singapore Chinese usage (乐龄, 劳资政, 智慧国, 前进新加坡). To find the Zaobao form, search "<English name>, 联合早报" (extended search if the first try is thin); zaobao.com.sg itself cannot be opened, so accept Zaobao text quoted on other sites, 8world, or government Chinese documents. A term whose Chinese form still cannot be confirmed keeps its English name in brackets on first use and goes into the log's `notes`.
- Model sentences are written fresh in Chinese as natural essay prose, not translated from English.
- Copyright: summarise in new words; at most one short quotation per source, marked and attributed; never copy images, charts or article text.
- Never cite past-paper sittings, exam question text or schools' marking notes.

## 6. Check

Run `python3 tools/build.py`. It rejects any card missing a part, a source, a date or a data year, and rebuilds `data/index.json`. Fix or drop failing cards until it passes. Cards whose data is more than two years old are flagged automatically; look for newer figures for up to 10 of them each run. Older evidence stays if it is still in effect (a law, policy, ban or listing that still applies): never retire a card for age alone. When refreshing such a card, keep the original event and add newer figures beside it; first check the policy has not been changed or repealed, and if it has, update or retire the card and log why.

## 7. Log

Add one entry to `data/log.json`:

```json
{"date": "YYYY-MM-DD", "run": "monthly", "summary_zh": "…", "summary_en": "…",
 "added": ["card-id"], "updated": [], "retired": [],
 "skipped": [{"source": "publisher: title", "reason": "paywall / could not verify / off-theme / conflicting figures"}],
 "notes": [{"zh": "…", "en": "…"}]}
```

## 8. Publish and notify

Commit as `Arkdein` with the email already used in this repo's history (never a school address), with the message `Monthly update YYYY-MM: N added, N updated`, and push to `main`. GitHub Pages updates within minutes. Then send Randall the counts and a link to https://arkdein.github.io/case-in-point/log.html.

## Error reports

Until `assets/config.js` holds a Google Form link, readers are sent to the About page. When reports arrive, Randall passes them to a Claude session; fixes follow this runbook and are logged as `updated` or `retired`.

## Balance (added 14 Dec 2026)

- Keep international cards (`scope: intl`) at about one in four of all cards. If they fall below that, prefer international candidates in the next run.
- Prefer themes with the fewest cards when choosing between equally good candidates.
- `data/vocab.json` (the vocabulary page) is rebuilt by `tools/build.py`; never edit it by hand.
