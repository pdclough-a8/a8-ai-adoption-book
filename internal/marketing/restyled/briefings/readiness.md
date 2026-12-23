---
title: "AI Readiness"
section: briefing
order: 2
node: readiness
summary: "Assessing the gap between where you are and where your strategy needs you to be, using the eight-pillar AI Readiness Assessment."
status: in-review
owner: Paul Clough
updated: 2026-11-18
---

# AI Readiness
### Assessing the gap between where you are and where your AI strategy needs you to be

---

**Where to start.** Level 1 (Ad hoc) is a normal starting point, and an organisation with no AI yet can use the assessment to set a baseline. Established readers can go to the risk view in Section 3 and to Section 6, which covers running an assessment in practice.

## 1. Purpose and scope

This chapter concerns **AI readiness**, the input to the framework that assesses the gaps. Even a sound strategy can fail because the organisation cannot carry it out. The review section of *Writing the AI strategy document* asks whether a strategy holds up on paper. Readiness asks the more practical question of whether the organisation could deliver it. The chapter first explains how readiness differs from maturity, then sets out the eight pillars, five maturity levels and risk view of the Analytics8 AI Readiness Assessment. It compares other organisational frameworks and the leading national benchmark, and ends with how to run an assessment.

---

## 2. What is AI readiness? Core concepts

**AI readiness** is a structured assessment of whether an organisation has the foundations (strategy, data, technology, people, governance and operating processes) to execute a given AI strategy. It is run *before or alongside* strategy-setting, not after, and answers the question: *if we tried to do this today, what would actually stop us?*

### 2.1 Readiness vs. maturity - a useful distinction

The two terms are often used interchangeably, but they answer different questions. **Readiness** is a point-in-time assessment against a specific goal, asking "are we ready to deploy this use case, or pursue this strategy?" **Maturity** is a broader, staged assessment of overall AI capability, independent of any single project, asking "how advanced is our AI capability, relative to a defined scale?"

In practice the line blurs. Most published frameworks, Gartner's included, blend the two, using maturity *stages* as the output of a readiness *assessment*. The Analytics8 assessment does the same, scoring capability on a five-level maturity scale and pairing it with the risks that the gaps create for a specific AI initiative.

### 2.2 Why readiness assessment matters

Most AI projects that fail to scale are held back by data, governance and ownership rather than by technology. Gartner's research, set out in the *AI Strategy* chapter, Section 3.2, makes the point, and *Why AI adoption succeeds and fails* gives the wider evidence. A readiness assessment identifies these gaps *before* they cause failure, rather than after a pilot has stalled.

---

## 3. The Analytics8 AI Readiness Assessment

The Analytics8 AI Readiness Assessment treats readiness as a way to reduce the risk of AI initiatives failing, especially between pilot and production. To do that, it reads one set of answers in two ways. The **maturity view** shows how developed each capability area, or pillar, is on a five-level scale. The **risk view** shows how exposed the organisation is to twelve evidence-based failure modes that research shows commonly undermine AI initiatives. Examples include choosing the wrong problem, data that is unfit for the use case, and having no route from pilot to production. The two views are linked, because each question measures a capability and each gap contributes to one or more failure risks.

The pillars and questions were shaped by published maturity frameworks, among them those of Gartner, McKinsey and Microsoft, the NIST AI RMF and ISO/IEC 42001. The failure modes come from a structured review of research on why AI initiatives fail and what successful adopters do differently.

### 3.1 The eight pillars

The pillars define what the assessment looks at. Seven form the core, and the eighth, on agentic AI (AI agents that plan and act with limited human direction), is optional.

| Pillar | What it looks at |
|---|---|
| **Strategy & Leadership** | A documented strategy linked to business goals, active sponsorship, defined outcomes, a build/buy/partner stance, and a funded roadmap that accounts for the cost of scaling |
| **Data Foundation** | Data inventory and ownership, quality, access to data and knowledge content, architecture, and privacy controls. A hard prerequisite for scaling AI: better models, talent or governance cannot compensate for unusable data. The work belongs to the organisation's wider data governance, which supports all use of data and is not an AI-only task (*AI Governance*, Section 2.2) |
| **Technology & Infrastructure** | Compute, deployment and monitoring practice (MLOps/LLMOps, that is, machine learning and large language model operations: deploying, monitoring and updating models), AI embedded in real workflows, tool selection, and security and cost settings |
| **People & Culture** | Access to AI expertise, leadership literacy, staff training and change support, trust in outputs, and openness to experimentation. Capability-building and adoption-building are treated as one pillar because they depend on each other |
| **Governance, Risk & Responsible AI** | Governance structure, risk assessment, output evaluation and monitoring, vendor due diligence, and regulatory awareness |
| **Process & Operations** | The operating model and guidance for AI, process redesign, fallback plans, process metrics, and continuous improvement |
| **AI Portfolio & Value** | Use-case prioritisation, value tracking, a defined route to production before the pilot starts, review and retirement of initiatives, and sharing of lessons |
| **Agentic AI** *(optional)* | Autonomy limits, access scoping, audit trail, kill switch (a way to stop an agent at once), and evaluation of AI agents. Switched on for organisations using or planning autonomous agents |

Beyond the six themes that published frameworks share (Section 4), the assessment adds **Process & Operations** and **AI Portfolio & Value**. It does so because research on failed initiatives points to how AI is run and how value is tracked as well as to whether the foundations exist.

### 3.2 The five maturity levels

Each pillar is scored on a five-level scale. To keep scoring consistent between the people taking part, every question has a written description of each level.

| Level | Name | Meaning |
|---|---|---|
| 1 | **Ad hoc** | Foundational elements missing; activity is reactive and uncoordinated |
| 2 | **Emerging** | Early practices exist but are informal and inconsistently applied |
| 3 | **Developing** | Core practices are documented and used, but consistency varies across teams |
| 4 | **Advanced** | Practices are consistently applied, measured and reinforcing |
| 5 | **Optimised** | Practices are mature, embedded and actively optimised over time |

Other models label a similar progression differently. PwC's AI Capability Maturity Framework runs through aware, active, operational, systemic and transformational, and MIT CISR uses a four-stage model, so the same stages recur in frameworks developed independently of one another.

### 3.3 How scoring handles the binding constraint

A single overall score can obscure a capability that is stopping progress. The assessment therefore combines an average with explicit gates and a separate pillar profile:

- The overall score is a **weighted geometric mean**, an average that allows less compensation between strong and weak pillars than an arithmetic mean of the same positive scores and weights. Strong scores can still offset weak ones; the gates provide the separate limits.
- **Data Foundation** and **Governance, Risk & Responsible AI** act as gates: a very low score in either caps the overall level at Emerging, however well the other pillars score.
- Questions that do not apply, for example build questions for an organisation that only uses AI tools, are marked not applicable and left out, not scored as zero.
- An optional **evidence mode** asks users to provide supporting evidence for high scores. An unconfirmed high score is counted at a lower level in a second, evidence-adjusted result.

These are the assessment's stated scoring rules. Before relying on an implementation, check its weights, gate thresholds, handling of missing answers and evidence adjustments against worked examples. Neither the ordinal scores nor the failure-mode ratings are validated probabilities of project success or failure.

### 3.4 Reading the results

The results are meant to lead to action rather than to a score alone, and the output has three parts:
- a maturity level for each pillar and overall;
- a **risk rating** for each of the twelve failure modes, ranked so the most pressing come first;
- **priority actions** tied to the lowest-scoring areas, each with the practice that successful organisations use and the Analytics8 offering that helps.

Beyond the assessment itself, Appendix B, the *Blueprint*, sets out the actions to consider when adopting AI.

---

## 4. Other organisational readiness frameworks

The Analytics8 assessment is one of several organisational frameworks, and it helps to see how it compares. The others, from Gartner, PwC's AI Capability Maturity Framework and MIT CISR's staged model to the academic literature on maturity models, converge on six themes, all of which the eight pillars cover.

The first is **strategy alignment**, a clear, endorsed connection between AI initiatives and organisational objectives, which the *AI Strategy* chapter covers. **Data readiness** takes in quality, availability, accessibility and governance, and remains a top challenge even in organisations with otherwise high AI maturity. **Technology infrastructure** means compute capacity, integration with existing systems, and tooling for building, deploying and monitoring AI.

**Governance and risk maturity** concerns whether governance structures, risk processes and responsible AI policies exist and are followed, the subject of the *AI Governance* chapter and *AI Compliance*. Gartner includes "responsible AI policies, including explainability requirements and human validation processes" among its core readiness dimensions. The last two themes concern people. **Talent and skills** run from foundational AI literacy, covered in the *AI Literacy* chapter, to advanced technical capability. **Culture and leadership buy-in** means active sponsorship and a culture that supports the experimentation, and the occasional failure, that AI adoption requires.

---

## 5. National-level AI readiness - useful context

Readiness is not only a property of the organisation. Every organisation's readiness sits inside a national one, which shapes its talent pipeline, regulatory posture and digital infrastructure. The leading benchmark is **the Oxford Insights Government AI Readiness Index**, in its eighth edition as of 2025, which assesses 195 governments. Its 2025 methodology reframed the core question from "how ready is a government to implement AI in public services" to "to what extent can a government harness AI to benefit the public". This reflects AI's societal impact and government's roles as promoter, regulator, and mitigant of AI risk.

The index examines **69 indicators across 14 dimensions within six core pillars**: Policy Capacity, Governance, AI Infrastructure, Public Sector Adoption, Development and Diffusion, and Resilience. One 2025 finding echoes the organisational evidence in Section 2.2: governance capacity, data foundations and skills, not raw technical capability, are the main dividing lines between higher- and lower-scoring countries.

---

## 6. Running a readiness assessment in practice

In outline, an assessment runs in seven stages. *Using the readiness assessment in practice*, the chapter that follows, expands them into a full method.

| Stage | What it involves | Typical output |
|---|---|---|
| **1. Frame** | Agree the scope, the target outcomes and the level of risk the organisation will accept with a senior sponsor, before anyone scores. Make explicit what readiness is "for": building AI, only using AI tools, or both, and whether agentic AI is in play | Recorded context and target levels |
| **2. Collect** | Each participant scores the pillars independently, for where the organisation is today and not for the plan, using objective evidence where possible and not confidence alone | Individual scores with evidence |
| **3. Consolidate** | Bring the scores together to show where people agree and where they differ | A combined view of the scores |
| **4. Refine** | Discuss any question where scores differ by two points or more, agree the evidence, and agree scores across business, technology and risk perspectives | An agreed, dated assessment |
| **5. Interpret** | Read the pillar profile, the binding constraint (usually one or two pillars, commonly Data Foundation or Governance, that limit the rest, so that fixing the worst matters more than lifting the average) and the risk view of which failure modes the gaps expose | Findings against the targets |
| **6. Plan** | Turn the gaps into actions, each with an owner and a date, and feed them into the strategy's sequencing (see the *AI Strategy* chapter, Section 2.1) so that the assessment reshapes the strategy and does not end as a report | A prioritised action plan |
| **7. Track and repeat** | Update the actions and repeat the assessment after six to twelve months. Readiness is not a one-time gate: data, tooling and governance capability change, and a strategy built on an out-of-date assessment risks the scaling failures described in Section 2.2 | A comparison with the last run |

A light assessment by one respondent takes three to five days, a standard one with a named owner for each pillar takes two to three weeks, and a deep one with workshops takes four to six weeks.

These stages make a run sound simpler than it often is. In a large or multinational organisation, one score for the whole organisation can hide more than it shows: some pillars, such as strategy, governance and the data platform, are set centrally, while others, such as skills, culture and the quality of data, differ between business units and countries. Scoping is where this is handled. The first step can set the run at the level of a business unit, a function or a use case, and a second, enterprise-level run can cover the central pillars. Scores from different units are best reported as a range, not averaged. *Using the readiness assessment in practice* describes how.

An assessment can also be a sensitive subject. People may feel that a low score reflects on them or their team, and may play down gaps, or inflate scores, if they expect the result to be used to judge them. Agree with the sponsor at the start who will see the results and what they will be used for. Present scores as a view of the organisation's capability, not of individuals, and take care over how findings are worded and shared.

---

## 7. Practical checklist


1. **Assess before committing** - run a readiness assessment before finalising an AI strategy's roadmap and sequencing, rather than after pilots have already stalled.
2. **Cover all the pillars** - not just the technical ones. Strategy, data, technology, people, governance, process and portfolio all determine whether AI reaches production.
3. **Use objective evidence where possible** - metrics of data quality and actual governance documentation, not just leadership confidence.
4. **Identify your binding constraint** - target the pillar that is actually blocking progress rather than spreading effort evenly.
5. **Read both views** - maturity shows where capability is weak, and the risk view shows what is likely to go wrong as a result.
6. **Link governance readiness to the *AI Governance* chapter and *AI Compliance*** - "do we have a working AI risk management process" is a readiness question as well as a compliance one.
7. **Treat national context as an input, not a target** - a national index score describes your operating environment; your own assessment should drive your roadmap.
8. **Re-assess on a defined cadence** - annually at minimum, or whenever the organisation makes a major new commitment in its AI strategy.

---

## 8. References

Gartner. (n.d.). *AI maturity model and AI roadmap toolkit*. https://www.gartner.com/en/chief-information-officer/research/ai-maturity-model-toolkit

Gartner. (2025, June 30). *Survey: High-AI-maturity organisations keep AI projects operational longer*. https://www.gartner.com/en/newsroom/press-releases/2025-06-30-gartner-survey-finds-forty-five-percent-of-organizations-with-high-artificial-intelligence-maturity-keep-artificial-intelligence-projects-operational-for-at-least-three-years

Global AI Ethics and Governance Observatory. (n.d.). *Evaluating national AI readiness with the Government AI Readiness Index*. UNESCO. https://www.unesco.org/ethics-ai/en/articles/evaluating-national-ai-readiness-government-ai-readiness-index

Oxford Insights. (2025). *Government AI readiness index 2025*. https://oxfordinsights.com/ai-readiness/government-ai-readiness-index-2025/
