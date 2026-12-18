# Writing style guide: Paul Clough

Derived from three papers Paul co-authored (image search and gender stereotypes; evaluating retrieval systems with test collections; LLMs for thematic analysis). It applies to the book's prose, keeping the practical tone of the guide.

## What the style is

**Plain, measured, practitioner-academic English (British spelling).** It explains before it recommends. It is candid about limits and trade-offs. It never sells.

### 1. Say what the section is for, then do it
- Open a section with one or two sentences on its purpose or the question it answers ("In this chapter we discuss...", "The question here is...", "This section covers what X is, how it differs from Y, and...").
- Use explicit signposts: "Table 2 shows...", "As will be shown", "We return to this in Chapter 12", "The rest of this chapter focuses on...".
- Close a major section with a short "In sum," or "Taken together," sentence that restates only what the section already said. Never add a new claim in a closing sentence.

### 2. Voice
- Use **"we"** for Analytics8's own view and approach ("We suggest", "We use the term...", "In our experience"). Use it sparingly and never to invent evidence or experience that the source text does not already state.
- Use the impersonal **"one"** and plain subjects ("an organisation", "the assessor", "a reviewer") for general statements: "if one wants to determine which approach is best".
- Keep "you" only inside direct action steps and list items that are already phrased that way.
- Do not use hype, slogans, rhetorical questions for effect, exclamation marks, or sales language.

### 3. Sentence habits
- Medium-length sentences, often with a subordinate clause up front: "Given that..., ", "Although..., ", "Since..., ".
- Define a term the first time it appears, in a clause or in parentheses: "backlash (i.e., ...)", "pooling: gathering the top n results from..." Use "i.e." and "e.g." inside parentheses.
- Enumerate inline with (1), (2), (3) and semicolons when a sentence carries a short process or set of conditions.
- Put the general statement first, then the concrete example: "For example,", "For instance,", "In practice,".
- Use connectives that show reasoning: "However,", "In contrast,", "In other words,", "Therefore,", "Specifically,", "Crucially,", "In addition,", "Despite this,", "Finally,".
- Hedge claims to the strength of the evidence: "suggests", "is likely to", "may", "arguably", "tends to". Do not hedge plain facts, dates, clause numbers or definitions.

### 4. Practical questions as run-in headings
Where a passage covers practical issues, a short bold question followed by its answer works well (as in "**How many topics are required?** In practice, ..."). Use this where the source already lists considerations; do not restructure the source into it wholesale.

### 5. Balance
- Present what a method or standard offers, then what it does not (benefits, then limitations). Say plainly where evidence is thin.
- State trade-offs: what is gained, what it costs, who has to do the work.
- Keep the recurring message that human judgement, domain expertise and oversight remain necessary, and that none of this is a "silver bullet".

### 6. Things to avoid
- Em dashes and en dashes (use a plain hyphen, " - ", or restructure). Write ranges as "6-12".
- American spelling (use organisation, programme, behaviour, standardised, judgement).
- Bullet-point fragments rewritten into long prose: keep lists as lists.
- Headings written as instructions or as what the reader will do with the content ("An evaluation plan to copy", "Public guidance to draw on"). Name the section instead ("An example evaluation plan", "Public guidance"). "How to use this guide" is fine, because the instruction is the subject.
- Promotional adjectives ("powerful", "seamless", "world-class", "robust" as praise).
- Ticking, completion or guarantee language: checklists and tools "improve the chances of successful adoption but do not guarantee it" and are "prompts for judgement".
- Naming any existing client or organisation that is not already named as a public standard, regulator or published source.

## Before and after

Before:
> Averages hide the dimension that is actually stopping progress. The assessment therefore does not simply average the pillars:

After:
> A simple average is a poor guide to readiness, since a strong score in one pillar can hide the pillar that is actually stopping progress. The assessment therefore does not average the pillars; instead, scoring works as follows:

Before:
> Run a readiness assessment before finalising an AI strategy's roadmap and sequencing, not after pilots have already stalled.

After (list item, kept short):
> Assess before committing: run a readiness assessment before finalising the roadmap and its sequencing, rather than after pilots have already stalled.

Before:
> Legal duties vary by sector and by size. Take advice.

After:
> Legal duties vary by sector and by organisation size; in other words, a general summary cannot say what applies to a particular organisation, and advice should be taken on the specific case.

## Concision pass (Strunk, The Elements of Style, 1918; full text in internal/marketing/_work/strunk.txt)

Paul asked for tight text where every word counts. The rules that matter most here:

- **Omit needless words** (Rule 13). "A sentence should contain no unnecessary words, a paragraph no unnecessary sentences." This does not mean short sentences or missing detail: "make every word tell".
- **Active voice** (Rule 10). Name the actor where it is known.
- **Positive form** (Rule 11). Say what is, not what is not.
- **Definite, specific, concrete language** (Rule 12). Prefer the particular to the general.
- **Combine** a single idea spread over several loose sentences (Rule 14). Parallel form for parallel ideas (Rule 15). Keep related words together (Rule 16). Put the emphatic words at the end of the sentence (Rule 18).
- **One paragraph per topic, topic sentence first** (Rules 8-9).
- Cut: "the fact that", "in order to" (to), "it is important to note that", "there is/are ... that", "who is / which was", "a number of", "in terms of", "with respect to", "in the context of", "is able to" (can), "serves to", "plays a role in", "as well as" (and), nominalisations ("make a decision" -> "decide"), and stacked qualifiers ("rather", "very", "quite", "somewhat").
- Cut sentences that only restate the heading, announce what comes next, or close with "In sum," and repeat the section. Keep a signpost only if it tells the reader something the heading does not (scope, order, a cross-reference).
- Keep hedges that carry real uncertainty ("suggests", "tends to"); cut hedges that do not.

## Readability rules: plain, complete sentences

Added November 2026, after a review against research on what makes AI-written text hard to read (the features below are the ones readers must stop and decode). These rules take priority over the concision pass when the two conflict: a word such as "that", "of" or "which" that makes a sentence easier to parse is not a needless word. Write for a reader who is skimming, as one would explain it to a colleague outside the field. Use full, ordinary sentences, and reread each paragraph for anything a first-time reader would have to stop and decode.

1. **No personification of things.** A document, standard, table, risk or tool does not eat, hide, bite, feed, invite, protect, tell or ask. Say what actually happens ("a total hides where the gaps are" becomes "a total does not show where the gaps are"). Conventional wording stays: "the table shows", "this section covers", "the Act requires", "the standard defines", "obligations fall on the provider", "the regulation carries penalties", "this chapter sits between X and Y" only where a plain verb ("comes between") is not clearer.
2. **Common wording over coinages.** Use the standard phrase. Avoid invented compounds and metaphors ("management-system wrapper", "launch-week usage", "spine", "front door" for a process), unless the book defines the term and uses it consistently. Defined terms such as Adopt/Enable/Build, "Start here", idea lenses and binding constraint stay.
3. **No nouns turned into verbs.** Use a standard verb: "stand up a register" becomes "set up a register"; "tier training" becomes "divide training into tiers"; "surface values" becomes "bring out" or "identify"; "operationalise" becomes "put into practice". Established technical verbs stay (monitor, test, score, scale, benchmark, prompt, log, flag in its ordinary sense).
4. **No more than two nouns in a row.** Break a longer stack with "of", "for" or a relative clause: "enterprise-level compliance decision" becomes "a compliance decision made at enterprise level"; "human-review override log" becomes "a log of human overrides". Fixed names and standard terms stay (AI management system, data protection impact assessment, AI use cases, risk management framework, Organisation for Economic Co-operation and Development). Where a standard term sits inside a longer stack, keep the term and move the rest out of the stack.
5. **Keep "that".** Keep "that" in relative clauses ("the risks that the gaps create", not "the risks the gaps create") and in complement clauses ("confirm that the results are valid", not "confirm the results are valid"). Keep it in headings and list items too, when the sentence would otherwise be hard to parse. "That" may be dropped only in fixed, short idioms ("the way things are").
6. **Keep related words together.** Keep a subject close to its verb and a verb close to its object. A sentence of 40 words or more should normally be split in two; one of 60 or more always. Move long parentheticals, lists and qualifications to a following sentence or a list. Where a legal paraphrase is long, split it by obligation and keep each obligation whole.
7. **No telegraphic prose.** Prose and list items are complete sentences or clear imperatives, with articles ("the", "a") kept. Table cells may be fragments, but must not contain unexplained shorthand, noun stacks of three or more nouns, or invented verbs.
9. **Say how each idea connects to the last.** Open a paragraph or move to a new point with a plain linking word or phrase ("However", "For this reason", "At the same time", "As a general rule", "Firstly... secondly", "To answer that question") so that the reader does not have to infer the link. Do not stack connectives, and do not use one where nothing follows from what came before ("therefore" only for a real consequence).
10. **Point first, then the example; define a term where it first appears.** State the general point, then illustrate it. Give a term's meaning in the sentence that introduces it ("narrow, meaning designed for a specific task"; "an agent is a system that..."). Give the reason for a distinction before the example that shows it.
11. **Complete phrases, not fragments or figures.** Replace a question fragment ("what kind?") with a full sentence, and replace a figure of speech ("ladder", "rung", "sign", "traces back") with the literal word ("spectrum", "stage", "indication", "can be traced to").
12. **Concrete content, not abstract nouns.** Say what happens, to whom and with what. "Used routinely" becomes "is a normal part of the work"; "supports the process" needs the actual step. Do not swap a plain word for a more abstract one ("buying" stays "buying", not "procuring" or "integrating"), and do not add a phrase such as "ensuring that" or "enabling" unless it adds a fact.
13. **Keep caveats, definitions and column explanations.** Do not delete a sentence that qualifies a figure ("every figure is self-reported"), explains how to read a table column ("the grade shows how much research supports the link, not how likely failure is"), or states the scope of a claim. When rewording, keep the specific wording of a vague-sounding point ("a regulatory decision point somewhere along the spectrum") rather than replacing it with something vaguer.
14. **Dated wording and plain claims.** Use "as of 2026" and not "now", "currently" or "recently". Do not add intensifiers or praise ("remarkably", "significant", "key") that the evidence does not support. Use "while" or "although" in preference to "whilst".
15. **Length: add words only for a link, a definition or a concrete detail.** Making a text easier to read can make it longer, and that is acceptable. A sentence that restates the one before it, or a clause that only adds formality, is not. Check each paragraph for a comma splice, a missing space after a full stop, and a dangling opening phrase ("Similar to examining failures, this evidence...").
16. **Plain but slightly formal wording; "path", not "route".** Prefer the verb that a careful professional would use in a report: "suggests" for "points to", "achieve" for "meet", "identify" for "find", "prioritise" for "choose", "address" for "settle", "reject" for "decline", "outset" for "start". Do not make the wording abstract or longer for its own sake, and keep a term the same everywhere ("path to production", not "route to production" in one place and "path" in another). Use "path", "way" or "channel" in place of "route" (for example "path to production", "escalation path", "a protected channel for raising concerns"), as the author prefers. Give a reason or an example after a general claim, and keep hedges ("can", "may", "often") where the evidence is not firm. Do not soften a sourced claim ("most" to "many") without checking the source.
17. **Restate these rules in long editing sessions.** The problems become more frequent the longer a session runs.

Rules 9-15 were added in November 2026 after a comparison of the concise guide with the author's own rewrite of it: the rewrite read better because it linked ideas, defined terms and used complete phrases, and it lost some caveats and gained some abstract wording, which rules 12-14 now guard against.

What does not change: numbers, URLs, citations, reference lists, quotations, headings (they are cross-referenced), defined terms and hedges.

## Editing patterns: practical, professional wording

These patterns come from the author's own edits to the practical guide. Apply them after the readability rules. They never remove a citation, a reference or a link: the academic grounding stays, and the patterns change how it is presented.

**Wording**

1. **Practitioner language, not academic language.** If a non-specialist executive would not naturally say it, simplify it. "Artefact" becomes "document", "system", "capability" or "component"; "authors the plan" becomes "determines the plan"; "put basic controls in place" becomes "establish governance and controls"; "thinnest evidence" becomes "weakest evidence"; "route to production" becomes "path to production". Terms that the book defines and uses consistently (for example "binding constraint") may stay.
2. **Lead with the practical point.** Put the action or implication in the first sentence and the supporting theory after it.
3. **Define a concept by distinction.** Say what it is and what it is not: adoption versus maturity, readiness versus maturity, ethics versus compliance, governance versus risk management, agent versus workflow.
4. **Prefer a comparison to a long definition.** A pair of short definitions ("Adoption describes how widely AI is used. Maturity describes how well the organisation is prepared to use it.") is easier to remember than a paragraph.

**Structure**

5. **Principle, then practice, then evidence.** Define the concept, explain how to apply it, then support it with evidence.
6. **References sit behind the advice.** Standards and frameworks (ISO/IEC 42001, the NIST AI RMF, the OECD principles, the ICO, the EU AI Act) support a recommendation and do not lead it. Advice first, standards second.
7. **One strong example per point.** Remove duplicate illustrations.
8. **Turn principles into questions.** Is it fair? Can it be explained? Who benefits? Who bears the risk? Does it respect privacy and autonomy?
9. **Name the actor.** "Assign a business owner", "appoint a named reviewer", "define an accountable executive". Always say who acts.
10. **Observable outcomes, not abstract ones.** Prefer "reduces risk", "increases throughput", "improves accuracy" or "reduces handling time" to "improves maturity" or "creates value".

**Concision**

11. **Explain once, then refer back.** Repeated themes (start with the business problem, governance matters, data matters, the inventory matters, AI is not only technology) are explained in one place and referred to elsewhere.
12. **Standards belong in a table.** A short table (standard, purpose) replaces a prose description. Keep the citation.
13. **Regulation leads to actions.** Check applicability, classify risk, complete the required assessments, keep evidence.

**Tone**

14. **Describe the work, not the aspiration.** Avoid "transformational journey", "unlock value", "leverage AI" and "drive innovation". Use improve, reduce, automate, support, assess and monitor.
15. **Separate evidence from causation.** "The evidence suggests", "often associated with" and "typically" are better than "AI initiatives fail because".
16. **Qualify statements about organisational practice** with "typically", "often" or "commonly", so that the text does not imply a single correct approach.

**Whole document**

17. **Each section answers one of four questions:** Why (strategy, value, direction)? Are we ready (readiness, skills, governance)? How (delivery, change, scaling)? Can we prove it (evaluation, compliance, evidence)? Content that supports none of them is a candidate for removal.
18. **Frameworks over narrative.** Readiness pillars, failure patterns, operating models, risk tiers, governance structures and lifecycle gates are easier to remember as a table or a framework than as prose.

**The test for every paragraph:** what decision does it help the reader make, who makes that decision, and what evidence do they need? If the paragraph cannot answer those questions, shorten or remove it.
