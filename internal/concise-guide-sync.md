# Handbook and concise guide: where we stopped

Written 24 December 2026, after commit `5723d19` on `main`. Use this file to restart the work with Claude. Paste the prompt at the bottom into a new session.

## The two documents

| | Handbook | Concise guide (in use) |
|---|---|---|
| Source | `internal/marketing/restyled/**` (chapters, one file each) | `internal/marketing/restyled/guides/consolidated-reference.md` |
| Output | `internal/marketing/AI-Adoption-Handbook.pdf` | `AI-Adoption-Concise-Guide.pdf` |
| Route | 8 steps, 3 checkpoints (G1-G4 project gates) | 7 steps, gates 1-3 (older) |
| Map | `routemap.mjs`, handbook variant (chapter numbers) | same generator, guide variant (section numbers) |
| Journey grid | Appendix B, last page (built by `journeySvg` in `scripts/book/diagrams.mjs`) | `public/images/delivery-adoption-journey-new-short.svg` (old figure, not regenerated) |

```
routemap.mjs  ---> route-map/*.svg, AI-Adoption-Route-Map.pdf  (already regenerated)
diagrams.mjs  ---> journeySvg()
                     |-- build.mjs (Appendix B)            DONE
                     '-- gen-journey-short.mjs new          NOT RUN (guide figure still old)
consolidated-reference.md ---> concise guide PDF            only lightly edited
```

## Done (all committed and pushed)

- Route steps renamed: 2 is "Scan and set rules", 3 is "Strategy". Step 2 now includes a review of existing risk, governance and data governance, and a scan of sector standards (for example the AI Playbook and AQuA Book).
- Chapter 2, the route map and the "On the route" labels are aligned. The map shows main stops, not every activity, and says the order is flexible.
- AQuA Book added to the Playbook crosswalk and to Appendix E. New section "Why a crosswalk matters".
- Route grid added to the end of Appendix B: no months, steps shown per phase, checkpoints in a dark row.
- Guide source: only the "Getting started" table (Strategy and Visibility rows) and one line on order were changed.

## Not done: the concise guide

1. **Regenerate the guide's figures.** Run `node scripts/book/gen-journey-short.mjs new`. Then check whether a greyscale copy exists under `scripts/book/assets/grey` that also needs replacing. Decision first: the new figure says "Steps 1-6 / 7 / 8" and "Checkpoint 1-3", which match the handbook's 8 steps, but the guide still has 7 steps and gates 1-3. Either bring the guide up to 8 steps and 3 checkpoints, or add a guide-specific wording option to the generator.
2. **Rebuild the guide PDF.** Ask Claude to find how `AI-Adoption-Concise-Guide.pdf` is built (not confirmed this session). The guide's map pages come from the regenerated route map, so they update on rebuild.
3. **Align the guide's text** (not yet agreed):
   - Article 4 wording: the handbook says Regulation (EU) 2026/1744 amended it to "must take measures to support the development of AI literacy", in force from 27 July 2026. The guide has the older wording.
   - "Pattern 1-12" in the guide against FM1-FM12 in the handbook.
   - Figure 2 phases and the 7-step list.
   - Data governance is missing from the guide.

## Open points on the handbook

- Confirm the new Checkpoint 2 wording: "an approved AI strategy and roadmap, or a dated plan to complete one".
- Check the AQuA Book description against your own use (it was written from a search summary, not the full book).
- Marketplace and supplier-landscape scanning: no handbook content exists. Say what it should cover.
- Peer and sector benchmarking, and consent: no chapter content (only one Appendix B item for benchmarking).
- The "Also usually needed" side panel on map page 1 was not added.
- Not viewed after the final build: Appendix B opener page, Chapter 2 pages 17-19, route map page 2.
- No formal pass with the `a8-writing-style` skill on this session's new text (only hand-applied rules).
- Fictional example preview (4 pages, in the session scratchpad, nothing added to the book) is undecided: A, a filled-in acceptable-use policy, or B, the journey table; and which organisation.

## Build and check commands

```
npm run book                              # about 10 minutes; writes AI-Adoption-Handbook.pdf (or -NEW.pdf if the old one is open)
node scripts/book/check-editorial.mjs
node scripts/book/check-editorial.mjs --rendered
node scripts/book/routemap.mjs --pdf      # map only
```

House style: British spelling, plain hyphens, "route" is a fixed term in the book but prefer "path" elsewhere, italic exact chapter titles, dated wording. Most restyled `.md` files use CRLF; `consolidated-reference.md` uses LF. Read and write as UTF-8.

## Prompt to paste into a new session

> Read `internal/concise-guide-sync.md`. I want to bring the concise guide in line with the handbook. Start with "Not done: the concise guide", item 1. Ask me which option I prefer for the 7-step against 8-step wording before changing any figure or text. Do not commit until I ask.
