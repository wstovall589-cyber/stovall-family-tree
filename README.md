# The Stovall Family Tree

An heirloom genealogy for William Fletcher Stovall III. Eighteen generations and 291 people, from Friesland and Surrey to Kirkwood, about 1475–2026. Counts in the app come from the lineage file.

The people, dates, places, and citations come only from `src/data/lineage.json` and `src/data/lineage-summary.md`. Verification badges — Verified, Probable, and Needs confirmation — stay visible so a probable Surrey generation is never presented as a proved one. John Stovold (about 1532) can be shown on the fan and is marked Needs confirmation.

## Run

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Views

- **Tree** — radial fan, a two-sided ancestor chart (Dad’s side and Mom’s side), or a pedigree list. Click a person for the story, family, sources, and private notes.
- **Artifacts** — the open-access photographs, the saved stories and articles, and reading cards for the cited records. Reading cards quote the sources. They are not scans.
- **Timeline** — family milestones from about 1475 to 2026. The header filters all seven branches.
- **Places** — every migration stop in the compilation, with a route for each line that has one. The map is Esri’s World Light Gray canvas. CARTO’s Positron tiles now return an API-key watermark, so they are not used.
- **Summary** — the chronicle, the archive list, footnotes, and the open research questions. Download GEDCOM exports `public/stovall-family.ged`.

Search with ⌘K or Ctrl K.

Search with ⌘K or Ctrl K.

Notes and photographs are saved in this browser only (`localStorage` and IndexedDB). They do not alter the sourced record.
