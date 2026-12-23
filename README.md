# The Stovall Family Tree

An heirloom genealogy for William Fletcher Stovall III. Thirteen generations of the paternal Stovall line and thirteen of the maternal Collett line, from Cranleigh and Mavesyn Ridware to Kirkwood, 1555–2026.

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

- **Tree** — radial fan centered on Fletcher, or a pedigree list for a phone. Click a person for the story, family, sources, and private notes.
- **Artifacts** — reading cards for the records cited in the compilation. They quote the sources. They are not scans.
- **Timeline** — family milestones from 1555 to 2026, with births and deaths under All events.
- **Places** — the sixteen migration stops, with Stovall and Collett routes. The map is Esri’s World Light Gray canvas. CARTO’s Positron tiles now return an API-key watermark, so they are not used.
- **Summary** — the chronicle, with footnotes and the open research questions.

Search with ⌘K or Ctrl K.

Notes and photographs are saved in this browser only (`localStorage` and IndexedDB). They do not alter the sourced record.
