---
title: "The AI Adoption Framework"
section: guide
order: 0
summary: "Start here: the AI Adoption Framework and its design principles."
status: in-review
owner: Paul Clough
updated: 2026-11-18
---

# The AI Adoption Framework
### A summary of the framework and the principles behind it

---

## What this is

This guide is about how an organisation adopts AI responsibly: how it decides what AI is for, prepares its people and data, keeps its use of AI safe and lawful, and delivers systems that people can trust. The main chapters cover strategy, readiness, literacy, change management, ethics, compliance, governance, regulation, project delivery and trustworthy AI, and the practical chapters that follow help put each part into practice.

Everything in the guide is built around a small set of foundational principles, which the AI Adoption Framework captures. It also rests on named standards rather than generic advice. These are ISO/IEC 42001 (an international standard for AI management systems), the National Institute of Standards and Technology (NIST) AI Risk Management Framework (a voluntary US framework for managing AI risk), the EU AI Act, UK GDPR and the Information Commissioner's Office (ICO) AI and Data Protection Risk Toolkit (guidance from the UK data protection regulator). This chapter explains the framework and the principles behind it. The chapters that follow can be read in order or one at a time.

---

## The AI Adoption Framework

![The AI Adoption Framework: four enterprise capabilities (strategy, readiness, literacy, change management) sit above Responsible AI, which is drawn as an outline around the three pillars (ethics, compliance, governance), the AI project and the individual. Governance has four parts: structure and accountability, then a cycle of AI risk, controls and assurance. The outcomes are Trustworthy AI and value and impact, which feed back to the enterprise capabilities.](/images/framework-simple.svg)

The framework contains two kinds of item. **Activities** each have an owner and a process: the four enterprise capabilities at the top (**AI strategy**, **AI readiness**, **AI literacy** and **AI change management**), the three pillars (**AI ethics**, **AI compliance** and **AI governance**) and the **AI project**, which is the organisation's own delivery lifecycle with AI checks built in. **Results** are what the activities produce when they work together: **Responsible AI**, **Trustworthy AI**, and **value and impact**. Responsible AI is therefore drawn as an outline around the pillars, the project and the individual, and not as a step in a sequence.

The pillars ask different questions. Ethics asks whether a use of AI is right. Compliance asks whether it is lawful and whether the organisation can show it. Governance asks who decides and whether the use is under control, and it has four parts: structure and accountability, then a cycle of AI risk, controls and assurance. Responsible AI is what the organisation has when the three pillars work together, and it leads to **Trustworthy AI**, a property of each individual system. The scale changes at that step: even a well-run organisation has to establish trust for each system separately. **Value and impact**, the benefits and risks measured once a system is in use, feed back into the enterprise capabilities.

Three design principles shape how each box should be read. The first is that **AI work should extend existing organisational processes wherever possible**. The organisation adds AI responsibilities to its risk, audit, algorithmic-review (checks on automated decision-making) and delivery functions rather than creating parallel structures without a clear need. The second is that **the activities contribute to AI adoption, but not in a fixed sequence**. The enterprise-level boxes are standing capabilities: a readiness gap can reshape the strategy, and a governance gap can reveal a literacy need. These are design principles informed by practice and the sources discussed in Appendix C, not independently validated predictions of success.

The third principle runs through the whole design rather than appearing as a box. The framework was built for responsible AI from the start, so **Responsible AI surrounds the organisation**. The levels view in the next section shows it as the outer layer around everything else.

The framework shows the parts of AI adoption and what each contains. It does not show the order in which an organisation usually builds them. *Putting the framework into action*, the last chapter of Part 1, does that: it sets out an essential route of eight steps and three decision points, and the route-map pages that follow it draw the same route as a map.

## Where to start

Organisations come to AI from different places, and this guide is written to be useful at each of them. An organisation with no AI yet gains from knowing what to put in place before a first pilot. An organisation that has used AI for years often still finds gaps in its inventory, its evidence or its cost control. The "Find your route" page at the front of the book groups common situations by where an organisation stands, from just starting, through early or informal use and piloting, to live and scaling, and names the chapters to read first. It is a reading guide and not a maturity score, and one organisation can sit in different places for different teams. *Putting the framework into action* explains where to join the route in each case, and *AI Adoption for Smaller Organisations* gives a lighter version of the whole framework for organisations that need to scale the administration down.

## Three levels of responsibility

The framework shows what connects to what, but not where responsibility lies. Responsible AI describes what an organisation has when ethics, compliance and governance work together, whether it builds AI or uses AI built by others. Those three pillars do not look the same everywhere in the organisation. They appear differently at three levels, each operating within the one above:

| Level | Who | What it does |
|---|---|---|
| **Enterprise** | Leadership, the governance function, risk, legal and the data protection officer | Sets the ethics, compliance and governance framework for the whole organisation |
| **Project** | The accountable owner, delivery team, change lead and assurance | Applies that framework to one specific system, with evidence at each gate |
| **Individual** | Anyone working on or with AI | Exercises judgement within the boundary, and is personally accountable for what they build, approve, send or act on |

All three levels sit inside a boundary that the organisation does not design for itself: external regulation, such as the EU AI Act, UK GDPR and the rules of sector regulators. Within that boundary, policy and process can never anticipate every prompt, output or decision, which is why the individual level is where controls ultimately work or fail.

## Maturity and adoption

The framework is structural rather than temporal. It shows what connects to what, but not how far along each part an organisation has travelled, and it sets no required order between the four enterprise capabilities. The idea of maturity fills that gap: the framework shows the shape of a mature AI programme, and a maturity model shows how far along that shape an organisation is.

Maturity is easily confused with adoption, and the two can move independently. **AI adoption** is how far AI has become part of everyday work. It is often measured through usage, but usage alone is not evidence of success. Usage, adoption and value form a hierarchy. *Usage* is whether people use AI, however well governed or effective that use is. *Adoption* is whether AI changes behaviours, processes or decisions in a sustained way. *Value* is how those changes produce results that matter to the organisation, such as lower costs, higher revenue or a better service. Progress at one level does not guarantee progress at the next, so each level needs its own evidence. **AI maturity**, by contrast, measures capability: how developed an organisation's strategy, data foundations, talent and governance are, however much AI is in use. Many people may use AI tools with no governance, no strategy and no measurable value, which is high usage and low maturity. An organisation that adopts AI slowly and selectively can be reasonably mature. The aim is to develop the two together.

Two established models help put AI's progress in context, because AI is not the first technology to be adopted unevenly. Everett Rogers's **Diffusion of Innovation** (1962) describes how any new technology spreads through a population. Adopters fall into categories, from innovators and early adopters through the early and late majority to laggards, and together they trace an S-curve. **Gartner's Hype Cycle** tracks market expectations of a technology against its proven value, through five phases: the Innovation Trigger, the Peak of Inflated Expectations, the Trough of Disillusionment, the Slope of Enlightenment and the Plateau of Productivity. It is distinct from a product's actual adoption curve, although the two are often confused. Gartner's 2026 Hype Cycles place generative AI in the Trough of Disillusionment and agentic AI at the Peak of Inflated Expectations, which is a reminder that different AI technologies can sit at very different points at the same time within one organisation. *Why AI adoption succeeds and fails* sets out where organisations stand in 2026 and what the evidence says about the gap between use and value.

## Why standards only cover part of this

ISO/IEC 42001 and the NIST AI Risk Management Framework (RMF) already address governance, risk, competence and organisational culture. ISO/IEC 42001 includes resources, competence, awareness and communication; NIST's GOVERN function includes training and a culture of risk management. Readiness, literacy and change are therefore not wholly outside their scope.

This book adds a practical method for connecting those concerns to strategy, use-case selection, delivery and changes to everyday work. BCG's "10-20-70" rule is a practitioner heuristic about the effort needed for AI adoption, not a measured division of standards coverage. McKinsey's 2026 survey also associates organisational practices with reported outcomes, without establishing causation. The framework complements the standards rather than replacing them; *Framework and standards* provides a thematic crosswalk and explains its limits.

---

## How to use this guide

Each chapter stands alone, so readers can start wherever their question lies, and the "Find your route" page at the front suggests where. Readers new to AI may prefer to begin with *AI Foundations*, the next chapter, which sets out the vocabulary the rest of the guide uses. Readers who already run AI systems can go straight to the row for their situation in the table above or on the "Find your route" page, because *AI Foundations* is useful but not a prerequisite.

Wherever you start, treat the checklists, assessments and templates in this handbook as support for informed judgement. Adapt them to your circumstances, the risks involved and any obligations that apply. Completing a checklist is not evidence of successful adoption or of legal compliance, and this note is not repeated in each chapter. For a single list of actions, Appendix B, the *Blueprint*, sets out what to consider for the organisation and for a project. A shorter companion book, *A Practitioner's Guide to AI Adoption*, summarises the whole framework in one standalone text with its own checklist.

---

## References

Gartner. (2026). *Hype cycle for artificial intelligence, 2026*. https://www.gartner.com/en/documents/8319853

Gartner. (2026). *2026 hype cycle for agentic AI*. https://www.gartner.com/en/articles/hype-cycle-for-agentic-ai
