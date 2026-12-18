# Brief: tighten the restyled chapters

Working directory: c:\Users\Paul Clough\Code\a8-ai-adoption-guide

Paul asked for tight text: "don't use unnecessary wording as it bloats the text; make every word count", applying Strunk's *Elements of Style*.

## What to do
For each file you are given (path relative to internal/marketing/restyled/):
1. Read scripts/book/style-guide.md, especially the final section "Concision pass (Strunk)". Skim internal/marketing/_work/strunk.txt (Rules 10-18 and the "Omit needless words" entry) if you want the source.
2. Read the chapter's ORIGINAL at content/<same path> to know what facts must survive, and the current restyled file.
3. Edit the restyled file IN PLACE (Read it, then Write the whole file back). Tighten the prose: cut needless words, change passive to active where the actor is known, state things positively, prefer specific and concrete wording, combine loose sentences, put the emphatic words last, keep one topic per paragraph with the topic sentence first.
4. Remove sentences and paragraphs that only restate the heading, announce what the next list or table holds ("The table below shows..."), or close a section with "In sum," or "Taken together," repeating what was just said. Keep a signpost only if it tells the reader something the heading does not (scope, order, a cross-reference to a numbered section, chapter, figure or appendix).
5. Aim for about 20-30% fewer words in prose paragraphs where the text allows; leave already-tight paragraphs alone. Do not cut for the sake of it: every fact must stay.

## Hard rules (a script diffs the result against the original and flags breaches)
- Front matter unchanged. Every heading unchanged and in order. Horizontal rules kept.
- Tables are left exactly as they are (Paul: "the tables can be left").
- Every list keeps the same number of items, in order. Tighten wording inside items if it helps, but keep every fact, number, name, clause reference, date, acronym, quotation, link and URL.
- No new facts, statistics, claims or examples. No invented evidence ("we found", "our clients").
- Legal notices (any "Guidance only, not legal advice" / "legal expert" text), blockquoted disclaimers and quotations stay word for word.
- Keep real hedges ("suggests", "tends to", "may") where the evidence is uncertain; cut empty ones. Keep the author's voice: purpose first, defined terms, example after the general point, benefits then limits, "we" for Analytics8's view, "one" for general statements. Tight does not mean telegraphic: full sentences, British spelling.
- NEVER use em dashes or en dashes (plain " - " or restructure; ranges like 6-12). Never name a client.
- Checklists and tools: keep one short sentence before each checklist saying it prompts judgement and improves the chances of successful adoption but does not guarantee it. Do not repeat that point elsewhere in the same chapter.

## Reply
One line per file: path, approximate prose words before and after. Do not paste file contents.
