# Brief: whole-book edit pass (signposting, repetition, flow)

Working directory: c:\Users\Paul Clough\Code\a8-ai-adoption-guide

The book "AI Adoption and Delivery: The handbook" (author: Paul Clough) is built from Markdown in `internal/marketing/restyled/` (briefings/ and guides/). The chapters began life as standalone website pages, so they still repeat each other, signpost unevenly and, after several hard tightening passes, sometimes read as clipped. Paul wants the book to (1) signpost clearly, (2) carry no redundant content, duplication or repetition, and (3) flow cleanly and read like human-authored text.

Book order (chapter numbers are assigned by the build; never write them in the text):
- Part 1 The big picture: guides/overview, guides/ai-foundations, briefings/maturity-and-adoption, guides/why-ai-adoption-succeeds-and-fails
- Part 2 Build the enterprise capability: briefings/strategy, guides/finding-and-shortlisting-ai-use-cases, guides/writing-an-ai-strategy-document, guides/assessing-an-ai-strategy, briefings/readiness, guides/using-the-readiness-assessment, briefings/literacy, briefings/adoption-change-management, guides/human-centred-ai-adoption, guides/scaling-ai-operating-model-portfolio-and-cost
- Part 3 Make it responsible: briefings/responsible-ai, briefings/ethics, briefings/compliance, briefings/governance, guides/securing-ai-systems, briefings/regulation, guides/uk-regulation-at-a-glance, guides/data-and-model-sovereignty, guides/framework-and-standards
- Part 4 Deliver trustworthy AI: briefings/project-lifecycle, guides/evaluating-ai-systems, briefings/trustworthy-ai, guides/deploying-and-using-ai, guides/choosing-an-approach-and-a-model, guides/microsoft-copilot-case-study
- Part 5 The hands-on toolkit: guides/governance-on-a-page, guides/templates, guides/smaller-organisations
- Appendices: A (strategy steps, generated), B (blueprint, generated), C guides/how-this-framework-was-developed, D guides/uk-government-ai-playbook-crosswalk, E resources/standards-and-frameworks (in content/, not restyled; leave it alone)
- NOT part of this book: guides/consolidated-reference (a separate short book). Do not edit it or count it as duplication.

What the build already adds, so the text must not repeat it: a chapter opener with the title, subtitle, a "Use it to ..." line and a "Do this next ..." line (scripts/book/meta-author.mjs), a framework locator strip, part pages with a one-line blurb, a "Find your route" page and an index. A chapter's own opening paragraph should not restate the "Use it to" line word for word.

## 1. Signposting
- Each chapter opens by saying what question it answers and, where it helps, how it connects to the chapter before or the one the reader is likely to need next. One or two sentences, not a bulleted "This briefing covers" list (convert any such list to one sentence).
- Long sections open with a sentence that says what they do. Avoid empty signposts ("This section covers...", "As noted above", "It is worth noting") that restate a heading; a good signpost tells the reader why the section matters or what to look for.
- Cross-references name the chapter in italics, exactly as titled in its front matter (for example *AI Governance Briefing*, *Why AI adoption succeeds and fails*), never by chapter number. A reference to a section in another chapter ("Compliance Briefing, Section 2.4") should be kept only if that section still exists and says that; otherwise drop the section number. Fix plain-text chapter names to italics. Check that "Section N" references inside a chapter point to the right section.
- Remove pointers to things the book does not have (for example "see Resources", "this page", "this site", "the website", "click", "below" when nothing is below).

### Readability for a long book (229 pages; readers dip in and get lost easily)
- Assume a reader may arrive at any chapter from the index or a cross-reference. Spell out an acronym at its first use in each chapter (for example "data protection impact assessment (DPIA)"), except the very common ones (AI, EU, UK, GDPR).
- Keep paragraphs short enough to scan: split any paragraph over about 120 words at a natural turn.
- Where a section is long, its first sentence should tell the reader what they will get from it, so they can skip it if they do not need it.
- Make headings say what the section is about (for example "Who signs off a high-risk system", not "Considerations"); keep the section number.
- Use the same name for the same thing throughout (for example "AI inventory", "acceptable use policy", "AI change management" for the framework box, "*AI Adoption and Change Management Briefing*" for the chapter). If your files use a variant for something the rest of the book names differently, align it.
- The build adds page numbers to italic cross-references automatically, so name chapters exactly as titled and never write "page" or chapter numbers yourself.

## 2. Redundancy and repetition
- Within a chapter: cut a sentence or paragraph that restates an earlier one, closing sentences that repeat the opening, and lists that repeat a table.
- Across chapters: apply the cuts assigned to your files in the duplication audit (scripts/book/duplication-audit.md). The owning chapter keeps the full treatment; the other place keeps at most one sentence with an italic cross-reference. Do not cut material owned by your chapter.
- Decisions on items the audit left open: the stale "Bringing it together" table in Maturity Section 5 may be DELETED (it is out of date and repeats the overview); fix the cross-references the audit lists under your files; remove any mention of an internal "source briefing" or "the briefing" (Analytics8 internal material is folded in, never cited); keep references to the readiness assessment's own guide (*Why AI initiatives fail and what to do about it*) as a product the reader can obtain with the assessment. Where the audit says a later chapter now covers something an earlier one calls a "gap" (security, user research), update the earlier text to point to that chapter.
- Do not cut a deliberate short recap that orients the reader (one sentence) where a chapter depends on a concept from elsewhere.

## 3. Narrative flow and a human voice
Paul's emphasis: the book should read as one continuous, human-written narrative by an experienced practitioner, not as a set of stitched-together web pages or generated text. This is the main job of the pass, alongside the cuts.

Narrative flow:
- Each chapter should tell a story: why the topic matters, what the reader needs to understand, what to do, and what limits apply. Reorder paragraphs within a section if the argument runs backwards, but keep section order and numbering.
- Link sections: where a section starts cold, give it an opening sentence that connects to what came before ("Once the priorities are set, the next question is who owns them."). Where a chapter depends on an earlier one, say so once, plainly.
- Bulleted runs that are really an argument (each bullet a sentence or two of reasoning that builds on the last) may become a short paragraph or two when that reads better. Keep as lists: checklists, steps, enumerations of parallel items, anything a reader will scan or tick. Do not convert tables.
- Prefer concrete subjects and verbs ("the risk owner signs off") to abstract nouns ("sign-off is performed"). Use "we" for Analytics8's own view where the text already states a view, sparingly.

Read scripts/book/style-guide.md first and follow it. Also scripts/book/flow-brief.md (the "What to look for" list). In addition, remove patterns that make text read as machine-written:
- "not just X, but Y" / "not X - it's Y" constructions used for emphasis; "genuinely", "crucially", "critically", "notably", "importantly", "essentially", "fundamentally", "truly", "in fact" used as intensifiers; "a key", "plays a vital role", "landscape", "navigate", "leverage", "robust" (as praise), "seamless", "holistic", "delve".
- Reflexive triads (three adjectives or three parallel clauses) where two or one would do; stacked colons and dashes; a bold lead-in on every bullet where it adds nothing.
- Sentences that announce rather than say ("Here is why this matters:", "The answer is simple:"); rhetorical questions; summary sentences that add nothing.
- Over-hedged plain facts, and uniform sentence lengths. Vary rhythm; join choppy runs with connectives; split overloaded sentences.

## Rules (all must hold)
- British spelling. Plain hyphens only, never em or en dashes. No client names. Dated wording stays dated ("as of 2026"); never "now", "currently", "today", "latest", "recently".
- Keep every fact, number, name, quotation, table, figure (image lines), reference-list entry, legal notice and URL. Do not add facts, examples, statistics or claims. Keep headings unless a heading is vague or duplicates another; heading renames must keep section numbers. Do not renumber sections.
- Keep the one sentence before each checklist that says it prompts judgement and improves the chances of successful adoption but does not guarantee it.
- Do not cite Analytics8 internal briefings or reports.
- Tables stay tables; checklists and step lists stay lists (see section 3 for argument-style bullets). Net length of each file should fall or stay within +3%; the duplication cuts should more than pay for added transitions.
- Edit only `internal/marketing/restyled/` files assigned to you, with the Edit tool. Never touch content/, scripts, data or front matter. Do not run the book build.

## Check and reply
Run `python scripts/book/check-restyle.py <rel>` on each file you edit and make sure you introduced no new "urls:" or "numbers missing" differences (compare with a run before you start). Reply per file: words before and after, number of paragraphs edited, cross-chapter cuts applied (from the audit) and any you declined with a reason, and broken cross-references fixed. At most three short before/after examples overall. No file contents.
