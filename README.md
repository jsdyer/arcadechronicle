# Arcade Chronicle

By Jeffrey Dyer · [Identify an arcade machine](https://coolcode.ca/arcadechronicle/)

<!-- coolcode:guide -->
A vertical screen and a trackball fit Centipede and Millipede. Look for exploding DDT targets to identify Millipede. Pick a cabinet to see pinball from its year, or open Achievement Atlas to compare the arcade and NES releases of Donkey Kong.
<!-- /coolcode:guide -->

## Follow a clue

- [Vertical screen with a trackball](https://coolcode.ca/arcadechronicle/#control=trackball&screen=vertical) opens the two insect games. The original documentation distinguishes the Mini and Midi ball assemblies.
- [Two players rolling a ball](https://coolcode.ca/arcadechronicle/#control=trackball&screen=horizontal&players=2) gives two very different positions. See [Atari Football TM-126, Figure 1-1](https://arcarc.xmission.com/PDF_Arcade_Atari_Kee/Football/Football_TM-126_3rd_Printing.pdf#page=10) and [Marble Madness TM-276, Figure 5-1](https://arcarc.xmission.com/PDF_Arcade_Atari_Kee/Marble_Madness/Marble_Madness_TM-276_1st_Printing.pdf#page=33).
- [Four together](https://coolcode.ca/arcadechronicle/#players=4) compares the selected four-player cabinets. Reassign A or B to any match.
- [Two steering setups](https://coolcode.ca/arcadechronicle/#control=wheel) compares driving alone and racing three abreast.

Start with an example or clear the clues. Each selected setting must match. A text search started directly from a preset replaces the example. After changing a filter, text narrows the current selection. Each word must occur in the name, machine ID, maker, year, orientation, controls or description. Results are ordered by machine year and then title. Comparisons initially show the first two or retain previous choices that still match. An empty list offers changes to one clue that would restore matches.

## Evidence and scope

The edition reviewed on 18 December 2026 covers 28 selected profiles with MAME years 1978–1993. It is a small identification guide. A single result does not prove which cabinet you played. An operator might have installed a kit, swapped a board, or changed controls. Four-player versions of Gauntlet and Teenage Mutant Ninja Turtles are treated separately from the existence of two-player versions. Each title has one profile here.

Each entry in [web/config.mjs](web/config.mjs) pairs a manufacturer manual, parts catalogue or setup booklet hosted by [Arcade Archive](https://arcarc.xmission.com/) with the corresponding [MAME 0.278](https://github.com/mamedev/mame/tree/mame0278/src/mame) game definition. Open the PDF for physical details. The MAME link points at a specific driver line with the year, identifier, rotation and version. Some machine records and manuals represent different regional releases. Maker names identify the selected supplier or licensee. Gameplay clues are short recognition hints. No game images, manual scans, games or emulation software are distributed.

- Year is the value in MAME’s machine declaration and may precede a local commercial release. Five-year groups begin on years ending in 0 or 5.
- Vertical uses ROT90 and ROT270. Horizontal uses ROT0 and ROT180. This describes picture orientation. People standing at either end of a table may remember a different view.
- Players means the maximum active together on that version. Taking turns counts as one at a time. The number of start buttons is a poor guide. A pair of sticks used by one person has its own category. Tron appears for both joystick and spinner.
- Colour in the comparison draws attention to different field values. Original PDFs can be large, and older scans may have poor text recognition.

## Privacy and sharing

All matching runs locally in the browser. Typed searches stay in memory and are excluded from links. The copy button encodes only the selected filter values and machine IDs in a URL fragment. The shared view reopens the same pair with free text cleared, which can broaden the result list. If copying is unavailable, copy the address of Open link. Source links take visitors to other sites. The shared CoolCode counter receives the tool ID. No API key, accounts, saved preferences or uploads are needed.

## Expand or customize

Edit [web/config.mjs](web/config.mjs). Add a preset such as `['Two trackballs', {control:'trackball', players:'2'}]` to the presets array. The first preset is the default. To add a verified machine, append one row containing a unique MAME ID, title, cabinet maker, space-separated control keys, maximum simultaneous player count, panel description, recognition clue, MAME year, screen orientation, driver path relative to src/mame without its extension, declaration line and manual path relative to the Arcade Archive PDF_Arcade_ prefix. Extend controlNames if needed. Keep existing IDs stable. The filters, coverage dates and counts derive from the rows.

For a manual refresh, compare each panel against the documentation and review the linked GAME or GAMEL declaration. If changing the pinned MAME version, update every declaration link and recheck revisions and years. Revisit all PDF links and the worked examples before changing the review date, README and tests. Preserve previous versions in Git. This is a static reference without a scheduled collector.

## Verify and publish

Use Python 3.12 and Node 24. Only the browser test needs packages.

```sh
node --test tests/*.test.mjs
python3 -m unittest discover -s tests -v
python3 scripts/build.py
python3 -m pip install -r tests/browser-requirements.txt
python3 -m playwright install chromium
python3 tests/browser_smoke.py
python3 -m http.server 8000 --directory dist
```

Set CHROMIUM_PATH to an existing browser if needed. Check the example, blank results, shared URL, original source links and print view. Commit source and tests with the GitHub noreply identity, excluding dist and browser-checks. Push to main for the Pages checks and deployment. Verify the public examples, then follow the [CoolCode lifecycle](https://github.com/jsdyer/jsdyer.github.io/blob/main/docs/tool-lifecycle.md) for the catalogue record, guide excerpt, repository inventory, static source review, visitor registration and sitemap.


## Pinball Years

[Pinball Years](https://coolcode.ca/arcadechronicle/pinballyears/) now builds from `merged/pinballyears/`. A cabinet shows pinball designs for its catalogue year, grouped by manufacturer, model and year. If the sample has no match, a labelled link offers the decade. Public pinball cards link back to co-dated cabinet profiles. Local CSV entries are never used for navigation.

Run the Python and Node suites at both roots, then `python3 scripts/build.py` and `python3 tests/combined.py` here. The parent Pages workflow runs both browser suites and publishes the combined site. Keep the original ID for saved links and visit counts. The [original history](https://github.com/jsdyer/pinballyears/tree/cdb6b8eda17ae633cc684ff40c69fdccd7be9522) remains available.

## Achievement Atlas

[Achievement Atlas](https://coolcode.ca/arcadechronicle/achievementatlas/) is built from [its section source](merged/achievementatlas/). Choose Donkey Kong or Pac-Man and follow the link to compare two saved achievement sets for that title. You can change the pair and enter your own counts. Shared links include only the game IDs. Progress stays in memory until you reload.

Review saved base sets in `merged/achievementatlas/web/library.json` alongside the original listings. The optional console lookup uses the existing reference Worker. Keep both IDs in each featured comparison when changing the selection.

Run `python3 scripts/build.py` in this repository to build both the main site and `dist/achievementatlas/`. Run the section tests from `merged/achievementatlas/` with `node --test tests/*.test.mjs`, `python3 -m unittest discover -s tests -v`, `python3 scripts/build.py` and `python3 tests/browser_smoke.py` with Playwright and Chromium installed. Commit in this repository and push to main for Pages. Check the main page and the section after publication. CoolCode redirects the original `/achievementatlas/` paths with their query strings and fragments. Keep the `achievementatlas` measurement ID so section visits roll into Arcade Chronicle once.
