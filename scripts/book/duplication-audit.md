# Cross-chapter duplication audit

This is a read-only audit of every chapter in book order. It excludes consolidated-reference and Appendix E. Each action names the owner, the one place that keeps the full treatment. Word savings are approximate.

## Summary

1. The **trustworthiness frameworks** are the largest repeat. NIST's seven characteristics appear almost word for word in Compliance 2.3 and Trustworthy AI 3. The EU HLEG definition and its seven requirements recur in Compliance, Regulation, Trustworthy AI and Responsible AI.
2. **The framework is explained three times**: in the overview, in Maturity 2.1-2.3 and 5, and in several chapter openings (Project Lifecycle, Trustworthy AI, Strategy 2.1, Change Management 2.1). The three levels of responsibility are set out in full in the overview, Maturity 2.3 and Responsible AI 5.
3. **Compliance 7 repeats Governance**: the committee (7.1 and 3.2), the risk lifecycle (7.4 and 4.2) and ISO/IEC 38507 and 23894. It also repeats vendor and literacy material.
4. **Delivery checks repeat.** Deploying 6 copies Project Lifecycle 3.4 almost word for word. The Copilot trial figures appear in both Evaluating and the Copilot case study.
5. **Statistics recur**: BCG 10-20-70 twice within Change Management, the McKinsey 6%/37% and 80%/37% figures, the Gartner pilot-to-scale claim, and the radiology study.
6. **Operating models** (centre of excellence, embedded, hub-and-spoke) appear in both Change Management 3.2 and Scaling.
7. **Smaller-organisation material** in Writing the strategy document and Smaller Organisations 6.1 repeats material in Templates and Smaller Organisations.
8. **Some "how this connects" material is stale.** Maturity 5 still refers to "seven companion documents". The overview's numbered briefing list follows the old website order. Its "How to use this guide" section repeats the Find your route page.
9. **Many cross-references are broken.** Some point to things the book does not have, such as the coverage heatmap, Blueprint web links, a "top-ten list" and an "AI Ethics course". Others point to the wrong section, such as Rewired and the data-work note. Two guides also cite an internal "briefing".
10. **Total: 52 actions** (48 cuts, 4 merges) in 23 files, **about 3,050 words saved**. Eleven files need no duplication action.

**Keep these.** Keep the overview's diagram paragraph, levels table and briefing list; the briefing list owns "which chapter answers which question". Also keep:
- the Maturity 6 checklist, which collects one item from each chapter by design;
- the Templates versions of the supplier check, risk treatment and acceptable-use policy, which are forms;
- the mapping tables in Writing the strategy document and in Trustworthy AI 3.1 and 5;
- every mention of one sentence that already carries a cross-reference.

**Table rule.** The brief keeps every table. Apply the one table deletion (Maturity 5) only if Paul agrees. If he does not, trim that table's stale rows instead.

---

## Part 1

### guides/overview.md
- [MERGE] The framework diagram - "three coequal pillars: Ethics, Compliance, and Governance" - owner: this file - +10 words - add the governance cycle of risk, controls and assurance from Maturity 2.1.
- [REDUCE] Why standards only cover part of this - "Checking every diagram topic against ISO/IEC 42001" - owner: *Framework and standards* (guides/framework-and-standards) - ~90 words - keep the anchoring result and the BCG link.
- [REDUCE] How to use this guide - bullets "Based in the UK?" to "Need one topic specifically?" - owner: the build's Find your route page - ~170 words - keep the checklist-judgement bullet and the Blueprint bullet.

Cross-references to fix:
- The numbered briefing list follows the website order. For example, Maturity is listed as "12 ... the capstone" but is the third chapter, and the numbers read as chapter numbers.
- The text still says "twelve briefings".
- Remove the web-only material: "download the one-page version" and "printed or exported together".

### guides/ai-foundations.md
No actions. This chapter owns the OECD definition, the system test, forms of AI, the autonomy ladder and "What makes AI hard to govern".
Cross-references to fix:
- Section 6 "(see *Deploying and using AI*)": use the full title.
- The lens table's Security row: point it to *Securing AI systems: the language and the checks*.

### briefings/maturity-and-adoption.md
This chapter owns the box-by-box reading (2.1) and the 2026 adoption snapshot (4).
- [REDUCE] 1. Purpose and scope - "It covers:" list - owner: *The AI Adoption Framework* (guides/overview) - ~50 words - replace the list with one sentence.
- [REDUCE] 2.1 - "The diagram also states its central design principle directly" - owner: *The AI Adoption Framework* - ~45 words - keep one sentence and the existing Governance 3.4 and Lifecycle 2.1 cross-references.
- [REDUCE] 2.2 - "Their connectors are plain lines because" - owner: *The AI Adoption Framework* (the second principle) - ~40 words - keep the sentence about shape versus "how far along".
- [REDUCE] 2.3 Three levels - "Enterprise. Strategy, readiness, literacy and adoption shape" - owner: *Responsible AI Briefing* (Section 5) - ~200 words - cut to one sentence. Move the detail on which assessment scores which level into Responsible AI 5.
- [DELETE] 5. Bringing it together - the "Stage / Question / Companion document" table - owner: 2.1 of this file and the overview list - ~150 words - the table is stale ("seven companion documents") and leaves out change management and project. This needs Paul's agreement under the table rule.
- [DELETE] 5 - "The loop is iterative, not linear" - owner: *The AI Adoption Framework* - ~45 words - this is the third statement of the point.
- [REDUCE] 5 - "Regulation is the external constraint" - owner: *AI Regulation Briefing: EU & UK Focus* - ~35 words.

Cross-references to fix:
- "seven companion documents" appears in both section 1 and section 5.
- In 2.1, "Compliance Briefing (NIST's seven ...)" should point to *Trustworthy AI Briefing*.
- In 2.1, "Regulation Briefing (the EU HLEG's ...)" should point to *AI Compliance Briefing*.
- Checklist item 4 cites the Responsible AI Briefing. It should cite *AI Ethics Briefing*.

### guides/why-ai-adoption-succeeds-and-fails.md
This chapter owns the twelve failure modes, the pilot-to-production theme and the 80%/37% gap.
- [REDUCE] Where the sources differ - "Is the value broad or narrow?" - owner: The short answer (same file) - ~35 words - this bullet repeats the 6%, 37% and 48.5% figures.

Cross-references to fix:
- "the assessment's own guide, *Why AI initiatives fail and what to do about it*" is not in the book. Check whether it is an internal Analytics8 document.

## Part 2

### briefings/strategy.md
This chapter owns the matrix (3.1a), the Gartner pilot-to-scale claim (3.2), build, buy or partner, and the six steps.
- [REDUCE] 2.1 Strategy vs. readiness vs. literacy - "The three inputs feed the same" - owner: *The AI Adoption Framework* - ~60 words - keep the sentence that readiness gaps reshape strategy, because Readiness Section 6 cites it.

Cross-references to fix:
- Remove the 3.4 download links.
- In 3.2, add *Why AI adoption succeeds and fails*.

### guides/finding-and-shortlisting-ai-use-cases.md
No actions. This chapter owns Adopt, Enable and Build. The Foundations table has different columns.

### guides/writing-an-ai-strategy-document.md
- [REDUCE] Scaling down for a smaller organisation - "For a very small organisation, go further and write two pages" - owner: *AI Adoption for Smaller Organisations* - ~35 words.

### guides/assessing-an-ai-strategy.md
No actions.

Cross-references to fix:
- "This page" appears twice in section 1 and again in the closing note.
- In the area 4 row, add *Scaling AI: operating model, portfolio and cost*.

### briefings/readiness.md
- [REDUCE] 2.2 - "Gartner's research is direct: most AI projects fail to scale" - owner: *AI Strategy Briefing* (3.2) and *Why AI adoption succeeds and fails* - ~30 words.
- [REDUCE] 3.1 - closing paragraph, "Published frameworks share six themes" - owner: Section 4 (same file) - ~25 words - the point repeats within the chapter. Keep the explanation of why two pillars were added.

Cross-references to fix:
- "the *Blueprint* on the guide's Apply page" should refer to Appendix B, the *Blueprint*.

### guides/using-the-readiness-assessment.md
No actions. Its recaps are acceptable.

Cross-references to fix:
- The heading "Why this page" uses web language.

### briefings/literacy.md
No actions. This chapter owns Article 4, the tiers and the acceptable-use policy as a literacy tool.

### briefings/adoption-change-management.md
This chapter owns BCG 10-20-70 (2.2), Kotter and ADKAR, calibrated trust (4.3) and the pilot-to-production gap (5).
- [REDUCE] 1. Purpose and scope - "BCG's frequently cited heuristic suggests that success depends" - owner: 2.2 (same file) - ~45 words - the heuristic repeats within the chapter.
- [REDUCE] 2.1 - bullets "AI Strategy" and "AI Literacy" - owner: *AI Strategy Briefing* (2.1) - ~50 words - keep the McCarthy sentence.
- [REDUCE] 3.2 The three common structures - "Centre of excellence (CoE) - a centralised team" - owner: *Scaling AI: operating model, portfolio and cost* - ~120 words - keep two sentences: one naming the structures, one saying "deliberate and documented". Keep the heading, because Assessing cites 3.2.

Cross-references to fix:
- 2.2 says "Rewired (see the Strategy Briefing, Section 3.2)", but Strategy 3.2 does not mention Rewired.
- 3.3 says "the technology gap in the Compliance and Readiness Briefings (MLOps, integration)", but Compliance does not cover this.

### guides/human-centred-ai-adoption.md
- [REDUCE] Why start with users - "In a field study of three hospital radiology departments" - owner: *Why AI adoption succeeds and fails* (FM9, FM10) - ~70 words - keep one sentence, because later sections refer back to the study.
- [REDUCE] Designing the interaction, "Calibrate trust" - "Calibrated reliance means people lean on the system" - owner: *AI Adoption and Change Management Briefing* (4.3) - ~35 words - keep the design advice.

Cross-references to fix:
- "*UK Government AI Playbook crosswalk*" should be *Crosswalk: AI Playbook for the UK Government*.
- "*AI Adoption and Change Management*" needs "Briefing" added.
- "the design in section four" points to a section with no number.

### guides/scaling-ai-operating-model-portfolio-and-cost.md
This chapter owns all five operating model patterns, portfolio and cost governance.
- [REDUCE] An honest limit - "The McKinsey figures above (80% reporting personal gains" - owner: *Why AI adoption succeeds and fails* - ~30 words - the figures already appear earlier in the same chapter.
- [REDUCE] AI cost governance, "Tier models" - "Use the least expensive model that meets the quality bar" - owner: *Choosing an approach and a model* - ~25 words.
- Note: once Change Management 3.2 is cut, reword "*AI Adoption and Change Management Briefing* covers three common structures".

## Part 3

### briefings/responsible-ai.md
- [MERGE] 5. Responsibility at three levels - the intro sentence - source: Maturity 2.3 - +25 words - add which assessment measures the enterprise level and which the project level, and that neither scores the individual level.

### briefings/ethics.md
- [REDUCE] 3.1 - "AI4People / Floridi and Cowls' 'Unified Framework" - owner: 3.2 (same file) - ~50 words - the five principles are listed twice. Keep the date and the "47 principles" fact.

Cross-references to fix:
- "covered in depth in the *Regulation* and *Compliance* Briefings" should name *AI Compliance Briefing* only.
- Drop "(see the *Regulation Briefing*, Section 2.3)" from the UNESCO bullet. This chapter owns UNESCO.

### briefings/compliance.md
This chapter owns the HLEG (2.2), OECD (2.4), shadow AI, ISO/IEC 42001 (4), NIST AI RMF (5), conformity assessment (6), inventory and documentation.
- [REDUCE] 2.3 NIST's seven characteristics - "Valid and reliable - the baseline, necessary condition" - owner: *Trustworthy AI Briefing* (3, 4) - ~230 words - keep one sentence that names NIST AI 100-1.
- [REDUCE] 2.5 - "Algorithmic/AI impact assessment" - owner: *AI Ethics Briefing* (4.1) - ~25 words.
- [MERGE] 4 - the "Structure:" paragraph - source: Framework and standards - +15 words - add that Annex B gives implementation guidance and Annex C lists example objectives and risk sources.
- [REDUCE] 4 - the "ISO/IEC 23894" and "ISO/IEC 38507" bullets - owner: *AI Governance Briefing* (5) - ~35 words.
- [REDUCE] 7.1 - "A named accountable owner for AI risk - mirrors" - owner: *AI Governance Briefing* (3.2) - ~85 words - cut to one sentence and move SMCR and COLP to Governance 3.2.
- [REDUCE] 7.4 - "Pre-deployment: risk assessment, DPIA" - owner: *AI Governance Briefing* (4.2) - ~65 words.
- [REDUCE] 7.5 - the "Vendor due diligence" and "Contractual terms" bullets - owner: *Deploying and using AI you did not build* (4) - ~45 words - keep the heading, because Strategy 3.3 cites 7.5.
- [REDUCE] 7.6 - "AI literacy training for staff - mandatory under" - owner: *AI Literacy Briefing* - ~45 words - add the EU-connection qualifier to "mandatory".

Cross-references to fix:
- The section 1 list names "trustworthy AI characteristics". Update it after the 2.3 cut.

### briefings/governance.md
This chapter owns structures (3.2), three lines of defence, augmentation (3.4), the human review test (3.5), the risk lifecycle (4.2), the risk tools and the ISO/IEC 38507 and 23894 standards.
- [MERGE] 3.2 - "A named accountable executive" - source: Compliance 7.1 - +15 words - add the SMCR and COLP examples.
- [REDUCE] 2.2 - the "Emergent and probabilistic behaviour" and "Model drift" bullets - owner: *AI Foundations* (section 5) - ~55 words - keep the third-party and diffuse-accountability bullets.
- [REDUCE] 4.5 - "Adversarial testing: red teaming and threat modelling" - owner: *Securing AI systems: the language and the checks* - ~45 words - keep the sentence about testing after launch.

Cross-references to fix:
- In 3.3, "see Section 7" points to the reference list.

### guides/securing-ai-systems.md
No actions. This chapter owns the security vocabulary, the threat taxonomies, red teaming, threat modelling, EchoLeak and agent controls.

### briefings/regulation.md
- [REDUCE] 4. EU AI Act - "Where the Act's concepts come from" - owner: *AI Compliance Briefing* (2.2) - ~70 words - drop the HLEG definition and the seven requirements, and keep Recital 27.
- [REDUCE] 2.3 - "UNESCO Recommendation on the Ethics of Artificial Intelligence" - owner: *AI Ethics Briefing* (3.1) - ~20 words.
- [REDUCE] 8. Checklist - items 1 "Inventory" and 2 "Classify risk" - owner: *AI Compliance Briefing* (checklist items 1-2) - ~25 words - merge the two into one item and keep the point about EU exposure.

### guides/uk-regulation-at-a-glance.md
No actions.

Cross-references to fix:
- Chapter names are in plain text.
- "the Responsible AI Briefing principles" should point to *AI Ethics Briefing*.

### guides/data-and-model-sovereignty.md
No actions.

Cross-references to fix:
- "the source briefing recorded" and "compiled in the source briefing" cite an internal briefing. Reword both.

### guides/framework-and-standards.md
This chapter owns choosing a standard, the crosswalks and "Where the framework goes beyond the standards".
- [REDUCE] What the standards are, and are not - "Reference controls (Annex A): 38 controls in nine areas" - owner: *AI Compliance Briefing* (4) - ~80 words - move the Annex B and C sentence to Compliance 4. Keep "What neither does".

Cross-references to fix:
- The "[coverage heatmap](/coverage)" link appears twice.
- "*Consolidated Reference* (Section 11)" points to a separate book.
- The line that there is "no section on AI-specific threats" is out of date, because *Securing AI systems* now covers them.
- Give "smaller-organisations guide" its full title in italics.
- "Enterprise blueprint" and "Project blueprint" should point to Appendix B.

## Part 4

### briefings/project-lifecycle.md
This chapter owns the five stages, the 3.4 activities (unintended uses, external communication, deactivation), the gates and evidence, and project readiness.
- [REDUCE] 1. Purpose and scope - "Every other box (Strategy, Readiness, Literacy" - owner: *The AI Adoption Framework* - ~100 words - the opening restates the overview.
- [REDUCE] 2.1 - "Existing risk, architecture and security review bodies add AI" - owner: *AI Governance Briefing* (3.4) - ~40 words - keep the Thoughtworks quotation.

Cross-references to fix:
- In 3.2, "the Adoption and Change Management Briefing's note on this" points to a note that does not exist.
- In 3.2, the reference to "Governance Briefing, Section 4.5" for red teaming should point to *Securing AI systems: the language and the checks*.
- In 3.3, "Strategy and Adoption Briefings on evidence-based pilot evaluation" is too vague.

### guides/evaluating-ai-systems.md
- [REDUCE] Why classic validation is not enough - "resting on one survey of AI agents in production" - owner: *Why AI adoption succeeds and fails* (FM6) - ~25 words.
- [REDUCE] Evaluating an assistant before rollout - the three GDS and DBT trial bullets - owner: *Microsoft Copilot: what to consider for one specific tool* - ~90 words - keep "Three lessons follow".

Cross-references to fix:
- "the lifecycle gates in *Deploying and using AI you did not build*" is wrong. The gates are in *AI Project Lifecycle Briefing*.

### briefings/trustworthy-ai.md
This chapter owns NIST's characteristics (3), the mapping table (3.1), trade-offs (4) and the evidence pack (6).
- [REDUCE] 1. Purpose and scope - "Trustworthy AI is the result of the whole framework" and the list that follows - owner: *The AI Adoption Framework* - ~90 words.
- [REDUCE] 2.3 - "The EU HLEG's seven key requirements" - owner: *AI Compliance Briefing* (2.2) - ~35 words - drop the list, which the 3.1 table already gives, and keep ALTAI.

### guides/deploying-and-using-ai.md
This chapter owns the vendor questions (4) and Article 26 duties (5).
- [REDUCE] 1. Know your role - "A deployer can become a provider" - owner: *AI Regulation Briefing: EU & UK Focus* (4.6) - ~40 words - keep the fine-tuning role check.
- [REDUCE] 6. Govern use once live - the "Forecast secondary and unintended uses", "Plan external communication" and "Have a way to switch it off" bullets - owner: *AI Project Lifecycle Briefing* (3.4) - ~110 words - these repeat 3.4 almost word for word. Keep the ISO references and the kill-switch sentence.

Cross-references to fix:
- The Lifecycle Briefing is named in plain text.
- The closing note still says "this page".

### guides/choosing-an-approach-and-a-model.md
- [REDUCE] A shortlist process, "Benchmarks ... weak proxies" - "Some benchmark questions may also have leaked into training data" - owner: *Evaluating AI systems: from tests to evals* - ~25 words.

### guides/microsoft-copilot-case-study.md
This chapter owns the UK government trial figures.
- [REDUCE] Issues by tool, "Indirect prompt injection" - "researchers reported EchoLeak (CVE-2025-32711)" - owner: *Securing AI systems: the language and the checks* - ~25 words - keep Microsoft's stated position.
- [REDUCE] Where the other chapters apply - the seven bullets - owner: the cross-references already in the body - ~60 words - keep only the pointers not already in the body.

Cross-references to fix:
- "the briefing raises", "The briefing sees" and "the briefing's reading" cite an internal source. Reword them.

## Part 5

### guides/governance-on-a-page.md
No actions. This chapter owns roles, the RACI, thresholds, escalation and roles in a small organisation.

Cross-references to fix:
- "Lifecycle Briefing" should be *AI Project Lifecycle Briefing*.

### guides/templates.md
No actions. The template forms are intentional.

### guides/smaller-organisations.md
- [REDUCE] 6.1 - "Five more small records complete the set" - owner: *Templates: draft AI management artefacts* (the "How to use" table) - ~90 words - keep the existing pointer to the templates.

Cross-references to fix:
- "[Blueprint](/blueprint?size=small)" and "Markings are shared" describe web features.
- "the full framework's own top-ten list" points to a list that does not exist.
- "*(Replaces the full Strategy Briefing.)*" and similar notes need full titles.

## Appendices

### guides/how-this-framework-was-developed.md
No actions. The six steps of the diagram's history are not a repeat.

Cross-references to fix:
- "*Coverage heatmap*" and "*How the heatmap was derived*" are not in the book.
- "site" appears in the Design row.

### guides/uk-government-ai-playbook-crosswalk.md
- [REDUCE] Where the guide goes further - the five bullets - owner: *Framework and standards* ("Where the framework goes beyond the standards") - ~55 words - keep the points specific to the Playbook.

Cross-references to fix:
- Some ratings are out of date. Principle 3, the Security row and "Where the Playbook goes further" predate *Securing AI systems*, and the "User research ... Not covered" rating predates *Human-centred AI adoption*. Flag both for Paul.
- The "Investment case in the Strategy Briefing" does not exist. The business case is in *Scaling AI: operating model, portfolio and cost*.
- "the seven principles of the AI Ethics course" (three places) points to a course the book does not contain.
- "resources directory" should be Appendix E.
- The "[coverage heatmap](/coverage)" link is not in the book.
- "*Deploying and using AI*" should be the full title.
- "a summarised copy" contradicts "the HTML edition".
