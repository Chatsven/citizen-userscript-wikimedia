# Citizen for Wikimedia (Browser Extension)

Use the [Citizen](https://www.mediawiki.org/wiki/Skin:Citizen) skin on Wikipedia and other Wikimedia projects, packaged as a standalone Manifest V3 browser extension. No userscript manager required.

## Installation

1. Download `citizen-for-wikimedia-v3.70.zip` from the release page and unzip it.
2. Open `chrome://extensions` in a Chromium-based browser and enable **Developer mode**.
3. Click **Load unpacked** and select the unzipped `extension` folder.
4. Visit any supported Wikimedia site. If you previously used the Tampermonkey userscript, disable it to avoid double initialization.

## Supported sites

Wikipedia, Wiktionary, Wikisource, Wikiquote, Wikibooks, Wikivoyage, Wikiversity, Wikifunctions, Wikimedia, Wikidata, and MediaWiki (all language subdomains).

## What's inside

- `citizen.js` — the Citizen skin runtime, adapted from the userscript.
- `curtain.js` / `hold.css` — the pre-render hold that keeps the page stable while the skin initializes.
- `font-base.js` — exposes the bundled font location to the page script.
- `fonts/` — bundled Roboto Flex and Roboto Mono webfonts, so text renders with the Citizen typefaces even on wikis that do not run the Citizen skin.

## Notes

- The extension applies the Citizen appearance on top of Vector 2022 pages; it does not modify any wiki content.
- Preferences (accent color, editor styling, gadget handling) are stored locally in your browser.

## Changelog

See the [releases page](https://github.com/Chatsven/citizen-userscript-wikimedia/releases).
