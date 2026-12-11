# Changelog

## v3.70 — 2026-12-12

First release of Citizen for Wikimedia as a standalone browser extension, based on userscript v3.61.

### Added

- Packaged the userscript and the Visual Expansion companion into a single Manifest V3 extension. Tampermonkey is no longer required.
- Bundled the Citizen webfonts (Roboto Flex and Roboto Mono, all subsets). Text now renders with the Citizen typefaces on wikis that do not run the Citizen skin, instead of falling back to system fonts after a failed font request.
- Error logging now appends stack traces, making field reports diagnosable.

### Changed

- Runtime efficiency optimizations with no visual changes:
  - The early skin stylesheet is re-applied only when something actually dropped it, instead of re-injecting the full stylesheet on every DOM mutation.
  - Initialization polling uses exponential backoff (50/100/200/400 ms) with an 8-second overall budget.
  - The VisualEditor toolbar watch uses a single MutationObserver instead of a 250 ms polling interval.
  - Stylesheet deduplication uses a Set lookup instead of rescanning every existing link for each new one.

### Fixed

- Footer overflow after in-page navigation: the Citizen stylesheet is moved to the end of `<head>` after navigation appends new stylesheets, so the footer keeps its 32 px left padding instead of collapsing to 0.
- Loading flash on pages such as Special:Preferences: the cached header shown during page load is pinned to the top-left corner, so header icons no longer appear centered while the page initializes.

## v3.61

- Last userscript-only release. See the repository history for details.
