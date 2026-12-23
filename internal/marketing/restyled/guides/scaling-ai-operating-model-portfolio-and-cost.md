---
title: "Scaling AI: operating model, portfolio and cost"
section: guide
order: 19
summary: "What changes when AI moves from pilots to a managed capability: operating model patterns, product ownership, portfolio management, cost governance and the business case."
status: in-review
owner: Paul Clough
updated: 2026-11-18
---

# Scaling AI: operating model, portfolio and cost
### What changes when AI moves from pilots to a managed capability

---

**Where to start.** If you are new to AI, read the pilot-and-run comparison in "Why scaling is a different problem" and the light starting version of the operating model in the next section, then return when you have a live pilot. If you already run AI systems, go to the section that matches your problem: patterns, ownership, portfolio, cost or the business case.

A pilot proves that something can work; scaling makes it work reliably, at an acceptable cost, for many people and under named owners. This guide covers the structures that scaling needs. These are an operating model, clear ownership, a managed portfolio, cost governance and a business case that survives scrutiny. It is for the executives and managers who fund and run AI, and for the hub or portfolio team that supports them.

## Why scaling is a different problem

Pilot work and run work differ in what they require. A pilot needs speed, a small team and tolerance for rough edges, whereas run work needs ownership, support, monitoring, a budget line and a way to retire what is no longer worth keeping. The first is common; the second often has to be added.

The evidence in *Why AI adoption succeeds and fails* points the same way. Two of its failure modes, cost that escalates at scale (FM5) and the lack of a route to production (FM7), both arise when pilots are funded as experiments and then expected to behave like services. The same chapter reports that 80% of respondents in McKinsey's 2026 survey said AI had improved their own productivity, yet only 37% reported any positive contribution to earnings before interest and tax (EBIT). The surveys cannot say why, but the gap suggests that individual use spreads faster than the structures that turn it into enterprise value.

Set side by side, the two kinds of work differ on almost every point.

| | Pilot work | Run work |
|---|---|---|
| Aim | Learn whether it works | Deliver a stable outcome |
| Team | Small, often borrowed | Named owner, support and platform |
| Funding | Experiment budget | Run budget with a forecast |
| Success | The learning and acceptance criteria set at the start are met | A measured benefit against a baseline |
| Ending | Stops when interest fades | Retired deliberately, with a record |

Delivering an AI system continues after go-live and involves more than one team. An AI system works as two connected loops. In the build loop the team plans, designs, trains, tests and evaluates. At release the work crosses into the run loop, where the system is operated, monitored and retrained. Feedback also goes back into the build loop, because incidents, drift (the model becoming less accurate as data changes) and new needs shape the next round of building. A pilot funded as an experiment treats only the build loop as real, which is how the lack of a route to production (FM7) arises.

![Build and run as one loop. Release is the crossing point where the build loop hands over to the run loop, and incidents, drift and new needs feed back into the next build.](/images/delivery-build-run-loop.svg)

## What an operating model is, and how it is built

An **operating model** is how an organisation runs AI day to day: who does the work and who decides, how work moves from an idea to a live service, what supports it, and how it is measured and reviewed. This guide does not describe a separate model. Each area extends something that the organisation already does, and together the extensions form the AI operating model. The documents in *Templates: draft AI management documents* record it, but a policy on a shelf runs nothing. The operating model is what makes the policies and registers operate.

The figure below shows one illustrative way that the parts of an operating model connect. Work moves through seven stages, from setting direction to reviewing what has been delivered, and the decisions made at review feed back into the strategy. The five areas in the right-hand box apply at every stage and are not separate steps. Stages 1 and 2 are covered in *AI Strategy*, stage 3 in *AI Readiness* and the Responsible AI chapters, stages 4 and 6 in *AI Project Lifecycle*, stage 5 in *AI Literacy* and *AI Adoption and Change Management*, and stage 7 in this chapter. The order is typical and not fixed. A small, low-risk use can pass through the middle stages in a few weeks, while a high-risk use needs more evidence at each gate.

![An illustrative AI operating model: seven stages from strategy and direction to review and improve, with a feedback loop to the start, and five areas that apply at every stage.](/images/delivery-operating-model.svg)

The figure shows the flow of work, which stays much the same as an organisation matures. What changes is how formally each stage is carried out. The readiness assessment describes the current operating model, the strategy sets the target, including the choice of structure described below, and the essential route in *Putting the framework into action* is the way between them. The target is reviewed as the organisation learns, so the operating model is never finished.

It is built over time and not designed in full at the start. Before the first pilots it is light: an AI working group, a front door for ideas and a fast path for early pilots. After the first systems have shown results, and the organisation decides at checkpoint 2 to scale, it is formalised from what those projects showed, with risk tiers, decision rights, a portfolio review and a structure for AI work. Once several systems are live it is reviewed each year against outcomes, and parts that are not used are retired. From the outset, four steps help:

- **Form an AI working group** with members from across the organisation, to give strategic direction and guide adoption activities (see the *AI Governance* chapter).
- **Document existing processes by asking the people who run them**, such as delivery, risk, security, procurement, data protection and change, and map them to the stages of the AI project lifecycle to show what is needed and when. People describe how a process is meant to work, so check each map by taking a real project through it. Adapt the process, then repeat with the next project.
- **Add a fast path for early pilots** and a front door for ideas, so that pilots do not wait for the full set of approvals. Fast does not mean ignoring risk: it is an agreed path that uses sandboxed environments and non-production data. What is proven then moves into the normal delivery process.
- **Create an AI policy** that says how the organisation expects AI to be used and which tools staff can and cannot use.

## Operating model patterns

The patterns below are the structural part of the operating model, which sets how AI teams are organised and how they connect to the business. The *AI Adoption and Change Management* chapter (Section 3.2) names the three common structures and covers the change side of choosing one. The table below compares them with two further patterns, product-aligned and platform.

| Pattern | When it fits | Main strengths | Main risks |
|---|---|---|---|
| Centralised centre of excellence | Early stage; scarce skills; a need for consistency | Shared standards, deep expertise, reuse | Distance from real workflows; a queue for the centre's time |
| Federated or hub-and-spoke | Several business units; some shared platform | Standards from the hub, ownership in the units | Hub and spokes drift apart; coordination effort |
| Embedded in business units | Units with distinct needs and their own technical staff | Close to workflows, fast adoption | Duplicated effort, uneven controls, shadow tools |
| Product-aligned | A few AI-enabled products or services with stable teams | End-to-end ownership of outcome and run cost | Needs mature product management; fragmented skills |
| Platform model | Many teams building on common tooling | Shared infrastructure, guardrails and cost visibility | A platform nobody asked for; slow if the platform team becomes a gate |

The patterns are not exclusive, and they often combine. A hub-and-spoke model often runs a platform team inside the hub, and product-aligned teams often sit in the spokes. Organisations usually move between patterns as they mature, typically from a central team that proves the value, to a federated model that spreads ownership, and sometimes to product alignment once use cases are stable. The choice should be deliberate and documented, and revisited when the portfolio changes shape. *Writing the AI strategy document* shows where the choice belongs in a strategy.

**Delivery teams and hand-offs.** Whichever pattern is chosen, one AI system is still delivered by several groups, each working to its own lifecycle and rhythm. Figure {{FIG:delivery-lifecycle-full}} (page {{FIGPAGE:delivery-lifecycle-full}}) shows those groups alongside the five-stage delivery lifecycle in the *AI Project Lifecycle* chapter. The shaded lanes are the AI-specific lifecycles, data science and model operations. The white lanes, such as software development and service operations, keep the process the organisation already runs. The dashed rows are enterprise checks that extend functions that already exist. The numbered hand-offs are where ownership is most often unclear, so each needs a named owner on both sides (see Section 3.7 of that chapter). These are the main functions needed to deliver an AI application or product, and how each is staffed varies with the organisation. The operating model decides who staffs each lane: specialist teams in a centre of excellence, hub-and-spoke or platform model, or one squad in an embedded or product-aligned model. In a small organisation one person may hold several of the groups. Section 2.5 of the *AI Project Lifecycle* chapter shows which of these lifecycles are active at each stage of production, from an exploratory pilot to a production service, and what to align between them.

![One AI system, many groups. The five stages and four gates run left to right, with who decides at each gate. Shaded lanes are the AI-specific lifecycles, white lanes are existing lifecycles and roles, and dashed rows are enterprise checks that extend existing functions. Numbered hand-offs mark where work passes between groups.](/images/delivery-lifecycle-full.svg)

A dedicated squad is one way to staff the early stages. It is a team formed for each AI project, led by a delivery lead, in which data science, engineering and the system owner work closely together. This suits AI work, which needs different skills and a different rhythm from conventional projects. A squad works well only if the right functions are represented in it, and these are not only technical. Depending on the project, it may need people from user research, change management, risk and assurance, security, architecture, legal or the business area that will use the system. These are examples, not a complete list.

The aim is to involve the main stakeholders from the start, so that their needs and constraints shape the design instead of being found at a gate. Involving them early does not replace their independent checks. The gates and enterprise checks still apply, scaled to the risk tier, and testing and model review stay independent of whoever built the model.

The hand-off from pilot to product is often the most difficult step, when the software team builds the final version from a working pilot. It helps to include a software engineer and someone from service operations in the squad from the design stage, to agree the model interface early, and to name an owner on both sides of each hand-off. This is one approach among several, and none is best in every case. A centre of excellence, a hub-and-spoke model or product-aligned teams may suit an organisation better. In a small organisation the same people may carry on and run the system (see *Governance on a page* and *AI Adoption for Smaller Organisations*).

## AI product ownership

Scaling often fails without anyone noticing when nobody owns a live AI use case after the project team moves on. Five roles make ownership explicit. Their names vary between organisations and no standard defines them, so what matters is that each accountability has a named person.

| Role | Accountable for | Typical evidence |
|---|---|---|
| Business owner | The outcome and the benefit; the decision to continue or stop | Benefit report against baseline |
| AI product owner | The use case across its lifecycle: backlog, users, adoption, quality, roadmap | Product backlog, user feedback, adoption data |
| Model or system owner | The technical behaviour: evaluation, monitoring, change control, prompts and data | Evaluation results, monitoring, change log |
| Platform team | Shared tooling, access, guardrails, usage data and unit cost (the cost of one request or one outcome) | Platform standards, usage and cost reports |
| Risk reviewer | Independent challenge of risk, compliance and controls at the gates | Review record, conditions set |

In a small organisation one person may hold several roles. The business owner and the risk reviewer should still be different people, since the owner has an interest in the case going ahead. Each live use case should also have a named owner for run cost, usually the business owner, because a cost that belongs to nobody tends to grow.

## Managing the AI portfolio

A portfolio is the set of AI use cases an organisation is running or considering, managed as a whole. The use case register described in *Finding and shortlisting AI use cases* is its starting point.

**Stages.** Each use case is in one of five stages: idea, pilot, scaling, live or retired. Each stage has an entry test and an owner; for example, a use case should not move to scaling without a baseline, a benefit owner and a cost forecast (see below).

**A quarterly portfolio review.** A steering group looks at the whole register each quarter. For each use case it asks for the stage, spend against forecast, adoption, measured benefit, open risks and any change in the underlying model, data or vendor terms. The output is a decision for each: continue, change or stop.

**Criteria to continue, change or stop.** Agree these before the review, so the discussion is about evidence rather than attachment.

| Decision | Typical criteria |
|---|---|
| Continue | Benefit tracks the hypothesis; adoption is rising or stable; cost per outcome is within forecast; controls are working |
| Change | Value is real but cost, accuracy or adoption is off; a smaller model, narrower scope or better workflow fit may help |
| Stop | No benefit owner; benefit not shown after an agreed period; cost per outcome exceeds value; risk cannot be controlled; the need has gone |

**Retiring a use case.** Retirement is part of the lifecycle, not a failure. Switch off access, remove or archive prompts, data connections and credentials, tell users and the vendor, and record the reason, the evidence and the lessons. This record supports the principle of sharing what was learned, and it stops the same idea returning unexamined.

**Balancing quick wins and bets.** The value and feasibility matrix in the *AI Strategy* chapter (Section 3.1a) separates quick wins from strategic bets. A portfolio of only quick wins tends to deliver small, scattered gains; one of only bets tends to deliver nothing for a long time. Many organisations set an explicit mix and review it at the quarterly meeting.

**Debt that pilots leave behind.** Pilots create technical and organisational debt that appears only at scale:

- shadow tools: unapproved subscriptions and accounts that grew from a pilot;
- unowned prompts and configurations that now inform real decisions;
- unmonitored models whose behaviour has drifted or whose vendor changed them;
- credentials, connectors and data extracts with no expiry;
- informal promises to users that nobody supports.

The first portfolio review should list this debt and assign an owner to each item.

## AI cost governance

AI cost governance, often called FinOps for AI, applies financial management practice to AI spend. The FinOps Foundation (2026) describes it as planning, estimating, allocating, optimising and reporting on the cost of AI services, many of which are priced by usage.

**Main sources of cost.** Cost is rarely found in one budget line, so it has to be gathered from several places. The table shows the main drivers and what to track.

| Cost driver | What it covers | What to track |
|---|---|---|
| Licences and seats | Per-user assistant and embedded feature fees | Licences bought against licences actively used |
| Inference (running the model to get an answer) and token usage (tokens are the units of text a model reads and writes) | Model calls, including system prompts, history and retrieved content | Tokens and cost by use case and by model |
| Agent and orchestration steps | Multi-step runs, tool calls, retries and loops | Steps per task, cost per task, runaway runs |
| Data and platform | Storage, retrieval, integration, hosting, compute | Platform cost by workload |
| Evaluation and monitoring | Test runs, human review time, logging | Cost of each release and of live monitoring |
| Support and change | Training, helpdesk, champions, process redesign | Hours and cost per business unit |

**Practices.** Knowing the drivers is only the start. The FinOps Foundation's guidance and common practice suggest six ways to keep them under control.

- **Label and attribute.** Allocate every cost to a use case and an owner, through tags, separate accounts or separate keys per team.
- **Set budgets and quotas.** Limit spend and usage per use case, with alerts, without blocking pilots.
- **Show before charging.** Report each team's cost to it (showback) before billing it (chargeback), so behaviour changes before money moves.
- **Choose the model by task.** Match the model to the task, so that simple tasks do not incur the cost of capability they do not need (see *Choosing an approach and a model*).
- **Use cost per outcome as the unit.** Cost per successful outcome, such as a case resolved or a draft accepted, gives more information than total spend or cost per token, since it ties cost to value.
- **Forecast before scale.** Estimate usage at full rollout before approving it, because a pilot with fifty users tells you little about the cost of five thousand.

Usage-based pricing also creates a security and operational risk, as runaway agent loops and abusive use can inflate spend (see *Securing AI systems: the language and the checks*). Prices and pricing models for AI services change often, so a forecast needs a review date.

## The business case and benefits realisation

A business case for scaling needs more than the business case for a pilot did, because it commits the organisation to running costs and to benefits that someone has to deliver. It needs six elements. The DeLone and McLean model in *Measuring the success of an AI system* counts net benefits as value minus cost and harm, which is a useful test for the benefit figure.

1. **A value hypothesis:** a plain statement of what changes, for whom, and why AI should cause it.
2. **A baseline:** the measured starting position, taken before the change.
3. **A range:** low, expected and high estimates, with assumptions, rather than a single number.
4. **A named benefit owner:** the person who will see the benefit in their budget or performance.
5. **The cost to scale:** all costs, including those in FM5: data work, integration, support, evaluation and change.
6. **A tracking cadence:** when benefits are measured, by whom, and what happens if they do not appear.

The case can follow the five-case structure that HM Treasury (2026) uses as the basis of its guidance on business cases: strategic, economic, commercial, financial and management. A short outline looks like this.

| Section | The question it answers | What to include |
|---|---|---|
| Strategic | Why do this, and why now? | Goal served, problem, value hypothesis, risk tier |
| Economic | Is it worth doing, compared with the options? | Options (including doing nothing), benefit range, baseline, risks |
| Commercial | Can it be bought or built on sound terms? | Build, buy or enable; vendor terms; exit |
| Financial | Can it be afforded? | Total cost of ownership (all costs over the life of the system), funding, forecast, budget owner |
| Management | Can it be delivered and tracked? | Owners, plan, evaluation, benefit tracking, decision gates |

The financial case should rest on total cost of ownership, not the pilot invoice. The table sets out what each cost area should include and what is often missed.

| Cost area | Include | Often missed |
|---|---|---|
| Build or buy | Licences, development, integration | Data preparation and clean-up |
| Run | Inference, hosting, support, monitoring | Model and vendor changes that force rework |
| Control | Evaluation, security testing, audit | Re-evaluation after each change |
| People | Training, change, champions | Time of the staff who review AI output |
| Exit | Data return, migration, retirement | Contract notice periods and lock-in |

**A caution on productivity gains.** A personal productivity gain is not an enterprise gain. Saving each person twenty minutes a day does not reduce cost unless the time is redeployed, the volume of work changes or the plan for headcount changes. The gap in the McKinsey figures quoted at the start of this guide is the same one, and may reflect measurement as much as results. A business case should therefore say where the freed time goes and who will confirm it. Three routes turn time saved into value: redeploying the freed time to higher-value work, absorbing more work without adding staff, and redesigning the process so that small savings add up to greater throughput. The last of these is the one most associated with lasting value (see *Why AI adoption succeeds and fails*).

## The governance cycle

Structures and business cases help only if decisions are actually made, so scaling needs a regular cycle of decisions.

- **A steering group** (executive sponsor, business, technology, risk and finance) meets quarterly to run the portfolio review and approve scaling decisions. It decides, rather than receives reports.
- **An AI programme management office (PMO) or portfolio office** keeps the register, collects the cost and benefit data, prepares the review pack and follows up actions. It is worth having when the portfolio outgrows what the hub lead can track, when several units run their own, or when cost reporting needs a single owner. Below that, the hub lead or an existing programme office can do the job.
- **Portfolio-level measures** track the four families from section 11 of *Writing the AI strategy document*: value, adoption, health and risk. Useful examples are the share of live use cases with a named owner and baseline, and total and unit cost against forecast. Others are the count of use cases stopped with a recorded reason, and the age of the oldest unreviewed use case.

Each review should end with decisions, owners and dates, and the record should say which evidence the decision rested on.

## References

FinOps Foundation. (2026, October 28). *FinOps for AI overview*. https://www.finops.org/wg/finops-for-ai-overview/

HM Treasury. (2026, June 30). *Guidance on developing business cases*. https://www.gov.uk/government/publications/business-case-guidance-for-projects-and-programmes
