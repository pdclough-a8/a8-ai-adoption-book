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
   - `npm run book -- --quick` builds only the main author-style book.
3. Outputs are in `internal/marketing/`: `AI-Adoption-Handbook.pdf` and `AI-Adoption-Concise-Guide.pdf` (both author style). The build finishes with a layout check (dark bars, white lines, missing header logos).
4. Do not close Microsoft Edge to "unstick" a build: the build uses a headless Edge in the background and a stuck run just needs re-running.

## Needs
Node (already used by the site), Microsoft Edge, and Python with `pypdf` and `pypdfium2` (`pip install pypdf pypdfium2`).

## Checks on the text
`python scripts/book/check-restyle.py <chapter>` compares an edited chapter with its website original (headings, URLs, numbers); differences in chapters whose references or headings were changed on purpose are expected.
