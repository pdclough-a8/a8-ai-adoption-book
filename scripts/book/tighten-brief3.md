# Brief: remove sentences that affirm the obvious

Working directory: c:\Users\Paul Clough\Code\a8-ai-adoption-guide

Paul's feedback, on this paragraph: "it flows well and then you state 'This page gives you one.' That just seems redundant and wasting words. You don't need to affirm the obvious. Remove any further examples like this."

Paragraph in question: "...that decision needs a shared vocabulary. This page gives you one. It is the base for the rest of the framework: ..."

## What to remove or fold in
Sentences or clauses where the text talks about itself, or restates what the reader has just read or can see:
- "This page/chapter/briefing/section gives you / provides / explains / sets out / shows / is a ..." when the heading or the sentence before already says it.
- "The table below shows...", "The list covers...", "The briefing covers:" before a list that matches the headings anyway. Keep a lead-in only if it carries scope, an order, a caveat or a cross-reference the reader needs.
- Sentences that name the topic just introduced ("This is an important area"), announce the next step ("Next we look at"), or close by repeating ("These are the key points").
- Needless affirmations: "It is worth noting", "Clearly", "Of course", "As you would expect", stated purposes that follow from the heading.
When the removed sentence carried a real fact, fold the fact into the neighbouring sentence. Do not leave a dangling "It" or "This".

## Method
1. Read scripts/book/style-guide.md (Concision section) for the voice.
2. For each file given (path relative to internal/marketing/restyled/): Read the whole file, then use Edit for each change (do not rewrite whole files). Read every prose paragraph and list lead-in, not just the opening.
3. Run `python scripts/book/check-restyle.py <rel>` (rel like guides/overview, no .md) after editing; it must report OK. If it flags a loss, restore what was lost.

## Hard rules
- Front matter, headings, tables, horizontal rules, quotations and the legal notices ("Guidance only, not legal advice", the italic closing disclaimers) stay exactly as they are.
- Keep every fact, number, name, link and list item. Keep the one sentence before each checklist saying it prompts judgement and improves the chances of successful adoption but does not guarantee it.
- Keep scope statements that tell the reader something (who the page is for, what it deliberately leaves out, which section a topic lives in).
- No em or en dashes. No client names. No new facts. British spelling.
- Tight does not mean telegraphic: keep full sentences and the author's plain voice.

## Reply
One line per file: path and the number of sentences removed or folded. Quote at most two of the most notable removals overall. No file contents.
