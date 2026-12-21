# Editorial revision: validation record

## Deliverables

- Revised draft: `AI-Adoption-Handbook.pdf`.
- Comprehensive assessment: `EDITORIAL-REVIEW.md`.
- Preserved original text: `_work/editorial-baseline.json` (local working material).

## Checks completed

- The handbook build converged after four passes: 320, 317, 316, 316 pages.
- The established PDF layout check reported 316 pages, OK.
- Editorial source regressions passed for 41 chapter/appendix sources and 184 Markdown tables.
- Rendered checks passed for 1,030 internal links and 65 unique IDs.
- All 43 baseline source heading sets were unchanged, including the foreword and separate guide; the separate consolidated guide itself was unchanged. Thirty-two source files differ from the preserved baseline.
- Independent PDF inspection found all 34 chapter openers and nine appendices.
- All 377 generated first-mention page references checked against the actual PDF chapter/appendix starts matched.
- All 605 outline destinations and 1,348 internal PDF link destinations resolved to valid pages. The PDF also contains 725 external link annotations; their presence does not establish link health or claim accuracy.
- Build-script syntax checks and `git diff --check` passed. Git emitted line-ending conversion warnings, not whitespace errors.

The new rendered check initially exposed duplicate arrow-marker IDs in the inline route maps. The build now namespaces them by map page. A test originally named an appendix title never cited in italics; it was corrected to exercise the existing glossary reference. Page-reference checks must run after the build completes, not against an intermediate first-pass file.

## Visual inspection

Contact sheets covered 40 pages: all of pages 1-16; the opening two pages of readiness, compliance, regulation, lifecycle, evaluation, measurement, model choice, Copilot, governance-on-a-page, smaller organisations, evidence methods and glossary.

The revised map and tools table share page 7; the previously isolated tools material is no longer left on its own route-table spill page. Find your route occupies pages 11-12, the first part divider is page 13 and Chapter 1 begins on page 14. The baseline began its narrative on page 15.

The sampled pages show coherent heading hierarchy, retained tables/figures and no obvious clipping or overlap at contact-sheet scale. The foreword and guidance page remain deliberately spacious. Several reference and technical pages are dense; the comprehensive review recommends structural simplification rather than smaller type.

Contact-sheet inspection is not a full-size proofread of every page. The PDF checker detects particular dark-bar, hairline and missing-logo defects, not every possible layout fault.

## Final styling request

Red prose-link underlines were reduced from 1.2 pt to 0.5 pt. Colour and underline offset were retained. This changes presentation, not link targets or text.

The final rebuild completed four passes and again passed the PDF layout check at 316 pages. Post-style source/rendered checks, all 377 PDF page-reference comparisons, outline and internal PDF destination checks, syntax checks and whitespace checks passed with the counts above unchanged. The final 40-page contact-sheet sample was inspected again, along with an enlarged glossary page showing the thinner red underlines. The generated styling was checked for 0.5 pt underlines and the absence of the old 1.2 pt rule.

The final file is `AI-Adoption-Handbook.pdf`, not a `-NEW` copy. Reopen or refresh any viewer that still shows the earlier version.

## Limits

This is a draft for author approval. No complete source audit, licensed ISO clause-by-clause verification, legal sign-off, comprehensive vendor-feature verification, external-link health crawl, tagged-PDF accessibility audit or reader usability study was performed. Unresolved substantive issues and proposed larger changes are explicitly recorded in `EDITORIAL-REVIEW.md`.

No commit or publication was requested or performed.
