# a8-ai-adoption-book

The AI adoption Handbook and Concise Guide (PDF), extracted from `a8-ai-adoption-guide`.

    npm install
    npm run book            # Handbook + Concise Guide, then layout checks
    npm run book -- --quick # Handbook only

Needs Microsoft Edge (headless) and Python with `pypdf` and `pypdfium2`. Close any open PDF first. PDFs land in `internal/marketing/`.

Source: `internal/marketing/restyled/` (chapters, author style), `content/data/` (JSON used for checklists/appendices), `scripts/book/` (build, style, diagrams). See `internal/marketing/HOW-TO-EDIT.md` and `scripts/book/style-guide.md`.
House rules: plain hyphens only, British spelling, no client names, UK/EU scope, new text starts as draft for review.

This is now a copy: edits to the website chapters in the original repo are not picked up here.
