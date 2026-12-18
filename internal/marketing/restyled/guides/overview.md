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

Three design principles lie behind the framework and shape how each box should be read. The first is that **every box augments an existing organisational process, and none runs in parallel**. Rather than building AI-specific structures, the organisation extends the risk, audit, algorithmic-review (checks on automated decision-making) and delivery functions it already has so that they cover AI. The second is that **the activities contribute to AI adoption, but not in a fixed sequence**. The enterprise-level boxes are standing capabilities rather than a checklist to complete once: a readiness gap reshapes the strategy, a governance gap can show that a literacy need exists, and the cycle continues. These first two are the framework's most consistently validated findings.

The third principle runs through the whole design rather than appearing as a box. The framework was built for responsible AI from the start, so **Responsible AI surrounds the organisation**. The levels view in the next section shows it as the outer layer around everything else.

The framework shows the parts of AI adoption and what each contains. It does not show the order in which an organisation usually builds them. The example adoption journey at the front of the book does that, and the rest of the book explains each part of it.

## Where are you on the journey?

Organisations come to AI from different places, and this guide is written to be useful at each of them. An organisation with no AI yet gains from knowing what to put in place before a first pilot. An organisation that has used AI for years often still finds gaps in its inventory, its evidence or its cost control. Use the table to find a place to start. It is a reading guide and not a maturity score, and one organisation can sit in different rows for different teams.

| Where you are | What it looks like | Good places to start |
|---|---|---|
| **Just starting** | Little or no AI in use, or a first idea | *AI Foundations*; *Finding and shortlisting AI use cases*; *AI Strategy*; the first 90 days below |
| **Early or informal use** | Staff use assistants or AI features in software, with no policy or register yet | *Governance on a page*; *AI Literacy*; *Deploying and using AI you did not build*; *Templates: draft AI management documents* |
| **Piloting** | A few pilots running and some value shown, but no clear route to production | *AI Project Lifecycle*; *AI Adoption and Change Management*; *Evaluating AI systems: from tests to evals*; *Why AI adoption succeeds and fails* |
| **Live and scaling** | Several systems in use, and a need for a portfolio view, assurance, cost control or certification | *Scaling AI: operating model, portfolio and cost*; *Measuring the success of an AI system*; *Securing AI systems: the language and the checks*; *Framework and standards*; *AI Compliance* |

## A typical first 90 days for an organisation starting out

The table below draws on the nine "Start here" items in the checklist in Appendix B. The order and pace differ between organisations, and the readiness assessment helps decide where to begin, so treat it as a prompt for judgement and not a guarantee of success. It comes from Analytics8's experience of supporting adoption and has not been tested in published evaluations.

| When | Typical actions | Where |
|---|---|---|
| **Weeks 1 to 4** | Name an accountable executive and set up the AI working group. Start the AI inventory (a list of the AI systems in use or planned). Publish an AI policy and agree a short set of AI principles | *AI Governance*; *Responsible AI* |
| **Weeks 5 to 8** | Write a short statement of direction. Assess readiness before committing to a roadmap. Gather ideas through a front door and screen them | *AI Strategy*; *AI Readiness*; *Finding and shortlisting AI use cases* |
| **Weeks 9 to 12** | Choose two or three pilots. Classify each system's risk in writing, and, where personal data is involved, check whether a data protection impact assessment (a structured check of risks to people from using their data) is needed. Take a baseline and name a benefit owner. Put a gate between pilot and production, and review each pilot | *AI Strategy*; *AI Compliance*; *AI Project Lifecycle* |

The table assumes an organisation that is starting with little or no use of AI. Governance comes early because staff often use AI tools before any strategy exists, so the risk is present from the start. Organisations in other situations can begin at a different point:

- **Little or no AI use:** follow the table as written.
- **Informal use already under way:** start with the inventory and the AI policy, to find out what is in use and set rules for it, and then move to direction and use cases.
- **Pilots that do not scale:** start by reviewing each pilot against the gate between pilot and production and against its benefit case, and then strengthen governance and the operating model (see *Scaling AI: operating model, portfolio and cost*).
- **Live systems already in use:** start with the inventory and a written risk classification for each system, then look for gaps in evaluation, security and cost control (see *Evaluating AI systems: from tests to evals*, *Securing AI systems: the language and the checks* and *Scaling AI: operating model, portfolio and cost*).

A smaller organisation can start with the lighter route in *AI Adoption for Smaller Organisations*: one page of direction, one accountable person, an inventory, a short policy and principles, a risk log, and a simple check before anything goes live.

## Three levels of responsibility

The framework shows what connects to what, but not where responsibility lies. Responsible AI describes what an organisation has when ethics, compliance and governance work together, whether it builds AI or uses AI built by others. Those three pillars do not look the same everywhere in the organisation. They appear differently at three levels, each operating within the one above:

| Level | Who | What it does |
|---|---|---|
| **Enterprise** | Leadership, the governance function, risk, legal and the data protection officer | Sets the ethics, compliance and governance framework for the whole organisation |
| **Project** | The accountable owner, delivery team, change lead and assurance | Applies that framework to one specific system, with evidence at each gate |
| **Individual** | Anyone working on or with AI | Exercises judgement within the boundary, and is personally accountable for what they build, approve, send or act on |

All three levels sit inside a boundary that the organisation does not design for itself: external regulation, such as the EU AI Act, UK GDPR and the rules of sector regulators. Within that boundary, policy and process can never anticipate every prompt, output or decision, which is why the individual level is where controls ultimately work or fail.

![The AI Adoption Framework by level: external regulation surrounds Responsible AI, which surrounds the enterprise, project and individual levels. Ethics, compliance and governance appear at each level. Enterprise capabilities (strategy, readiness, literacy, adoption and change management) shape Responsible AI, which produces Trustworthy AI](/images/framework-levels.png)

## Why standards only cover part of this

Readers who know ISO/IEC 42001 and the NIST AI Risk Management Framework (RMF) may reasonably ask why another framework is needed. The answer lies in what those standards were designed to cover. Set against them, **Governance and Compliance are fully covered** by named clauses and functions, and **Strategy and Ethics are partly covered**. **Readiness, Literacy and Change Management sit outside their scope by design**, because both standards assume that an AI-capable organisation already exists.

That gap matters more than it might seem. BCG's "10-20-70" rule (about 70% of the effort lies in people and process, not technology) and McKinsey's 2026 adoption data, arrived at independently, point to the same conclusion. The frameworks most often treated as "the" answer to AI governance cover only the smaller share of what decides whether adoption succeeds. This framework therefore sits as a layer around the standards rather than as an alternative to them. *Framework and standards* sets out the relationship clause by clause.

---

## How to use this guide

Each chapter stands alone, so readers can start wherever their question lies, and the "Find your route" page at the front suggests where. Readers new to AI may prefer to begin with *AI Foundations*, the next chapter, which sets out the vocabulary the rest of the guide uses. Readers who already run AI systems can go straight to the row for their situation in the table above or on the "Find your route" page, because *AI Foundations* is useful but not a prerequisite.

Wherever you start, treat the checklists, blueprint and templates as prompts for judgement rather than a scorecard: working through them improves the chances of successful AI adoption but does not guarantee it. For a single list of actions, Appendix B, the *Blueprint*, sets out what to consider for the organisation and for a project. A shorter companion book, *AI Adoption: a practical guide*, summarises the whole framework in one standalone text with its own checklist.
