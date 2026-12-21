---
title: "AI Strategy"
section: briefing
order: 1
node: strategy
summary: "Defining the AI vision: what an organisational AI strategy contains, the value/feasibility prioritisation matrix, and the pilot-to-scale problem."
status: in-review
owner: Paul Clough
updated: 2026-11-18
---

# AI Strategy
### Defining the vision - aligning AI investment with organisational objectives

---

**Where to start.** If you have no AI strategy yet, a first one can be a single page, made up of the vision statement and three use cases from section 3.1. If AI is already in use, start with the inventory in step 1 and then the later steps of the six-step table in section 3.4. That section is written for whoever leads the work.

## 1. Purpose and scope

An organisation has to decide what AI is for, whether it is about to invest or already has systems running. This chapter concerns **AI strategy**, the "define vision" input to the framework, which sits alongside AI readiness (assess gaps) and AI literacy (build skills). It picks up the first two practices in *Why AI adoption succeeds and fails*: starting from the business problem, and having senior leaders own the work. A strategy is where an organisation commits to both. The chapter explains what a strategy contains, how it differs from a national strategy, and how to build one, step by step.

---

## 2. What is an AI strategy? Core concepts

An **AI strategy** is a documented, leadership-endorsed statement of how an organisation intends to use AI to achieve its objectives. A good AI strategy answers five questions, and a list of use cases answers only one of them:
1. **Why**: which objectives is AI meant to advance (cost reduction, new capability, competitive differentiation, service quality)?
2. **What**: which use cases or domains are prioritised, and which are out of scope for now?
3. **How**: the build, buy or partner decisions, the data and technology foundations, and the talent and skills needed (see the *AI Literacy* chapter).
4. **When**: a realistic sequence from pilot to scale, rather than everything at once.
5. **Within what guardrails**: how the strategy connects from the outset to AI governance, risk management and compliance (see the *AI Governance* chapter and *AI Compliance*).

### 2.1 Strategy vs. readiness vs. literacy - how the three inputs relate

Strategy sets where the organisation is going and why, readiness measures how far it is from getting there, and literacy builds the skills to execute. In practice the three work as a loop rather than a sequence, because each one changes the others: readiness gaps often reshape the strategy, and literacy gaps found during execution can force the roadmap to be re-sequenced.

### 2.2 National AI strategy vs. organisational AI strategy - avoiding a common confusion

The term "AI strategy" is used at two very different levels, which are worth separating.

**National AI strategies** are government policy documents that set direction for a country's AI sector, covering investment in compute and skills, regulatory posture and economic positioning. In the UK, the National AI Strategy (2021) was followed by the AI Opportunities Action Plan (January 2025), with 50 recommendations on compute, talent and data. At bloc level, the EU has its Coordinated Plan on AI, its AI Continent Action Plan and its Technological Sovereignty Package (2026), which covers chips, cloud and AI infrastructure.

**Organisational AI strategies**, the subject of this chapter, are an individual company, public body or institution's own plan for using AI. National strategies matter to them mainly as *context*, because they shape the compute, funding, skills pipeline and regulatory environment that an organisation can draw on (see the *AI Regulation: EU & UK Focus* chapter).

---

## 3. Building an organisational AI strategy

### 3.1 Common structural components

Most organisational AI strategies converge on a similar structure of six components:
- **A vision statement** that connects AI to the organisation's existing mission or business strategy, rather than standing as a freestanding document.
- **A use-case portfolio**, prioritised on two axes, business value or impact against feasibility or effort, so that "quick win" pilots are separated from longer-term, higher-effort transformational bets.
- **Data and technology foundations**: a realistic assessment of the data, infrastructure and tooling that exist against what must be built, which overlaps heavily with the *AI Readiness* chapter.
- **Talent and operating model** (how the organisation runs AI day to day, including who does the work and who decides): whether AI capability is centralised in a dedicated AI or data science function, embedded in business units or a hybrid of the two, and what new roles or reskilling are required (see *Scaling AI: operating model, portfolio and cost*).
- **Governance integration from the start**: explicit links to the AI governance structure (see the *AI Governance* chapter), so that governance is not added after pilots have scaled.
- **Value measurement**: how success will be measured (cost savings, revenue, quality, risk reduction), agreed before projects launch.

Use cases also differ in how much they change. Some help individuals to do existing tasks faster, such as drafting or summarising. Some redesign a process or workflow around AI. A few change how a service is delivered or how the organisation creates value. Each step up can bring larger benefits, but it needs more leadership attention, change management, risk control and time before results show. Most organisations start with individual productivity. McKinsey's high performers, however, redesign workflows at nearly three times the rate of others (see *Why AI adoption succeeds and fails*), so a strategy that never moves beyond individual tools may leave much of the value unrealised.

### 3.1a A concrete prioritisation tool: the value/feasibility matrix

The use-case portfolio raises the question that every strategy has to answer early: which use cases come first? The portfolio works best as an explicit 2×2 exercise, in which each candidate use case is scored on **strategic value** (impact on stated goals, measurable benefit) and **feasibility** (data readiness, skills availability, technical complexity, cost, regulatory risk), typically 1-5 each. The two scores place it in one of four quadrants, each with its own course of action:
- **Quick Wins** (high feasibility, meaningful value): start immediately, because they are the cheapest way to build confidence and evidence.
- **Strategic Bets** (high value, lower feasibility): worth pursuing, but plan the enabling work that the feasibility score flags (data preparation, skills, infrastructure) before starting the pilot.
- **Defer** (lower value and feasibility): revisit once circumstances change, rather than abandoning outright.
- **Avoid** (low value regardless of feasibility): the purpose of this quadrant is to give permission to say no, since not every feasible use case is worth doing.

Though simple, the tool answers "what should we build first?" at portfolio level, and it gives a defensible reason to decline use cases that are interesting but not strategically valuable. It prompts judgement rather than replacing it.

### 3.1b Scoring use cases in practice

Describe each screened idea on one page, using the same form as the front door: the business priority it supports, the expected value, who is affected and any ethical concerns, the data and other dependencies, the likely cost and complexity, the risk level and the owner. Then score each idea for value and feasibility, with each person scoring alone before the group discusses the differences. The criteria depend on how the AI reaches the organisation:

| Form | Value is mainly | Feasibility depends on |
|---|---|---|
| **Adopt** an assistant | Time or capacity freed for many people, and the quality of their work | Rollout and adoption effort, licence cost, training and change |
| **Enable** a feature in software already owned | An improved step in an existing process | Whether the feature exists today, supplier terms, where the data goes, and extra cost |
| **Build** a solution | A changed process or product, such as lower cost per case, faster service or higher accuracy | Data readiness, skills, build and run cost, and ownership |

Value takes several forms: cost saved, capacity freed, revenue, better quality or lower risk, and a better customer or staff experience. Express each as a measurable change against a baseline, such as minutes per case, error rate or cost per outcome, and give a range and not a single figure. Finally, check the shortlist as a portfolio: a mix of quick wins and strategic bets, spread across functions and across Adopt, Enable and Build.

### 3.2 The pilot-to-scale problem

Choosing the right use cases is only half the problem; the other half is getting them beyond the pilot stage. Industry surveys repeatedly find that most AI initiatives fail to scale beyond initial pilots, and Gartner's AI maturity research is explicit on this point. The surveys commonly attribute the failure to poor data readiness, lack of governance and unclear ownership rather than to the technology, and *Why AI adoption succeeds and fails* sets out the wider evidence. That makes scaling a strategic problem. A strategy that does not plan the governance, infrastructure and operating-model changes that scaling requires tends to accumulate stalled pilots instead of delivered value. By contrast, organisations with higher AI maturity are more likely to keep AI projects operational for multiple years.

### 3.3 Build, buy, or partner

Once a use case is chosen, the next question is how to source it. For each priority use case, an AI strategy must settle whether to build a custom model or system, buy or license an existing AI product, or partner with a vendor or foundation-model provider (a company that supplies large general-purpose models). The answer can differ from one use case to the next, and four considerations bear on the choice:
- **Differentiation**: build where AI capability is core to competitive advantage, and buy or partner where it is a commodity.
- **Data sensitivity and sovereignty**: some use cases may require keeping data and models in-house or within specific jurisdictions.
- **Speed to value**: buying or partnering is typically faster than building, which matters for early pilots.
- **Governance and compliance implications**: third-party AI still needs the AI inventory, risk classification and vendor due diligence covered in the *AI Compliance* chapter (Section 7.5), because "buy" does not mean "no governance needed".

### 3.4 The steps in practice

Building a strategy is a piece of work in its own right, and the table gives the usual order of that work for the person leading the work, whether in the organisation or an adviser. The steps overlap and repeat, and each can start as a rough first version. The three guides that follow take up the detail: step 3 in *Finding and shortlisting AI use cases*, the finished document in *Writing the AI strategy document*, and the review of a strategy that already exists in *Assessing an AI strategy*.

| Step | What is done | Outcomes | Suggested way to gather |
|---|---|---|---|
| **1. Prepare and baseline** | Read the business strategy and current initiatives. Confirm the sponsor and accountable executive. Identify contributors. Start the readiness assessment and an inventory of AI in use, including AI inside supplier products. | Strategy inputs pack; named sponsor and contributors; readiness baseline started | Request documents; short sponsor interview; send the readiness assessment to a few leaders |
| **2. Set direction and scope** | Agree on the AI definition and scope. Establish goals and value drivers. Draft the vision, guiding principles (including ethical ones) and a risk appetite (how much risk the organisation will accept). Say what is out of scope for now. | AI vision; goals with measures; guiding principles; risk appetite statement; scope | Interviews with four to six leaders; bring a draft for them to react to |
| **3. Find use cases and take stock** | Collect candidate use cases and label each as Adopt (an assistant), Enable (a feature in software already owned) or Build (a custom solution); see *Finding and shortlisting AI use cases*. Review the readiness result and the inventory. Note the main risks. | Candidate use cases by scenario; current-state readiness picture; risks per use case | Short intake form; function-head interviews; contracts and renewals from IT and procurement to find embedded AI |
| **4. Detail and prioritise** | Profile each shortlisted use case (value, cost, dependencies, complexity, data, risk tier, owner). Score on the value/feasibility matrix. Apply the build, buy or partner rule. Record what is out, and why. | One-page profile per use case; tiered portfolio; build, buy or partner decisions; a "not now" list | Scoring session with the use-case owners, scoring alone first; quick calls with data, risk and legal |
| **5. Build the roadmap** | Sequence into horizons (time phases of the roadmap) with an owner for each phase. Plan the route from pilot to scale. Choose an operating model and plan skills and change. Set measures with baselines, funding and review gates (checkpoints where a named group decides, on evidence, whether work goes on). Link to governance. | Roadmap with horizon, owners and gates; strategy on a page; measures agreed before launch | Working session with the sponsor and finance; draft, then iterate with HR, IT, legal and risk |
| **6. Agree and hand over** | Present to the executive team or board. Hand over to the AI lead. Make sure the steering group, policy and register are started. Set gate reviews and the annual review. | Approved strategy and roadmap; governance started; first projects under way; review calendar | Executive presentation with a short written report; handover session |

The "suggested way to gather" column is a starting point rather than a rule. Interviews tend to give candid views on goals and risk, while working sessions build shared ownership of priorities, so the right mix depends on what each step needs. Appendix A summarises the six steps.

### 3.5 Defining success and measures

The strategy is the place to decide how benefits will be known, because a measure that is added after launch has no baseline to compare with. For each shortlisted use case:

- **Name a benefit owner**, a business leader who answers for the result and not only for the delivery.
- **Take a baseline before the change**, such as minutes per case, error rate or cost per outcome.
- **Set targets as ranges** for outcomes such as time saved and what it is used for, net benefit (value less the cost of running and governing the system) and cost per outcome.

Time savings need particular care because they are often self-reported, and self-reported figures tend to run high. A baseline, a control group (people without the tool, for comparison) or timed tasks give a firmer result. In the UK government's Microsoft 365 Copilot trials, which ran from September to December 2024, staff reported saving 26 minutes a day on average across 20,000 licences (Government Digital Service, 2025), and HM Revenue & Customs adjusted its own figure down by about 20% to allow for survey bias (HM Revenue & Customs, 2026). The *Measuring the success of an AI system* chapter sets out a fuller model.

### 3.6 Common challenges and practical steps

| Challenge | Practical step |
|---|---|
| Ideas come from the loudest voices or the favoured tool | Use several channels, ask people to write ideas down before discussing them, and require a problem statement and a link to a goal |
| The long list becomes a commitment | Say at the start that submitting an idea is not approval, make a willing business owner a screening gate, and tell each contributor what happened to their idea |
| The strategy is generic | Test each statement. If it could appear unchanged in another organisation's strategy, make it specific or remove it |
| Pilots have no path to production | Plan the governance, infrastructure and ownership changes before the pilot starts (Section 3.2) |
| Benefits are never measured | Agree measures, baselines and a benefit owner before launch (Section 3.5) |

---

## 4. Practical checklist

Each item prompts judgement and improves the chances of successful adoption but does not guarantee it.

1. **Link to existing strategy** - write the AI strategy as an extension of, not a replacement for, the organisation's existing mission/business strategy.
2. **Build a prioritised use-case portfolio** - score candidate use cases on both value and feasibility using the matrix in Section 3.1a, and be explicit about what is deliberately excluded for now.
3. **Assess readiness before committing to a roadmap** - use the frameworks in the *AI Readiness* chapter to base the strategy's sequencing on a realistic capability assessment, not aspiration.
4. **Plan the pilot-to-scale transition explicitly** - name the governance, infrastructure, and operating-model changes needed to take a successful pilot to full deployment, before the pilot launches.
5. **Make build/buy/partner decisions per use case**, not as a single blanket policy - and route every option, including "buy", through AI governance and vendor due diligence.
6. **Integrate governance and compliance from the outset** - reference the *AI Governance* chapter and *AI Compliance* directly in the strategy document, rather than treating them as a later add-on.
7. **Define success metrics before launch** - name a benefit owner, take a baseline and agree how value will be measured per use case, so the organisation can tell scaled successes from stalled pilots.
8. **Revisit regularly** - an AI strategy needs to be kept up to date; review it at least annually given how fast both the technology and the regulatory environment are moving (see the *AI Regulation: EU & UK Focus* chapter).

---

## 5. References

European Commission. (n.d.). *Regulatory framework for AI*. Shaping Europe's Digital Future. https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai

Gartner. (n.d.). *AI maturity model and AI roadmap toolkit*. https://www.gartner.com/en/chief-information-officer/research/ai-maturity-model-toolkit

Government Digital Service. (2025). *Microsoft 365 Copilot experiment: Cross-government findings report*. GOV.UK. https://www.gov.uk/government/publications/microsoft-365-copilot-experiment-cross-government-findings-report

HM Revenue & Customs. (2026). *Evaluation report: Phase 3 trial of Microsoft Copilot*. GOV.UK. https://www.gov.uk/government/publications/evaluation-report-phase-3-trial-of-microsoft-copilot/evaluating-the-impact-of-microsoft-copilot-in-hmrc

OECD.AI. (n.d.). *UK national AI strategy policy tracker entry*. https://oecd.ai/en/dashboards/policy-initiatives/national-ai-strategy-5813

Office for Artificial Intelligence. (2021). *National AI strategy*. GOV.UK. https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/1020402/National_AI_Strategy_-_PDF_version.pdf
