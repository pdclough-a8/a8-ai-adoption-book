# Brief: second tightening pass (with word targets)

Working directory: c:\Users\Paul Clough\Code\a8-ai-adoption-guide

Paul asked for tight text: "don't use unnecessary wording as it bloats the text; make every word count", applying Strunk's *Elements of Style*. A first pass only brought the restyled text back to the length of the original. It is still too loose. This pass has a numeric target per file.

## Method
1. Read scripts/book/style-guide.md (final section: Concision pass) and scripts/book/tighten-brief.md for the rules and hard constraints. They all still apply.
2. For each of your files, run: `python scripts/book/count-prose.py <rel>` (rel like guides/overview, without .md). It prints prose words in the original, in the current restyled file, and the target. Prose means paragraphs only; lists, tables, headings and quotes are not counted.
3. Read the ORIGINAL (content/<rel>.md) and the current restyled file (internal/marketing/restyled/<rel>.md). The original is often wordy too: tighten it as well, do not only undo the restyle. Rewrite the restyled file in place (Read it, then Write the whole file back).
4. Re-run the count. Keep editing until the file is at or under target, or you can show that further cuts would lose a fact.

## How to reach the target without losing facts
- Cut sentences that repeat a point already made in the same chapter or in the heading above them.
- Merge a run of short or loose sentences about one idea into one sentence (Strunk Rule 14). Replace a clause with a phrase and a phrase with a word.
- Cut "the fact that", "in order to", "it is important to note", "there is/are", "who is/which was", "a number of", "in terms of", "with respect to", "as well as", "plays a role in", "serves to", "is able to", "may be said to", stacked qualifiers, and empty openers ("This section covers...", "The question here is...", "As noted above") unless they carry scope or a cross-reference the heading does not.
- Active voice, positive form, concrete nouns, one topic per paragraph, topic sentence first, emphatic words last.
- Drop signposts and closers ("In sum", "Taken together", "Having set out") entirely.
- Keep: every fact, number, name, clause reference, date, quotation, link and legal notice; real hedges; defined terms; the author's plain, direct voice with full sentences. Tight is not telegraphic.
- You may shorten text inside list items, but keep the number of items and every fact in each.
- Tables untouched. Headings, front matter, horizontal rules unchanged.
- One short sentence before each checklist saying it prompts judgement and improves the chances of successful adoption but does not guarantee it. Not elsewhere.
- No em or en dashes. No client names. No invented evidence. British spelling.

## Reply
One line per file: path, words before and after (from count-prose.py), and "met target" or the reason it could not be met. Do not paste file contents.
