# Farflung Companion

> **Unofficial fan project.** Not affiliated with or endorsed by Farflung.

A small Chrome extension for the Learn Countries mode of
[Farflung](https://farflung.game/learn-countries). While you play, it shows a
card with the current country's flag, native name, currency, head of state and
affiliation.

**Status:** work in progress.

## Install (load unpacked)

1. Clone this repo.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and pick the repo folder.
4. Open Farflung's Learn Countries and start a round.

## How it works

- No network requests at runtime. All data and flags ship with the extension.
- No Chrome permissions beyond running on farflung.game.
- The card lives in a Shadow DOM, so the game's styles and the card's can't
  affect each other.

## Refreshing the data

1. Open the page source of https://farflung.game/learn-countries, find the
   `assets/world-<hash>.json` filename in the inline script, and download that
   file to `scripts/src/raw/world.json` (gitignored).
2. `npm run reduce:world -- scripts/src/raw/world.json`
3. `npm run build:data`
4. Commit the changes to `scripts/src/farflung-world.json`, `data/` and `flags/`.

## Data sources and licences

- Code: MIT, see `LICENSE`.
- Country names and codes in the game's catalogue: from Farflung's public
  catalogue file (names and codes only, no map data).
- Codes, currencies, native names: [world-countries](https://github.com/mledoze/countries), ODbL.
- Heads of state: [Wikidata](https://www.wikidata.org), CC0.
- Flags: [flag-icons](https://github.com/lipis/flag-icons), MIT.
