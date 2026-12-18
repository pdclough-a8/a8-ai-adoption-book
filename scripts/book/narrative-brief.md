# Narrative flow pass: brief for chapter editors

Paul (the author) approved a rewrite of Part 1 of the book and wants the same treatment for the rest. Your job is to apply it to the chapters you are given, editing the files in place under `internal/marketing/restyled/`.

## The model to copy

Read these four Part 1 chapters as they are now; they are the approved style:

- `internal/marketing/restyled/guides/overview.md`
- `internal/marketing/restyled/guides/ai-foundations.md`
- `internal/marketing/restyled/briefings/maturity-and-adoption.md`
- `internal/marketing/restyled/guides/why-ai-adoption-succeeds-and-fails.md`

Their earlier versions are in `C:/Users/PAULCL~1/AppData/Local/Temp/claude/c--Users-Paul-Clough-Code-a8-ai-adoption-guide/8cd9ee6d-ced9-43b3-b579-189cd4c3d288/scratchpad/part1-before/`. Compare at least `overview.md` and `maturity-and-adoption.md` before and after to see what changed. The short book, `internal/marketing/restyled/guides/consolidated-reference.md`, is in the same voice.

## What to change

Paul's words: make the narrative "more story like rather than just short statements"; check for "short and under-contextualised statements". The aim is text that reads as if a thoughtful person wrote it for a reader, not as notes.

- **Give context before detail.** A section, list or table should not start cold. Open with why it matters or what question it answers, then the detail. Paul's example: a section that went straight into "Ten sources, spanning research..." became "If so few organisations capture value, what do the successful ones do differently? A review of published sources... set out to answer that question."
- **Join staccato statements into connected prose.** Runs of short declaratives become sentences that carry the reasoning ("because", "so", "which is why", "by contrast"). Say why a rule exists where it is stated bare.
- **Turn fragment lists into prose where the items are really explanation.** "Title - fragment: fragment" bullets, and bullets with "- covered in the X -" asides, read better as short paragraphs. Keep lists where the items are genuinely parallel and scannable (steps, checks, criteria, short options).
- **Remove dash asides.** " - aside - " in running text becomes commas, a colon or a new sentence. Remove "i.e." and "e.g." in running text ("for example", "that is").
- **Cut self-referential signposting that adds nothing** ("Section 2.1 reads... Sections 2.2 and 2.3...") unless it genuinely helps; a short sentence of orientation is fine.
- **Say "the framework" or "the AI Adoption Framework", not "the framework diagram" or "the diagram"**, when the text means the framework itself. ("Figure N" references to the figure are fine.)

## Length

Part 1 grew about 10% overall. Aim for **no more than about 10% growth per chapter**; rewriting rather than adding keeps it down, and small cuts of repetition are welcome. Report each chapter's word count before and after (text above the References heading).

## Never change

- Facts, figures, dates, percentages, names, quotations, article and clause numbers, and what each source is said to show. Do not add claims, studies, numbers or examples that are not already in the chapter. Do not strengthen hedged claims ("may", "suggests", "associated with") or weaken caveats.
- **Headings** (text and numbering): cross-references such as "Section 3.4" and the generated "In this chapter" lists depend on them. Exception: change "framework diagram" in a heading to "framework".
- **Tables, images and image alt text, code blocks, block quotations, URLs and links.** Tables stay byte-for-byte unless a cell says "framework diagram".
- **The References section** at the end of each chapter, and the italic disclaimer paragraph after the final `---`.
- **Italic chapter titles** such as *AI Governance Briefing* or *Securing AI systems: the language and the checks*: keep them exactly, in italics; the build turns them into links with page numbers.
- **Checklists, templates, RACI tables, checklist items and the readiness questions**: leave the items as they are. You may smooth the prose around them. Keep the sentence before each checklist that says it prompts judgement and improves the chances of success but does not guarantee it.
- The "Use it to / Do this next" lines are not in these files; ignore them.

## House rules

- Plain hyphens only. Never em or en dashes.
- British spelling (organisation, prioritise, behaviour), except in titles of standards and publications.
- Dated wording: "as of 2026", never "now", "currently", "latest", "today".
- Never name an existing client of Analytics8.
- Do not cite Analytics8 internal briefings or reports as sources. (The book's own chapters, such as the *AI Governance Briefing*, are fine to refer to.)
- Do not say or imply that working through a checklist guarantees success.

## How to work

- Use the Edit tool for each change. Several files use CRLF line endings; keep each Edit's old and new text within a single paragraph where you can.
- Do not run the book build, npm, or anything that starts Microsoft Edge. Do not close or kill Edge. Do not commit.
- Edit only the files you were given.
- When done, check your files: no em or en dashes (search for the characters U+2013 and U+2014), no "framework diagram", every number and URL from the chapter still present.

## Report back

For each chapter: words before and after, the main kinds of change, and anything you were unsure about or deliberately left alone (for example a fact that looked wrong, which you should report rather than fix). Keep the report short.
