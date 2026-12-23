# How to edit the book and rebuild the PDF

## Edit
- Chapter text: `internal/marketing/restyled/` (`briefings/` and `guides/`, one `.md` file per chapter). This feeds the author-style book. Edit with VS Code (Markdown preview: Ctrl+Shift+V).
- `content/` is the website text. Changes there reach the original-voice book and the website, not the author-style book.
- Chapter order and parts: `scripts/book/build.mjs` (PARTS). The "Use it to / Do this next" lines: `scripts/book/meta-author.mjs`. "Find your route" rows: ROUTES in `build.mjs`.
- Index terms: `scripts/book/index-terms.json` (add a term and the book finds its pages). Appendix A data: `scripts/book/assets/strategy-steps.json`.
- Figures: SVG diagrams in `scripts/book/diagrams.mjs`; image figures are in `public/images/` and referenced from the Markdown as `![Caption](/images/name.png)`.
- References: plain APA paragraphs at the end of each chapter, one per line with a blank line between.
- House rules: plain hyphens (no em or en dashes), British spelling, no client names, dated wording ("as of 2026", never "latest" or "currently").

## Rebuild
1. Close the PDF in your viewer (Windows will not overwrite an open file; the build then saves `...-NEW.pdf` instead).
2. In VS Code press Ctrl+Shift+B (task "Build book PDFs"), or run `npm run book` in a terminal at the repo root.
   - `npm run book -- --quick` is a legacy alias for the same handbook build.
3. The output is `internal/marketing/AI-Adoption-Handbook.pdf` (author style). The build finishes with a layout check (dark bars, white lines, missing header logos), and exits unsuccessfully if the check fails. The separate concise guide is not rebuilt by this command.
4. Do not close Microsoft Edge to "unstick" a build: the build uses a headless Edge in the background and a stuck run just needs re-running.

## Needs
Node (already used by the site), Microsoft Edge, and Python with `pypdf` and `pypdfium2` (`pip install pypdf pypdfium2`).

## Checks on the text
`node scripts/book/check-editorial.mjs` checks chapter links and editorial regression cases in the handbook sources. Italic chapter references must use an exact chapter title; the PDF links the title and adds a page number at its first mention in each chapter.

After the build finishes, run `node scripts/book/check-editorial.mjs --rendered` to check internal targets and selected generated page references. Intermediate build passes do not yet have final page numbers.

`python scripts/book/check-restyle.py <chapter>` compares an edited chapter with its website original (headings, URLs, numbers); differences in chapters whose references or headings were changed on purpose are expected.
