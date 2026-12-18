# Brief: smooth the flow of the prose

Working directory: c:\Users\Paul Clough\Code\a8-ai-adoption-guide

Paul's feedback, on a paragraph (the misconceptions section of AI Foundations) that had been a bulleted list and was squeezed into prose: "it doesn't flow very well. Improve the flow. Check the flow of text throughout the book and make sure it is smooth and clean with no abruptness." The model fix:

Before: "AI is not new (the field dates from 1956) and not all hype. It is not neutral: systems can reproduce and amplify bias in their data. More training data does not always improve outputs, and AI does not excel at every task: the right model matters, and not every problem needs AI. AI carries risk, ..."
After: "Several common beliefs about AI do not hold up. AI is not new (the field dates from 1956), and it is not all hype. Nor is it neutral: ... AI also carries risk, ... Finally, access to AI is unequal, and ..." (split into two short paragraphs, with a lead-in sentence, connectives such as "Nor", "also", "Finally", and one idea per sentence).

Earlier passes cut the text hard for concision, so some passages now read as clipped. Your job is the reading experience only.

## What to look for, in every prose paragraph and list lead-in of the files you are given (internal/marketing/restyled/)
- Runs of three or more short, similar sentences ("X is Y. It does Z. It also does W.") that need joining or varying.
- Paragraphs that start abruptly, with no lead-in or link to what came before; sections that open on a detail.
- Lists that were compressed into a sentence string: add a lead-in sentence, group related items, use connectives (and, but, so, because, nor, while, although, then, for example, in practice).
- Missing transitions between paragraphs (contrast, consequence, example, sequence).
- Repeated sentence openers ("It ... It ... It ...", "The ... The ... The ...", "This ... This ...").
- Colon-chains and semicolon-chains stacking several claims in one sentence; clipped telegraphic phrasing; ambiguous "This" or "It" with no clear referent.
- A sentence that ends a paragraph on a minor point.

## Method and limits
- Edit with Edit, paragraph by paragraph. Read the whole file first. Leave a paragraph alone if it already reads smoothly.
- Do NOT bloat: net length of each file must stay within +3% of what it is now. Joining sentences usually saves words; add a connective only where it earns its place. Strunk's rules still apply (active voice, positive form, concrete wording, omit needless words). Do not reintroduce filler like "This section covers" or "It is worth noting".
- Keep the author's plain, direct voice (see scripts/book/style-guide.md): purpose first, defined terms, example after the general point, benefits then limits, "we" for Analytics8's view, "one" for general statements. British spelling. No em or en dashes.
- Keep every fact, number, name, link, quotation, list item, table, heading, horizontal rule, reference-list entry and legal notice exactly as is. Do not add facts, examples or claims. Keep the one sentence before each checklist about prompting judgement.
- Keep dated wording as is ("as of 2026", "A 2026 survey").
- Do not touch content/ (the website), front matter, headings, tables or reference lists.

## Check
Run `python scripts/book/check-restyle.py <rel>` for each file; known noise: acronym counts, list-item counts and table-line counts in files whose reference lists or headings were changed on purpose. Make sure you introduced no new "urls:" or "numbers missing" differences compared with before your edits.

## Reply
Per file: path, number of paragraphs edited, words before and after. At most two before/after examples overall. Say what you could not fix.
