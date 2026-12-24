---
title: "AI Adoption: a practical guide"
section: guide
order: 7
summary: "A practical guide to adopting AI responsibly: what adoption means, the framework, the evidence, what to do in each area, and a checklist."
status: in-review
owner: Paul Clough
updated: 2026-11-20
---

# AI Adoption: a practical guide
### What adoption means, what to do, and a checklist to act on

---

## 1. What AI adoption means

Adopting AI means more than buying a tool or running a pilot. In this guide, **AI adoption** is the process of embedding AI into everyday work so it delivers sustained value. This involves identifying opportunities, enabling people to use AI effectively, and adapting processes, roles and ways of working. Adoption is complete when AI becomes a normal part of work and the intended benefits are realised.

Adoption is often measured through usage, but **usage alone is not evidence of success**. The relationship between usage, adoption and value can be viewed as a **hierarchy**: Usage → Adoption → Value. **Usage** is whether people use AI. **Adoption** is whether it changes how work is done. **Value** is how those changes produce results that matter to the organisation, such as lower costs, higher revenue or a better service.

Evidence is needed at each step because progress at one level does not guarantee progress at the next. For example, a team using Copilot every day demonstrates usage. A team redesigning how it drafts reports demonstrates adoption. A team reducing reporting effort whilst improving decision quality demonstrates value.

Usage is also not a measure of maturity. **Maturity** reflects how well prepared an organisation is to use AI effectively, safely and at scale. Organisations may have high usage but low maturity if they lack strategy, governance, skills or value measurement. Equally, mature organisations may adopt AI gradually. Successful organisations develop both together.

AI adoption must also be **responsible**. As AI use expands, risks such as inaccurate outputs, bias and unfair outcomes, privacy and data exposure, intellectual property concerns, security risks, lack of transparency and accountability, and legal or regulatory non-compliance must be managed from the outset.

As discussed in Section 4, the main barriers to success are usually people, process, data and governance rather than technology. For this reason, the guide treats **AI adoption as an organisation-wide effort** rather than a technology project. It covers strategy, readiness, people, change, governance, security, legal considerations, and the delivery and operation of AI systems. A checklist at the end brings these elements together to support planning and review.

---

## 2. What AI adoption involves: the framework

Organisations that adopt AI successfully tend to put the same foundations in place: a clear direction, an understanding of their starting point, people with the skills and support to change how they work, controls that ensure AI is used responsibly, and a disciplined approach to delivering AI systems.

The framework contains four **enterprise capabilities**: AI strategy (setting direction), AI readiness (identifying gaps), AI literacy (building skills), and AI change management (embedding new ways of working). These are supported by **Responsible AI**, which combines ethics, compliance and governance to ensure AI is used safely, lawfully and under control.

Responsible AI applies across the organisation, individual AI projects and the people who build or use AI. It helps organisations create **Trustworthy AI systems** and realise value and impact whilst managing risk. The [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) describes it through characteristics, such as reliability, safety, security, accountability, explainability, privacy and fairness. 

The framework distinguishes between activities and results. Strategy, readiness, literacy, change management, responsible AI and project delivery are **activities**. Trustworthy AI, and value and impact are **outcomes**. The following principles underpin the framework:

- **Build on existing processes.** Where possible extend existing governance, risk, compliance and delivery practices rather than creating parallel AI structures.
- **More than a checklist.** The enterprise-level boxes are standing capabilities, rather than a checklist, that work in cycles as the organisation matures. 
- **Responsible AI runs through.** Rather than a separate box, Responsible AI runs through the whole design. 

![AI adoption and maturity diagram: AI strategy, AI readiness, AI literacy, and AI change management connect into Responsible AI (ethics, compliance, governance), which feeds into AI Project - deliver the system with AI checks built in - producing Trustworthy AI. Every box augments an existing organisational process; activities contribute to AI adoption but not in a required sequence](/images/framework-simple.png)

The framework also clarifies responsibility. **Accountability** operates at three levels, each within the one above:

| Level | Who | What it does |
|---|---|---|
| **Enterprise** | Leadership, governance, risk, legal and the data protection functions | Sets the ethics, compliance and governance framework |
| **Project** | Accountable owners, delivery teams and assurance functions | Applies the framework to individual systems |
| **Individual** | Anyone building or using AI | Exercises judgement and remains accountable for their actions and decisions |

All three levels operate within external laws and regulations. Whilst organisations provide policies, controls and oversight, responsibility ultimately depends on the decisions made by individuals when building, approving or using AI. The framework complements established standards such as ISO/IEC 42001 and the NIST AI Risk Management Framework (AI RMF) by focusing on the organisational capabilities needed to adopt AI effectively and responsibly. Section 13 shows how these elements typically develop over time in an AI adoption journey.

---

## 3. AI essentials

Almost every decision in this guide starts with a question about a specific technology: is it AI, and if so, what kind of AI is it? The answer affects which laws apply, what controls are required, how risks should be managed, and how closely suppliers should be assessed.

### What counts as AI

A concise definition of AI is "computer software that mimics aspects of human intelligence" ([New Scientist](https://www.newscientist.com/article/2206076-artificial-intelligence-ai/)). This includes the ability to learn from experience, adapt to new situations, process language, images and speech, solve problems and plan, deduce and reason, generate language and images, and make inferences. However, AI is not intelligent in the ways we are. 

Agreeing on a definition of AI can be difficult, leading to anything and everything being called AI. In this guide we use the idea of an AI *system*, as defined by the OECD (Organisation for Economic Co-operation and Development) [AI Principles](https://www.oecd.org/en/topics/ai-principles.html) and adopted in the EU AI Act:

> A machine-based system that, for explicit or implicit objectives, infers, from the input it receives, how to generate outputs such as predictions, content, recommendations, or decisions that can influence physical or virtual environments. Different AI systems vary in their levels of autonomy and adaptiveness after deployment.

What distinguishes AI from traditional software is **inference**: an output is AI-generated because a *model* derives relationships, patterns or predictions from data or knowledge, rather than following rules fully specified in advance. For most organisations it is useful to think of AI as a spectrum, with the point at which regulation applies somewhere along it.

It is also helpful to distinguish between the different layers of an AI-enabled product. The **model** performs the inference. The **system** combines the model with surrounding components such as data pipelines, interfaces, monitoring and controls. The **application** is the product or service that users interact with. The EU AI Act primarily regulates AI systems rather than models or applications in isolation.

### Types and forms

AI systems can be grouped in two useful ways: by **what they do** and by **how they reach the organisation**. When grouped by capability, **predictive AI** produces predictions, classifications or recommendations based on data. **Generative AI** creates new content, such as text, images, audio, video, or software code. **Agentic AI** goes a step further, planning and carrying out sequences of actions to achieve a goal, often using tools, systems or workflows on behalf of a user.

Most AI systems are **narrow**, meaning they are designed for a specific task or set of closely related tasks. By contrast, **general-purpose AI (GPAI)**, including the Large Language Models (LLMs) that power modern chat assistants, can perform a wide range of tasks through prompting, configuration or fine-tuning. 

Understanding what an AI system does, however, is only part of the picture. Equally important is how it reaches the organisation, because different delivery models create different risks, responsibilities and control requirements. This guide uses three common forms throughout:

| Form | Typical goal | Main risks | Governance emphasis |
|---|---|---|---|
| **Adopt** an assistant | Individual productivity | Data leaving the organisation, unchecked outputs | Approved tools, data rules, literacy |
| **Enable** a feature in software already owned | Add capability to a system | Supplier terms, switched-on defaults, hidden cost | Supplier assurance, configuration |
| **Build** a solution | Support a process or product | Data quality, security, drift | Full lifecycle, testing, monitoring |

**Agentic AI** typically requires greater oversight because higher levels of autonomy can increase risk. An **agent** pursues a goal across multiple steps, making some decisions and taking actions through tools or systems. Because definitions vary, organisations should check how suppliers use the term. Systems that follow a predefined sequence of steps are generally better classified as **automation**.

Autonomy exists on a spectrum, from systems that only suggest actions to those that act independently. Human oversight can be **in-the-loop** (approval before action), **on-the-loop** (monitoring with the ability to intervene), or **out-of-the-loop** (review after action). As a general principle, higher-impact decisions require closer human oversight.

### Why AI is hard to govern

AI cannot simply be governed like any other software and the following properties set it apart:

- **Opacity:** Some models cannot readily be explained.
- **Probabilistic outputs:** The same input can give different outputs, and errors are expected.
- **Experimental development:** Behaviour has to be found by testing, so the work proceeds by experiments and evals, not only by specification.
- **Data dependency:** Data quality, bias and provenance shape behaviour.
- **Autonomy and drift:** Systems can act at scale without a person, and change after deployment.
- **Dual use:** A system built for one purpose can serve another.
- **Diffuse accountability:** Most organisations use models built by others, and one system can span data science, IT, legal, a business unit and a supplier.

### Where to read more

Two Stanford reports give a public view of the state of the field, which helps to keep the definitions in this section current:

- Stanford HAI, [The 2026 AI Index Report](https://hai.stanford.edu/ai-index/2026-ai-index-report). A yearly report with data on research, performance, investment, adoption, policy and responsible AI.
- Wooldridge, M. et al., [AI Goes Mainstream: The Scaling Era and the Rise of Generative AI](https://ai100.stanford.edu/reports/2026-report), The One Hundred Year Study on AI (AI100) 2026 study panel report, Stanford University. A five-yearly expert review.

---

## 4. What the evidence says

Most organisations use AI in some form, but **relatively few can show measurable business value** from it. This section summarises what published research and practitioner reports suggest about why that gap exists and what organisations that achieve value tend to do differently. The evidence is mostly observational, so it should be treated as a guide to informed judgement rather than proof of cause and effect.

### The adoption gap

The clearest indication of the adoption gap comes from large surveys of business leaders. McKinsey's [2026 State of AI survey](https://www.mckinsey.com/~/media/mckinsey/business%20functions/quantumblack/our%20insights/the%20state%20of%20ai/the-state-of-ai-in-2026-on-the-road-to-roi-aug-2026.pdf) (1,719 respondents across 97 countries) found that 88% of organisations were using AI in at least one business function. However, only 37% reported any impact on earnings before interest and taxes (EBIT), and only around 6% qualified as "AI high performers" with at least 5% of EBIT attributed to it. Both figures were unchanged from the prior year despite continued growth in investment.

Boston Consulting Group (BCG) [found a similar pattern in 2025](https://media-publications.bcg.com/The-Widening-AI-Value-Gap-Sept-2025.pdf): only 5% of more than 1,250 companies were achieving value at scale. BCG's [2026 research](https://www.bcg.com/publications/2026/the-formula-for-agentic-ai-value) reports that almost 50% of companies now generate value from AI, with 7.5% classed as "future-built" and a further 41% as "scaling", compared with 5% and 35% in 2025. BCG does not say whether the two years are directly comparable, and it describes the wider group as generating value rather than value at scale, so the comparison does not show that the gap has closed. These figures need reading with care because the sources define value differently and every figure is self-reported.

### Eight practices linked to success

If many organisations are claiming to adopt AI but relatively few realise measurable value from it, what explains the difference? To answer that question, this guide reviewed published evidence on both successful and unsuccessful AI adoption. The review considered ten sources from a range of perspectives, including academic research, consultancy surveys from McKinsey and BCG, a [UK public-sector assessment undertaken in 2024](https://www.nao.org.uk/reports/use-of-artificial-intelligence-in-government/) by the National Audit Office (NAO), and guidance produced by major technology providers.

Although these sources differ in their methods, audiences and interests, they identify a similar set of practices associated with successful adoption. Eight practices were supported by at least five of the ten sources reviewed:

1. **Start from the business problem and the value case.**
2. **Have senior leaders own it.** McKinsey's 2026 high performers are twice as likely as others to say that their senior leaders demonstrate commitment to AI initiatives.
3. **Get the data right.** In the NAO audit, 62% of government bodies named data quality as a barrier.
4. **Build skills and time to learn.** 70% of bodies had difficulty recruiting or retaining AI skills.
5. **Build governance in early.** Only 30% had risk and quality assurance that explicitly covered AI.
6. **Start small, learn from pilots, then scale.**
7. **Measure the value.** More than 60% of BCG's leading firms rigorously track it, against 17% of stagnating firms.
8. **Redesign the work.** McKinsey's high performers redesign workflows at nearly three times the rate of others.

The strength of the evidence varies across the eight practices: it is strongest for leadership, data, skills and user adoption; weakest for measurement, evaluation and agent safety. In these areas, organisations should avoid waiting for definitive evidence before taking action. Simple practices, such as maintaining an AI inventory, introducing structured review points and defining tested operating limits, can reduce risk whilst understanding continues to evolve.

### Twelve common patterns of failure

A companion review examined the other side of the picture: why AI initiatives stall, struggle to scale or fail altogether. Across the sources reviewed, twelve recurring patterns emerged. The table pairs each pattern with a practical first step that organisations can take to address it. The three-tier Grade column shows how much published research links the pattern to failure, not how likely failure is.

| Pattern | Grade | A first step |
|---|---|---|
| 1. Wrong problem or unrealistic expectations | Moderate | A one-page problem statement, success metric and feasibility check before any pilot is funded |
| 2. Leadership and incentive failures | Strong | An accountable executive for each priority initiative, committed for 12 months |
| 3. Data not available or fit for use | Strong | A data check (availability, quality, access, sensitivity) for the top three use cases |
| 4. Skills and expertise gap | Strong | Train the leaders who decide on AI investment; confirm who provides expertise |
| 5. Budget too low, or cost escalates at scale | Moderate | A cost-to-scale estimate in every pilot approval; quarterly review of run costs |
| 6. Unreliable outputs and weak evaluation | Emerging | Quality criteria and a test set, agreed with domain experts before rollout |
| 7. No path to production | Moderate | No pilot without success criteria, a production owner and funding |
| 8. Risk, regulatory and security controls absent | Moderate | A proportionate risk-assessment step and an inventory of AI tools and the data they reach |
| 9. Workflow and context misfit | Moderate | Map the target workflow and decide what AI and people each do at every step |
| 10. User resistance and miscalibrated trust | Strong | A change plan with champions, and guidance on when a person must check outputs |
| 11. Value not defined or evidenced | Emerging | A baseline and success metric, reported against before any scale-up |
| 12. Agentic actions unsafe or unreliable | Emerging | A stocktake of agentic features, including in supplier tools, with human-approval boundaries |

Read together, the **patterns suggest three lessons**. The first is that a successful pilot is not the same as a successful service. Deploying, integrating and supporting a system can in practice be the bigger task. The second is that change is part of delivery, not something that happens after the technology works. The third is that it is usually far cheaper to check the data and any issues earlier than to discover and fix problems later.

One study illustrates these lessons. In a [study of three radiology departments](https://doi.org/10.1287/orsc.2021.1549), staff viewed an AI tool positively, yet only one department used it consistently because the system was opaque and staff were under time pressure.

The evidence has limitations: it only identifies practices associated with success, not causes of success. It says relatively little about smaller organisations or the sequence of adoption activities, and some sources have commercial interests in AI.

---

## 5. AI strategy

Part 2 describes and puts into practice each area of the framework. Sections have the same layout: what the area is and why it matters, what is typically involved, common challenges, and key takeaways. The sections end with a lighter version for smaller organisations. 

The AI strategy comes first because it sets the direction for everything else.

### What it is and why it matters

An **AI strategy** is a documented, leadership-endorsed statement of how an organisation will use AI to achieve its objectives. It extends the business strategy and answers: **why** (the objectives AI supports), **what** (the priority use cases and what is out of scope), **how** (the approach to technology, data and skills, and whether to build, buy or partner), **when** (a realistic path from pilot to scale), and **within what guardrails** (the governance, risk and compliance requirements). The AI strategy is not written then archived; readiness gaps may change its priorities, and skills gaps found in delivery may change the roadmap.

Use cases will vary in outcome: some help individuals to do existing tasks faster; others redesign a process or workflow around AI; a few change how a service is delivered or how the organisation creates value. Each can bring larger benefits, but requires more leadership attention, change management, risk control and time before results show. Although many organisations start with individual productivity, McKinsey's high performers redesign workflows at nearly three times the rate of others. So a strategy that never moves beyond individual tools may leave much of the enterprise value unrealised.

### What is typically involved

| Activity | What it involves | Typical output |
|---|---|---|
| **Prepare** | Read the business strategy, confirm a sponsor, and start the readiness assessment and an AI inventory | A named sponsor and a baseline |
| **Set direction** | Agree goals, principles, a risk appetite and what is out of scope | A vision, goals with measures, and a risk appetite statement |
| **Find use cases** | Gather ideas through workshops, a review of complaints and ticket logs, interviews with frontline staff and an open intake form. A typical exercise collects 60 to 150 raw ideas | A long list, with each idea labelled **Adopt**, **Enable** or **Build** and the simplest option that could work chosen |
| **Screen and prioritise** | Apply five gates: a link to a stated goal, a willing business owner, AI as a plausible solution, usable data, and no obvious barrier such as a prohibited use. Then score value and feasibility, with each person scoring alone before the group discusses | A "not now" list with reasons, and a shortlist of 8 to 12 ideas placed in four quadrants: quick wins, strategic bets, defer and avoid |
| **Decide how to deliver** | For each shortlisted idea, decide whether to build, buy or partner. Buying includes configuring or extending a platform that the organisation already owns, and it does not remove the need for governance | A roadmap with owners, measures and funding gates |
| **Define success and measures** | For each shortlisted idea, name a benefit owner, take a baseline before the change and set targets for outcomes such as time saved, net benefit and cost per outcome | A benefit case with a baseline and an owner |
| **Write and review** | Write the strategy document (see the next heading) and review it at least annually | The strategy document, and a use-case register refreshed each quarter |

### Scoring use cases

Each use case should be described on a single page capturing the business priority it supports, the expected value, who is affected and any ethical concerns, the data and other dependencies, the likely cost and complexity, the risk level and owner. To aid prioritisation, score each idea (individually or as a group) for value and feasibility, typically from 1 to 5.

| Form | Value is mainly | Feasibility depends on |
|---|---|---|
| **Adopt** an assistant | Time or capacity freed for many people, and the quality of their work | Rollout and adoption effort, licence cost, training and change |
| **Enable** a feature in software already owned | An improved step in an existing process | Whether the feature exists today, supplier terms, where the data goes, and extra cost |
| **Build** a solution | A changed process or product, such as lower cost per case, faster service or higher accuracy | Data readiness, skills, build and run cost, and ownership |

Value can take several forms, including costs saved, capacity freed, revenue, better quality or lower risk, and a better customer or staff experience. It helps to express each as a measurable change against a baseline, such as minutes per case, error rate or cost per outcome before placing each idea in a quadrant.

| Quadrant | Meaning | What to do |
|---|---|---|
| **Quick wins** | High feasibility, meaningful value | Start now, since these are the cheapest way to build confidence and evidence |
| **Strategic bets** | High value, lower feasibility | Plan the enabling work, such as data, skills and infrastructure, before starting a pilot |
| **Defer** | Lower value and lower feasibility | Revisit when circumstances change |
| **Avoid** | Low value, whatever the feasibility | Say no, and record the reason |

AI often creates capacity rather than direct savings with value only realised when the released capacity is used for higher-value work, increased throughput, improved quality, reduced risk or better customer outcomes. The result will be a shortlist of quick wins and strategic bets, spread across functions and across Adopt, Enable and Build.

### Common challenges and practical steps

| Challenge | Practical step |
|---|---|
| Ideas come from the loudest voices or the favoured tool | Use several channels, ask people to write ideas down before discussing them, and require a problem statement and a link to a goal |
| The long list becomes a commitment | Say at the start that submitting an idea is not approval, make a willing business owner a screening gate, and tell each contributor what happened to their idea |
| The strategy is generic (Pattern 1 in Section 4) | Test each statement. If it could appear unchanged in another organisation's strategy, make it specific or remove it |
| Time savings are self-reported | Use a baseline, a control group or timed tasks. In the [UK government's Copilot trials](https://www.gov.uk/government/publications/microsoft-365-copilot-experiment-cross-government-findings-report), which ran from September to December 2024, staff reported saving 26 minutes a day on average across 20,000 licences, and [HM Revenue and Customs](https://www.gov.uk/government/publications/evaluation-report-phase-3-trial-of-microsoft-copilot/evaluating-the-impact-of-microsoft-copilot-in-hmrc) adjusted its own figure down by about 20% for survey bias |

### Writing a strategy document

A full strategy document is typically around 15-25 pages in length, plus an executive summary. Its usual sections include: executive summary; context and ambition; current state; vision, principles and risk appetite; value and use-case portfolio; operating model and governance; data and technology; risk, ethics and compliance; people, skills and change; roadmap and funding; measures of success; and risks and next steps. Implementation details are typically kept in separate guides, such as a playbook. Some organisations produce separate AI strategies; others fold the content into existing strategies such as the data strategy. It's a choice for the organisation.

To write a strategy well often requires getting input from relevant stakeholders and undertaking a readiness assessment. Often a key weakness is that the strategy is written in a generic way rather than making it specific to the organisation. Two published examples, the [Bank of England's AI strategy](https://www.bankofengland.co.uk/about/governance-and-funding/staff-codes-and-policies/the-banks-ai-strategy) and [Oxford City Council's AI strategy](https://mycouncil.oxford.gov.uk/documents/s88756/Appendix%201%20-%20AI%20Strategy%2022.01.26%20SCRUTINY%20FINAL%20VERSION.pdf), show what a short strategy looks like in practice.

### Key takeaways

- Start from the business problem and the value case, not the technology.
- Screen ideas against explicit gates, and keep a "not now" list.
- Plan the path to production, the baseline and the benefit owner before a pilot starts.
- Time saved is not value until it is used for something that matters: say where it goes.

**In a smaller organisation:** a one-page vision note is enough to start. It covers why AI is being used, some core principles, the first two or three problems, what is off-limits and who is accountable. Add a 12-month plan with one review point.

---

## 6. AI readiness

An AI strategy sets a direction; readiness identifies the current state and helps highlight gaps or barriers that would make it challenging to implement the strategy now.

### What it is and why it matters

**AI readiness** is a structured assessment of whether an organisation has the foundations needed to carry out a particular strategy, usually set in the context of realising a set of initial AI use cases. The readiness assessment is usually run before, or alongside, strategy development. Most frameworks express the result of a readiness assessment as a **maturity level**.

Readiness matters because AI initiatives stall more often over data, governance and ownership than over technology (Section 4). An assessment finds those gaps before a pilot stalls, and it shows where to start. At Analytics8 we have created our own AI Readiness Assessment that adds two areas that research on failed initiatives points to, **process** and **portfolio**, to the themes that most frameworks share. It covers eight pillars:

| Pillar | What it looks at | Typically scored by |
|---|---|---|
| Strategy and Leadership | A strategy linked to goals, sponsorship, a funded roadmap | Executive sponsor, chief data or AI officer |
| Data Foundation | Ownership, quality, access, architecture, privacy; a hard prerequisite | Head of data or data governance lead |
| Technology and Infrastructure | Compute, deployment and monitoring, AI embedded in workflows | Head of engineering or platform lead |
| People and Culture | Expertise, literacy, change support, trust, openness to experiment | HR director or learning lead |
| Governance, Risk and Responsible AI | Structure, risk assessment, evaluation, supplier checks | Security, data protection or risk lead |
| Process and Operations | Operating model, process redesign, fallback plans | Operations lead |
| AI Portfolio and Value | Prioritisation, value tracking, a path to production | Head of AI or analytics delivery |
| Agentic AI (optional) | Autonomy limits, access, audit trail, kill switch | Engineering and risk leads together |

### What is typically involved

In practice, running a readiness assessment is more than completing a self-assessment checklist. To gather realistic responses often requires a more systematic and thought-through approach. For example, the Analytics8 approach follows seven stages:

| Stage | What it involves | Typical output |
|---|---|---|
| **1. Frame** | Agree the scope, the target outcomes and the level of risk the organisation will accept with a senior sponsor, before anyone scores | Recorded context and target levels |
| **2. Collect** | Each participant scores the pillars independently, for where the organisation is today and not for the plan | Individual scores with evidence |
| **3. Consolidate** | Bring the scores together to show where people agree and where they differ | A combined view of the scores |
| **4. Refine** | Discuss any question where scores differ by two points or more, and agree the score based on the evidence | An agreed, dated assessment |
| **5. Interpret** | Read the pillar profile, the binding constraint and the risk view | Findings against the targets |
| **6. Plan** | Turn the gaps into a roadmap of actions, each with an owner and a date | A prioritised action plan |
| **7. Track and repeat** | Update the actions, and repeat the assessment after six to twelve months | A comparison with the last run |

Each pillar is typically scored based on answers to **questions** that capture relevant aspects. Questions may be scored on a maturity scale (e.g. 1 to 5) and the output is a dated record of the scores and the evidence behind them, a maturity level for each pillar and overall, and a prioritised action plan based on the gaps identified. 

A  **binding constraint** is sometimes used to set priority conditions on specific pillars where having a low score matters, such as having data foundations in place. This can help prevent the overall readiness score artificially being pulled up. In practice it can also help to set **targets** for the pillars as the organisation may not actually need, or want, to get to the highest maturity level for all. This also helps with quantifying the gap between the current state and where the organisation wants to get to.

### Common challenges and practical steps

| Challenge | Practical step |
|---|---|
| Scores reflect confidence, not evidence | Require a named, checkable document behind any score of 4 or 5, and take the lower score when unsure |
| Large or multinational organisations: some pillars, such as strategy and the data platform, are set centrally, whilst others, such as skills, differ between units and countries | Decide the scope in the Frame stage: assess by unit, function or use case, run a separate assessment for the central pillars, and use the same scale and evidence standard everywhere |
| A sensitive subject: people can feel that a low score reflects on them, and may play down gaps | Agree at the start who will see the results and what they are for, and present the scores as a view of the organisation, not of individuals |
| Findings are not used | Feed the results into the strategy's sequencing, give each action an owner, and book the repeat assessment |

### Key takeaways

- Run readiness before or alongside the strategy, not after a pilot has stalled.
- Score against evidence, and take the lower score when unsure.
- Focus on the binding constraint, not the average.

**In a smaller organisation:** a light assessment is enough. One respondent, such as the head of data or technology, scores for the organisation and checks each score against the evidence standard.

---

## 7. AI literacy

Strategy and readiness show where the organisation is heading and what is missing; literacy gives people the knowledge and skills to use AI well and safely.

### What it is and why it matters

**AI literacy** is the knowledge, skills and understanding that let people use AI appropriately and recognise its opportunities and risks. Everyone who uses AI, or is affected by it, needs a basic understanding of what it can and cannot do.

For example, under the EU AI Act, [Article 4](https://artificialintelligenceact.eu/article/4/) providers and deployers should take measures to ensure as best they can a sufficient level of AI literacy among those who operate and use AI on their behalf. The duty has applied since 2 February 2025 where the Act applies, and is good practice elsewhere. The European Commission has said that it does not require a particular training format, certification or test.

### What is typically involved

| Activity | What it involves | Typical output |
|---|---|---|
| **Confirm the legal position** | Decide whether Article 4 applies | A recorded decision |
| **Choose a definition and a framework** | For example the UK [*AI Skills for Business Competency Framework*](https://doi.org/10.5281/zenodo.18892559) | A stated definition and framework |
| **Divide training into four tiers** | **Baseline** (all staff: what AI is, risks such as hallucination, bias and data leakage, and the acceptable-use rules); **role-specific** (those who build, buy, approve or manage AI systems); **technical** (data scientists, engineers and other specialists); and **affected-person**, which is often overlooked and helps people subject to AI decisions know when AI is used and how to challenge an outcome | A training plan for each audience |
| **Publish an AI policy early** | Before the first wave of tools, a short statement of which tools are approved, what information may go into them and which uses are prohibited | A one-page policy |
| **Use supplier training** | For specific tools, such as [Microsoft Learn](https://learn.microsoft.com/en-us/training/) or [Anthropic Academy](https://academy.claude.com/), with the organisation's own rules added | A short list of approved learning |
| **Keep records** | Who was trained in what and when, which ISO/IEC 42001 (clause 7.2) treats as evidence of competence | Training records |

### Common challenges and practical steps

| Challenge | Practical step |
|---|---|
| Over-engineering the legal duty | Keep the response proportionate to the risk and to how AI is used |
| Completion mistaken for competence | Measure behaviour and incidents, not only course completion. Evidence that training changes behaviour is thin |
| Programmes cover the technology but not the human side | A [Royal Society review](https://royalsociety.org/-/media/policy/projects/ai-in-education/hillman-et-al-a-rapid-review-of-ai-literacy-frameworks.pdf) found that most literacy frameworks explain the technology well but pay less attention to human and societal impacts, so check that the framework covers both |

### Key takeaways

- Match training to what people do, using tiers.
- Publish the AI policy first, because it is cheap and acts straight away.
- Include the people affected by AI, not only the people who use it.

**In a smaller organisation:** one short briefing for everyone, a one-page AI policy and one nominated champion.

---

## 8. AI change management

Skills alone do not change how work is done; change management helps people adopt AI in their everyday work.

### What it is and why it matters

Deploying an AI tool does not, by itself, change how people work. **AI change management** is the discipline of turning deployed AI into changed behaviour at scale. It includes **human-centred design**, which means finding out how people do a task before deciding what AI should do in it. An AI system can perform well technically and still fail because it does not fit the work. The radiology example in Section 4 shows this. In addition, **line managers** play a critical role in adoption. They translate organisational objectives into day-to-day practices, reinforce expectations, support experimentation, identify barriers and help teams incorporate AI into normal working routines.


### What is typically involved

| Activity | What it involves | Typical output |
|---|---|---|
| **Name an owner for the handover** | A change lead, separate from the technical lead, who stays involved after launch | A named owner |
| **Plan the change at two levels** | [Kotter's 8-Step Process for Leading Change](https://www.kotterinc.com/methodology/8-steps/) structures the organisation-wide programme. The [Prosci ADKAR Model](https://www.prosci.com/methodology/adkar) (Awareness, Desire, Knowledge, Ability, Reinforcement) helps diagnose where a team or an individual is stuck | A change plan |
| **Observe and talk to the people doing the work** | Using [contextual research and observation](https://www.gov.uk/service-manual/user-research/contextual-research-and-observation). Include their managers, the recipients of the output and anyone affected who never uses the tool | Research findings |
| **Define each use case as a problem statement** | In the user's own words, without assuming a solution. Map the journey from trigger to outcome and decide at each step whether to leave it unchanged, assist it or automate it | Problem statements and journey maps |
| **Design for the right level of trust** | Show sources or uncertainty, make override and escalation easy, and place human review where it adds judgement, matched to the risk and not applied to every case | Design decisions for each use case |
| **Pilot on real tasks** | Observe use, and measure adoption and outcomes together | Pilot evidence against a baseline |
| **Build a network of peer champions** | Measure use as the share of eligible staff active each week or month, and how many return after a few weeks, not only at launch | A champion network and a usage measure |
| **Consult the people whose roles change** | Include people with different access needs, and be clear about what happens to any time that AI frees | A consultation record |
| **Enable line managers** | Equip managers to coach teams on AI use, include AI practices in team objectives and discussions, and gather adoption feedback from staff | Manager guidance and team objectives |

### Common challenges and practical steps

| Challenge | Practical step |
|---|---|
| The tool is deployed but not used (Pattern 7 in Section 4) | Name a handover owner, and run a change effort alongside the build |
| Resistance, and trust that is too low or too high (Pattern 10) | Adoption suffers when people ignore valid outputs (undertrust) and when they accept wrong ones (overtrust). Give structured practice and feedback, show sources and uncertainty, and use ADKAR to find the stuck point |
| Training alone does not change behaviour | Pair formal training with visible peer champions, since each supports the other. In [BCG's research](https://media-publications.bcg.com/The-Widening-AI-Value-Gap-Sept-2025.pdf), 69% of employees named colleagues as their main channel for learning AI skills, although the figure is self-reported and does not show that formal training matters less |
| Fear about roles | Consult early, say what happens to freed time, and plan for entry-level roles. Evidence on jobs is early and mixed, and a [review for the London School of Economics](https://doi.org/10.21953/researchonline.lse.ac.uk.00140959) found that consulting workers about how AI is designed improves outcomes |

### Key takeaways

- Watch people do the work before deciding what AI should do.
- Name a change lead, separate from the technical lead.
- Training creates competence; peer networks create confidence and sustained adoption.
- Line managers turn AI capability into everyday working habits, so equip them early.

**In a smaller organisation:** nominate one champion, brief team leaders on how to support their teams, communicate plainly about what is changing, and invite people to say what is not working.

---

## 9. AI ethics

Responsible AI starts with ethics, which asks whether a use of AI is right before asking whether it is allowed.

### What it is and why it matters

AI ethics asks whether **a use of AI is right**. It is distinct from legality and governance because a system can comply with laws, policies and controls whilst still creating harms or conflicts of values that those mechanisms do not address. Most ethical frameworks converge on [five principles](https://hdsr.mitpress.mit.edu/pub/l0jsh9d1/release/7): **beneficence** (do good), **non-maleficence** (do no harm), **autonomy** (respect people's capacity to make their own informed decisions), **justice** (fair distribution of benefits and burdens) and **explicability** (how does it work, and who answers for it?). In practice these become questions to ask of any system:

- **Fairness:** Who could be disadvantaged, and how would we test that?
- **Transparency:** Can the behaviour be explained, and who is accountable for it?
- **Autonomy, dignity and privacy:** Does it respect people's rights and choices, and can a person challenge the outcome?
- **Benefits and burdens:** Who benefits, who bears the risks and are they distributed fairly?
- **Wider consequences:** Does it replace work, intensify work or create new risks, including unintended uses?

### What is typically involved

Principles on their own, however, change little. Ethics becomes effective through process:

| Activity | What it involves | Typical output |
|---|---|---|
| **An ethics review** | For higher-risk systems, kept separate from legal sign-off and able to require changes | A decision record |
| **A documented fairness definition** | For each use case, with a record of which protected-characteristic data is collected for bias testing, and a reviewed list of features not used in decisions about individuals (as the [Information Commissioner's Office](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/ai-and-data-protection-risk-toolkit/) recommends) | A fairness decision note |
| **An algorithmic impact assessment** | Looks at harms that have no legal trigger, and is broader than a data protection impact assessment | An impact assessment |
| **Model cards and datasheets** | Publish a system's intended use and known limitations | A model card |
| **Ways for affected people to influence the design** | Include a record of the trade-offs that were accepted | An engagement and trade-off record |

### Common challenges and practical steps

| Challenge | Practical step |
|---|---|
| "Fair" has competing definitions that cannot all be met | Choose one for each use case and document it |
| Bias testing needs sensitive data, which data minimisation discourages | Decide deliberately which data to collect, and record why |
| Wider harms are missed | Check consequences for individuals, for society and for the environment, and learn from public collections of real incidents |

### Key takeaways

- Ethics asks a different question from compliance, so it needs its own review.
- Choose and document a fairness definition for each use case.
- Bring ethics in at design, not after the build.

**In a smaller organisation:** agree three to five plain principles, and ask one question before launch: would we be comfortable explaining this decision to the person it affects?

---

## 10. AI compliance

Ethics asks whether a use of AI is right; compliance asks whether it is lawful and whether the organisation can show that it is.

### What it is and why it matters

Compliance asks two questions: is the use of AI lawful and can the organisation demonstrate that it is? **AI compliance** is the continuous, risk-based discipline of keeping AI systems, data and usage aligned with legal and regulatory requirements. Standards support compliance by providing evidence, but as of 2026 no standard gives a legal presumption of conformity with the EU AI Act, and standards do not replace the law. This section is guidance and not legal advice. Confirm how any law applies to your organisation with a legal expert.

The EU and the UK have taken different approaches. The **EU AI Act** ([Regulation (EU) 2024/1689](https://eur-lex.europa.eu/eli/reg/2024/1689/oj), amended by Regulation (EU) 2026/1744) takes a risk-based approach, often described as **four tiers**. Unacceptable-risk practices, such as social scoring, are banned. High-risk systems, used in areas such as employment, education, credit and regulated products, face extensive obligations, which now apply from December 2027 (stand-alone systems) and August 2028 (AI embedded in regulated products) ([implementation timeline](https://ai-act-service-desk.ec.europa.eu/en/ai-act/timeline/timeline-implementation-eu-ai-act)). Transparency duties, such as disclosing that a chatbot is a chatbot, apply across risk levels and largely already apply. Most other systems carry few specific obligations. General-purpose AI models are covered separately.

The UK has [no AI-specific legislation as of November 2026](https://commonslibrary.parliament.uk/research-briefings/cbp-10003/), and existing regulators apply their own rules. Existing laws still apply, including the UK GDPR, the Equality Act 2010 and the Data Protection Act 2018, both data protection laws as amended by the Data (Use and Access) Act 2025. UK organisations are also not automatically outside the EU AI Act. It can apply where a provider places a system on the EU market or puts it into service there, where an EU-based entity of the organisation deploys it, or where its output is used in the EU.

Sector-specific regulation may also apply. In UK financial services, for example, the FCA and the Prudential Regulation Authority (PRA), supported by the Bank of England, have said they will not introduce AI-specific rules and instead expect firms to apply existing frameworks, such as the Consumer Duty, the Senior Managers and Certification Regime and model risk management, to their use of AI. Rules outside the UK and EU differ by country and, in some places, by region (for example US states) and change quickly. Organisations that operate elsewhere should check the local position. The [OECD.AI Policy Navigator](https://oecd.ai/en/dashboards/overview) catalogues public AI policies and initiatives by country, including non-binding ones, and is a good place to start but not a substitute for local legal advice.

### What is typically involved

The steps below are in a suggested order. Some run in parallel, and the inventory feeds all of them.

| Activity | What it involves | Typical output |
|---|---|---|
| **Keep a live AI inventory** | List every AI system, including built, bought and embedded AI, with its owner, purpose, data and status | A register of each system and its owner, purpose, data and status |
| **Check the EU connection and your role** | For each system, ask whether it is placed on the EU market or put into service there, whether an EU-based entity of the organisation deploys it, and whether its output is used in the EU. If the EU AI Act applies, decide whether you are a **provider** (you develop a system or place it on the market) or a **deployer** (you use it). An organisation that builds or supplies AI for clients may be a provider | A note for each system recording the EU connection and your role |
| **Classify each system** | Against the EU AI Act tiers where the Act applies, recording the rationale, including for systems judged not high-risk | A risk classification with its rationale |
| **Check sector and public-sector rules** | Check the guidance from your sector regulator, as described above. Central government bodies should also follow the [AI Playbook for the UK Government](https://www.gov.uk/government/publications/ai-playbook-for-the-uk-government/artificial-intelligence-playbook-for-the-uk-government-html) and publish records under the [Algorithmic Transparency Recording Standard](https://www.gov.uk/government/publications/guidance-for-organisations-using-the-algorithmic-transparency-recording-standard) | A list of the rules that apply to each system |
| **Keep a record of processing activities (ROPA)** | Where personal data is involved, UK GDPR Article 30 requires most organisations to keep a written record of processing: purposes, data categories, recipients, transfers, retention and security measures. See the [ICO's guidance on documentation](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/guide-to-accountability-and-governance/documentation/) | A ROPA with entries for each AI-related processing activity, cross-referenced to the AI inventory and DPIAs |
| **Run a [data protection impact assessment (DPIA)](https://www.brabners.com/insights/data-protection/dpia-template-when-you-need-one-common-triggers-practical-steps-for-uk-organisations)** | Required where personal data is processed in ways likely to result in a high risk to people. The [ICO's guidance on AI](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/ai-and-data-protection-risk-toolkit/) expects many AI systems involving personal data to need one because of their novelty, scale or impact. Where a high risk cannot be reduced, Article 36 of the UK GDPR requires consultation with the Information Commissioner's Office (ICO) before processing begins | A DPIA for each relevant system |
| **Check automated decision-making** | Where a system makes or informs significant decisions about people, check Articles 22A to 22D of the UK GDPR. Most solely automated significant decisions are permitted with safeguards, with tighter limits where special category data is involved. Human involvement must be meaningful, not a rubber stamp | A record of the decision type, the human involvement and the safeguards in place |
| **Test for discrimination** | Under the Equality Act 2010, test for discriminatory outcomes against protected characteristics, especially where AI is used in hiring, lending or access to services | Test results and any mitigations |
| **Check suppliers** | Carry out due diligence and review contract terms, including confidentiality, data use and ownership. Repeat over time, because suppliers change their models | A supplier assessment, refreshed periodically |
| **Check data and model sovereignty** | A vendor's statement that data stays "in the UK" does not settle where data is stored (residency), whose law can reach it (sovereignty) or who controls the model (model sovereignty). Match tools to data in three tiers: **green** (public or low-risk) can go into approved accounts, **amber** (confidential internal) needs a DPIA and the contract review above, and **red** (regulated or residency-sensitive) goes only into region-pinned or self-hosted systems | Data tiers and a list of approved tools |
| **Keep a traceability matrix** | Link each requirement to the evidence that satisfies it | A matrix mapping requirements to evidence |
| **Choose a standard** | [**ISO/IEC 42001**](https://www.iso.org/home/insights-news/resources/iso-42001-explained-what-it-is.html) is the first certifiable AI management system standard, and the [**NIST AI RMF**](https://www.nist.gov/itl/ai-risk-management-framework) is a voluntary risk methodology. They are complementary, and many mature programmes use both. Standards provide evidence, but as of 2026 none gives a legal presumption of conformity with the EU AI Act | A decision on which to use |

### Common challenges and practical steps

| Challenge | Practical step |
|---|---|
| Dates keep moving | Start the inventory and classification now, and check the Official Journal before relying on a date |
| Residency claims are over-trusted | Match the data tier to the tool and the account, and record approvals for each model and setting |
| Vendor defaults change unnoticed | Name an owner to re-check settings after each vendor release and at least quarterly |
| A parallel compliance bureaucracy | Extend data protection, security, procurement and audit, which already cover much of the ground |

### Key takeaways

- Build the inventory and classify each system first.
- Check the EU connection, because it decides which rules apply.
- Standards give evidence, not legal protection.

**In a smaller organisation:** neither standard is needed at first. Do a written check of each use case against the four tiers, as a benchmark where there is no EU connection, and complete a DPIA wherever personal data is used in a way likely to create high risk.

---

## 11. AI governance

Governance puts owners, decisions and checks around the ethical and legal requirements, so that each use of AI stays under control.

### What it is and why it matters

**AI governance** is the set of roles, policies and checks that decide how AI is acquired, built, used and retired. It typically extends an organisation's existing governance and risk management to cover what is specific to AI, rather than replacing them. In our framework it has four parts. **Structure and accountability** names who is responsible and sets the AI policy. Three parts then work as a cycle: **AI risk** (what could go wrong with a system, and how much risk is acceptable), **controls** (the policies, processes, safeguards and human oversight that reduce the risk) and **assurance** (independent checking that the controls work, through monitoring, internal audit and management review), including enterprise security. 

Responsibility sits with named people and groups, often including:

- **The board and top management:** Sets the risk appetite, approves the AI policy and receives reports and updates.
- **An accountable executive:** Answers for AI overall. This can be an existing leader with AI added to their role.
- **An AI working group:** Brings together representatives from across the organisation, including technical, risk, assurance, security, data protection, and legal, to guide and advise on AI  activities within the organisation.
- **System owners:** Answer for the risk, controls and benefits of each system.

Organisations typically have existing risk, audit and data protection functions. They should be extended to cover AI, rather than creating a parallel structure. Many organisations organise risk and assurance using the [three lines of defence](https://doi.org/10.1007/s00146-023-01811-0) model that separates the people who own a risk from those who check it. The first line, the delivery teams and system owners, manages AI risk day to day. The second line, the risk, compliance, data protection and security functions, sets policy, advises and challenges. The third line, internal audit, gives the board independent assurance that the arrangement works. The World Economic Forum's [AI C-Suite Toolkit](https://www3.weforum.org/docs/WEF_Empowering_AI_Leadership_2022.pdf) shows what each line does for AI.

The [NIST AI RMF](https://www.nist.gov/itl/ai-risk-management-framework) and [ISO/IEC 42001](https://www.iso.org/standard/81230.html) divide governance and risk differently. The four parts here follow the logic of ISO/IEC 42001 and draw on the NIST function for accountability structures and periodic review.

| Standard | How it treats governance and risk |
|---|---|
| NIST AI RMF | Govern is a cross-cutting function alongside Map, Measure and Manage, which together make up risk management |
| ISO/IEC 42001 | Risk assessment sits within a management system that moves from leadership to planning, operation and performance evaluation |

### What is typically involved

The table sets out the activities for each part, with the usual output of each. Start with the structure, then work through risk, controls and assurance.

| Area | Activity and what is involved | Output |
|---|---|---|
| **Structure and accountability** | Set up the AI working group and name the accountable executive. Agree how often the group meets, what it decides and how matters reach the board | Terms of reference |
| | Top management approves the AI policy, which is separate from the AI principles. Write down the decision rights and the escalation path | AI policy and decision rights |
| **AI risk** | Agree a risk appetite with the board, and give each inventory entry a risk level using the table below | Risk appetite statement |
| | Before approving a medium-risk or high-risk system, record each risk with its cause, impact, likelihood, owner, controls, remaining risk and review date. Check whether a DPIA is needed where personal data is involved | Risk register and assessments |
| | Reassess on a schedule and at set points: a new use case, a change to the model or data, drift, an incident or a regulatory change | Review triggers |
| **Controls** | Open a front door for ideas, with the one-page form in Section 5 and a path for each idea: not now, the fast path for early pilots, or the normal delivery process | Idea form and approval paths |
| | Build the AI inventory of every system and use, including AI in supplier products and staff use of public tools, with the owner, purpose, data, supplier and risk level. Start from procurement records, IT and sign-on logs and a short staff survey | AI inventory |
| | Turn the AI policy into staff rules on approved tools, what may go into them and prohibited uses (larger organisations may issue a separate acceptable-use policy), and apply the minimum controls for each risk level | Staff-facing rules |
| | Require meaningful human review: the reviewer checks the output, has the authority and competence to disagree, and considers other evidence | Human review procedure |
| | Secure each system, following the [NCSC guidelines for secure AI system development](https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development) and the [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/). Fix user permissions before enabling an assistant such as Microsoft 365 Copilot, approve connectors as integrations, log prompts and outputs, and name who can switch the system off. Give **agents** their own identity, least-privilege access, human approval for irreversible actions, limits on spend and activity, and a tested kill switch | Security review and incident plan |
| **Assurance** | System owners confirm each quarter that the controls operate, and record exceptions. Risk or compliance staff sample the evidence, for example by testing human review with a deliberately poor recommendation | Quarterly confirmations and sample checks |
| | Internal audit or an external reviewer checks the whole arrangement at least once a year. Report to the board twice a year on systems by risk level, incidents, overdue actions and exceptions | Audit and board reports |
| | Judge governance by outcomes, such as the time from idea to decision, the uses approved, changed or stopped, and incidents found before harm, and not by counting meetings or documents | A few governance measures |
| | Publish a protected channel for raising concerns, and let anyone responsible for a system pause it if they believe it is causing harm | Concerns channel and incident log |

The next table shows example risk levels and minimum controls, which should be adapted locally.

| Risk level | Examples | Who decides | Minimum controls |
|---|---|---|---|
| Low | Internal tools with limited impact | System owner | Inventory entry and AI policy |
| Medium | Customer-facing systems or confidential data | AI working group | As above, plus a risk assessment, testing before release, human review, logging and a supplier check |
| High | Decisions affecting jobs, money, health or rights; autonomous agents; EU AI Act high-risk systems | Accountable executive | As above, plus an impact assessment, documented human review, monitoring and an incident plan with a switch-off |
| Unacceptable | Prohibited uses or unmanaged risk | Stop | Not permitted |

These levels are the organisation's own, set by its **risk appetite**, and they are not the same as a legal classification. A legal classification, such as high-risk under the EU AI Act, places a system in at least the high level and brings legal duties of its own. A system can still be high risk to the organisation without being high-risk in law.

### Common challenges and practical steps

| Challenge | Practical step |
|---|---|
| Ownership is unclear | Name one owner and one approver for each system, and publish the roles and the escalation path |
| Concerns are not raised | Name a recipient, set a response time and protect people from retaliation |
| Assistants overshare information | Fix the underlying permissions, not the assistant |
| Agents act at scale without a person (Pattern 12 in Section 4) | Put the controls in place before release |

### Key takeaways

- Name the people who are accountable: the board, an accountable executive and an AI working group.
- Extend existing governance, rather than creating a parallel structure.
- Test that human review is meaningful.

**In a smaller organisation:** the owner or managing director acts as sponsor and accountable executive. The leadership team reviews AI each quarter, one named person is the AI lead, and a one-page risk log is reviewed quarterly.

---

## 12. The AI project

Governance sets the controls and the AI project applies them. The AI project is where strategy, governance, data, people and technology come together to deliver a specific AI capability. Whether an organisation adopts, builds or enables AI, the goal is to deliver a solution that people trust, use and that creates measurable value. The route map at the end of this guide shows how this happens across the three adoption paths (Adopt, Build and Enable), including the governance gates and evidence required at each stage.


### What it is and why it matters

Traditional software projects are usually built against fixed requirements and tested to confirm that the requirements have been met. AI projects are **more experimental**. Teams begin with hypotheses about what the system should achieve, evaluate performance against defined success measures, and improve the solution through testing and iteration.  

Important in any project, particularly involving AI, is the use of **evaluation**. This may show that a model, prompt, dataset or approach is not yet good enough. However, treat this as evidence, not failure. AI systems often require ongoing evaluation throughout development and whenever significant changes are made to models, prompts, data, workflows or user groups.

It is therefore helpful to view the AI project as two connected loops: build and run. 

- **Build:** Design, develop, test and evaluate the solution.
- **Run:** Operate, monitor, govern and improve the solution once in use.

The hand-off between build and run should be explicit, with clear ownership, controls and success criteria. Organisations should **use their existing delivery approaches**, such as agile, stage-gate, service management or a [service standard](https://www.gov.uk/service-manual/service-standard), and add AI-specific checks where appropriate rather than creating entirely separate processes.

### What is typically involved

The **common stages** for an AI project are set out below. The initial stages can be lightweight for a pilot, and the full table describes a system going live as a service.  

| Stage | Key AI activities | Gate evidence |
|---|---|---|
| Initiate and plan | Accountable owner and change lead; impact assessment and DPIA; inventory entry and risk classification; supplier checks | Impact assessment, risk log |
| Design, develop and train | Data preparation; written requirements for fairness, security and oversight; threat model; independent testing and model review; model card | Validation report, security assessment |
| Deploy | Pre-live assurance; security testing, with red teaming for higher-risk systems; user guidance; go/no-go against criteria agreed at the start | Go/no-go report |
| Operate and monitor | Monitoring for drift, bias and accuracy; incident handling; periodic review; a log of human overrides; a switch-off control | Monitoring and assurance reports |
| Decommission | Retirement plan; data deletion; inventory updated; lessons fed back | Closure record |

**Bought and enabled AI** requires the same discipline as built solutions. Before deployment, organisations should assess suppliers, covering areas such as data use, security, model updates and exit arrangements. Products should be securely configured, tested on real tasks, piloted with a small group, and then rolled out with appropriate training. Key evidence includes the supplier assessment, any required DPIA, configuration records and pilot results. After launch, organisations should monitor usage, incidents and supplier changes. New AI features delivered through product updates should be treated as service changes, with controls applied according to their level of risk.

Regardless of the type of project, the following principles may help guide activities as you run through the lifecycle stages:

- **Provide a fast path for pilots.** Use a lightweight process with clear limits, approved data, named ownership and defined exit criteria. Successful pilots should then move into the normal delivery process.
- **Start simple.** Choose the least complex solution that meets the need, escalating only when necessary from process changes and rules through to machine learning, generative AI, RAG, fine-tuning or agents.
- **Evaluate systematically.** Use repeatable tests (evaluations or **evals**) based on real work, with predefined success criteria that are rerun whenever significant changes are made.
- **Assess suppliers carefully.** Review data handling, security, model changes, incident management and exit arrangements. Accountability remains with the organisation.
- **Test security continuously.** Validate systems before release and whenever models, prompts, data sources or controls change.
- **Assign ownership at every hand-off.** Ensure accountability is clear as systems move between teams, stages and operational ownership.


### What success looks like

Success is shown with evidence and not asserted. Targets for the characteristics that matter most, and pass marks, should be agreed before the build, and measured at three points: before release, during the pilot and rollout, and in live monitoring. Four things are worth measuring together.

| Measure | What it covers |
|---|---|
| **Use** | The share of eligible staff active each week or month, and how many return after a few weeks. High use alone does not show that work has changed |
| **Quality** | Accuracy, citation correctness and hallucination rate, measured on the evaluation set |
| **Outcomes** | What the time saved was used for, measured against a baseline, plus net benefit and cost per outcome |
| **Risk** | Red-team results, data exposure incidents, bias and guardrail behaviour |

Keep in mind that a successful pilot is not the same as successful adoption. Benefits are realised only when the associated processes, roles and behaviours change and are sustained over time. After rollout, the **benefit owner** should review performance against the original baseline and decide whether to scale, adapt or retire the solution.

The project should be supported by documentation that tracks decisions made and actions taken - this is a key part of creating an audit trail and supporting compliance activities. In addition, before go-live, organisations should also assemble evidence covering risk assessments, system design, testing, security, oversight and monitoring arrangements, and review this whenever the model, data, use case or operating context changes. Critical unresolved risks should block release or scale regardless of other benefits.

### Common challenges and practical steps

| Challenge | Practical step |
|---|---|
| Uncertainty about whether the system will reach the quality needed | Run a short, time-boxed discovery on the riskiest questions first, give estimates as ranges, and agree stop criteria at the start |
| AI work is missing from the plan | Record data preparation, evaluation sets and assessments as owned items in the delivery tools already in use |
| A poor handover from project to service (Pattern 7 in Section 4) | Treat it as a deliverable: name a service owner, write a runbook, add AI incident categories, and put changes to the model, prompts and data under change control |
| A pilot is treated as a product | Pilots often lack security, testing, monitoring and support. Make the move to production a gate, with a named owner for each item that must be rebuilt |
| Trade-offs between characteristics | No system maximises every one. Accuracy can reduce explainability, stricter safeguards can block legitimate use, and bias testing can need data that privacy principles discourage collecting. Decide which matter most, record each trade-off, and have the accountable owner accept the residual position |

### Key takeaways

- Attach AI checks to the lifecycle that already exists.
- Require evidence at each gate, and set pass marks before testing.
- Measure use, quality, outcomes and risk together, and treat unresolved critical risk as a block.

**In a smaller organisation:** use three stages. **Plan:** define the problem, check the data, name an owner and agree what success and stopping look like. **Build and test:** try the tool on real, low-stakes work with the people who will use it. **Use and monitor:** go live with a small group, check in after two weeks, then monthly.

---

## 13. Bringing it together: journey, operating model and scaling

The areas in Part 2 are not completed one after another and then finished. In practice, organisations build them up over time. The framework shows the parts of AI adoption, but it does not show how those parts typically come together. Organisations rarely develop every capability at once; they usually begin by setting direction and putting basic governance and controls in place. They then prove value through a small number of use cases, before scaling what works and embedding it into everyday ways of working.

### The adoption journey

The essentials above are the start of a **longer journey**. Figure 2 illustrates one example of how it expands, and shows which sections of this guide cover each stage. The order and timing differ between organisations, depending on their goals, existing capabilities and constraints. The readiness assessment in Section 6 helps identify where to begin. The **route map** at the back of this guide sets out the same steps visually, one project at a time

![An example adoption journey in three overlapping phases (Foundations, Scale and Embed), with five rows of activity, a gate at the end of each phase and a repeating cycle of reassessing readiness and reviewing the strategy. Each cell names the sections that cover it.](/images/delivery-adoption-journey-new-short.svg)

### Getting started

Organisations of any size can start with the same foundations. For smaller organisations, the seven steps below may be sufficient. Larger organisations can use them as a starting point before expanding to the full framework when operating multiple AI systems, using AI in high-stakes decisions, needing to provide formal assurance, or beginning to develop their own models.

| Step | What to establish | Section |
|---|---|---|
| **Strategy** | A one-page direction first, developed into an approved AI strategy and roadmap as use cases are identified | 5 |
| **Accountability** | A named AI lead with decision-making authority | 11 |
| **Visibility** | An inventory of AI systems and tools, a note of the laws, regulators and sector guidance that apply, and a review of the risk, governance and data governance arrangements already in place | 10, 11 |
| **Rules** | An AI policy and a small set of AI principles | 7, 11 |
| **People** | Basic AI training and a nominated champion | 7, 8 |
| **Opportunities** | Prioritised use cases with owners and baselines | 5 |
| **Delivery** | A simple process for assessing, testing and monitoring AI use | 12 |

These are the main steps and not every activity, and the order can vary: steps can overlap, and one that is already done can be checked and skipped. The checklist in Section 14 lists the others.

### The AI operating model

An **AI operating model** defines how AI is managed day-to-day, including roles, decision-making, delivery processes, supporting controls, and performance measurement. Rather than introducing a separate structure, this guide extends existing organisational processes to create an AI operating model. Documentation records the model, but the operating model itself is the people, processes and governance that put those documents into practice.

The operating model connects the full AI lifecycle, from strategy and prioritisation through delivery and operation to review and improvement. Figure 3 shows one illustrative way that the parts of an operating model connect with the five areas in the right-hand box representing supporting capabilities that apply throughout. The approach should be **proportionate**, with lower-risk uses requiring less evidence and oversight than higher-risk systems.

![An illustrative AI operating model: seven stages from strategy and direction to review and improve, with a feedback loop to the start, and five areas that apply at every stage.](/images/delivery-operating-model.svg)

The AI adoption journey is usually consistent across organisations, but the level of formality increases as maturity grows. Early stages (Foundations) rely on lightweight structures, such as a working group, an idea intake process and a fast path for pilots (Sections 11 and 12). As adoption scales, organisations introduce clearer governance, risk tiers, decision rights and portfolio oversight. At higher levels of maturity (Embed), the operating model is reviewed regularly and refined based on outcomes.

A practical starting point is to map existing delivery, risk, security, procurement, data protection and change processes to the AI lifecycle (Section 12), then test and improve them using real projects. Governance comes early because staff often use AI tools before any strategy exists, so the risk is present from the start. Where to start depends on current levels of AI use:

- **Little or no AI use:** Establish the seven foundations, in whatever order suits the organisation.
- **Informal AI use already underway:** Start with an AI inventory and policy to understand and govern existing use.
- **Pilots that do not scale:** Review pilots against their intended benefits and strengthen governance and operating model arrangements.

The "Start here" actions in the checklist (Section 14) provide a practical entry point for each area.

### Scaling: from pilots to business as usual

A pilot shows that something can work. Scaling is the move from pilot to business as usual: the system goes into production, is run and supported by the teams that will keep it running, follows the organisation's own ways of working, and delivers reliably, at an acceptable cost, for many users, under clear ownership. It goes beyond simply running more pilots.

**How AI work is organised.** As AI spreads beyond an initial team, organisations must decide how AI capabilities are organised and how they connect to the business. Three patterns are common:

| Pattern | What it is | Main trade-off |
|---|---|---|
| Centre of excellence | Shared standards held by one central team | A queue for the centre's time |
| Hub-and-spoke | The hub sets standards and the units own delivery | Often the next step from a central team |
| Embedded in business units | AI sits close to the work | Duplicated effort and uneven controls |

Two other options are **product- or project-aligned teams** (e.g. squads), which give end-to-end ownership of each product but need mature product management, and a **shared platform**, which gives common guardrails and cost visibility but is slow if the platform becomes a gate. The options can be combined. Choose and document the structure deliberately as part of the operating model. The [WEF toolkit](https://www3.weforum.org/docs/WEF_Empowering_AI_Leadership_2022.pdf) also covers who the AI leader should report to.

**Ownership and the portfolio.** Scaling often stalls when ownership becomes unclear once a project moves into operational use. Name a **business owner**, responsible for outcomes and for the decision to continue, change or stop; an **AI product owner** for the use case across its lifecycle; a **system owner** for evaluation, monitoring and change control; a **platform team** for shared tooling and unit cost; and an independent **risk reviewer**. One person may hold several roles, but the business owner and the risk reviewer should be different people to avoid conflicts.

Once there are several use cases, manage them as a **portfolio**. Each moves through five stages: idea, pilot, scaling, live and retired. Moving to scaling needs a measured baseline, a named benefit owner and a cost forecast. The AI working group reviews the portfolio regularly, e.g. each quarter, and decides whether each use case should continue, change or stop. Stopping is the right decision when there is no benefit owner, no benefit has been shown after an agreed period, the cost per outcome is above the value, or the risk cannot be controlled. When a use case stops, retire it properly by removing access and credentials, and record the reasons.

**Cost and the business case.** AI costs differ from traditional software costs because much of the spending increases with use. The core practices are to attribute every cost to a use case and an owner, set budgets and quotas with alerts, report costs to teams before charging them, as [FinOps for AI](https://www.finops.org/wg/finops-for-ai-overview/) recommends, use **cost per outcome** (a case resolved, a draft accepted) as the unit, and forecast before scaling, because a pilot with fifty users says little about five thousand. Before scaling, each use case needs a [business case](https://www.gov.uk/government/publications/business-case-guidance-for-projects-and-programmes) with a value hypothesis, a baseline, a range of estimates, a named benefit owner and the full cost of scaling. Net benefit is the value minus the licence and running cost and the cost of any harm or incidents. A personal productivity gain is not an organisational gain: saving a person twenty minutes a day creates value only if the time is used differently or the process changes.

---

## 14. The AI adoption checklist and typical documents

This checklist gathers the actions from every section, in the same order. Items marked "Start here" are worth doing first, in rough form. Items with a "Smaller organisation" note show how an organisation with no AI team can do the action in a lighter form (Section 13); items without one can usually wait until the triggers described in Section 13 apply. The checklist is a prompt for judgement: working through it improves the chances of successful adoption but does not guarantee it.

### Strategy and use cases

- [ ] **Start here: Write a short statement of direction.** Say why AI is being used, the first problems and what is out of scope, as part of the business strategy. *Smaller organisation: Write it as a one-page vision note.*
- [ ] **Name an executive sponsor for each priority initiative.** *Smaller organisation: Name one accountable owner, a real person and not "the team".*
- [ ] **Gather use cases through several channels.** Combine workshops, document review, frontline interviews and an open intake form.
- [ ] **Screen and score use cases on value and feasibility.** Score alone before discussing, and keep a "not now" list with reasons.
- [ ] **Decide build, buy or partner per use case.** Send every option, including buying, through governance. *Smaller organisation: Most use will be bought tools; record each one in the inventory.*
- [ ] **Set principles and a risk appetite that guide decisions.** Write "we will" and "we will not" boundaries. *Smaller organisation: Agree three to five plain statements with whoever leads the organisation.*

### Readiness

- [ ] **Start here: Assess readiness before committing to the roadmap.** Cover every pillar and agree whether the organisation builds AI, uses it, or both. *Smaller organisation: Do it informally: do we have the data, an owner and a tool that already does this safely?*
- [ ] **Score against evidence, not confidence.** Back high scores with a named document and take the lower score when unsure.
- [ ] **Fix the binding constraint first.** Target the weakest pillar, not the average.
- [ ] **Re-assess every six to twelve months.** Feed the results into the strategy.

### People

- [ ] **Start here: Publish an AI policy.** State the approved tools, what may go into them and which uses are prohibited. *Smaller organisation: Keep it to one page; it is the highest-value, lowest-cost item in the checklist.*
- [ ] **Divide literacy training into tiers by role.** Keep records of who was trained in what, and include affected people. *Smaller organisation: Give everyone one short briefing, alongside the AI policy.*
- [ ] **Confirm the Article 4 literacy duty.** Treat it as law where the EU AI Act applies and as good practice otherwise.
- [ ] **Build a network of peer champions.** *Smaller organisation: Nominate one champion.*
- [ ] **Equip line managers to coach their teams on AI use.** Include AI practices in team objectives. *Smaller organisation: Brief team leaders alongside the champion.*
- [ ] **Name a change lead for each project.** Keep the role separate from the technical lead.
- [ ] **Watch people work before designing the tool.** Frame each use case as the user's problem and map the journey.
- [ ] **Consult the people whose work will change.** Plan for work intensity, lost learning and entry-level roles. *Smaller organisation: Communicate plainly about what is changing and why, and invite people to say if something is not working.*
- [ ] **Design for calibrated trust.** Show sources, make override easy and place human review where it adds judgement.

### Responsible AI

- [ ] **Start here: Name an accountable executive and an AI working group.** Give them decision rights and a known escalation path. *Smaller organisation: Use one accountable owner with occasional leadership sign-off; a committee can wait.*
- [ ] **Start here: Start the AI inventory.** Include built, bought and embedded AI, each with an owner. *Smaller organisation: Use a spreadsheet, started with the first tool.*
- [ ] **Start here: Agree a short set of AI principles.** Use them, with an ethics review for higher-stakes cases, as a check before launch. *Smaller organisation: Write three to five statements and use the one-question check in Section 12.*
- [ ] **Keep a risk register against a stated risk appetite.** Record owners, mitigations and accepted residual risk. *Smaller organisation: Keep a one-page risk log, with one row per system, and review it quarterly.*
- [ ] **Define risk tiers and who approves at each.** Send high-risk uses to the accountable executive.
- [ ] **Extend existing functions to cover AI.** Bring AI into data protection, security, model review, procurement and audit.
- [ ] **Test that human review is meaningful.** Check that reviewers can overrule, and test the process with a deliberately poor output.
- [ ] **Choose a standard and keep a traceability matrix** linking each requirement to its evidence.

### Security and law

- [ ] **Start here: Classify each system's risk in writing.** Use the EU AI Act tiers, as law or as a benchmark, and record the rationale. *Smaller organisation: Do a written check against the four EU AI Act tiers, even informally.*
- [ ] **Start here: Complete a DPIA wherever processing personal data is likely to be high risk.** Consult the ICO first if a high risk cannot be mitigated. *Smaller organisation: This is a legal duty at any size.*
- [ ] **Check each system for an EU connection.** Revisit the three questions as use changes.
- [ ] **Map sector rules and track deadlines.** Record which regulators and dates apply.
- [ ] **Carry out threat modelling for each system and re-test after every change.** Red-team higher-risk systems.
- [ ] **Limit what agents can do.** Give them their own identity, least privilege, approval points and a tested kill switch.
- [ ] **Match tools to data sensitivity.** Approve per model and configuration, and re-check settings after releases.

### Delivery

- [ ] **Start here: Put a gate between pilot and production.** No pilot without success criteria, a baseline, a production owner and funding. *Smaller organisation: Three stages (plan, build and test, use and monitor), with success and stopping decided up front.*
- [ ] **Attach AI checks to the existing lifecycle.** Add evidence requirements to the gates already in place.
- [ ] **Define responsibilities and hand-offs.** Agree who does what at each stage, who runs models in production, and what must pass between teams (model, model card, interface, registry status).
- [ ] **Write trustworthiness requirements into the specification,** with thresholds set before build.
- [ ] **Build an eval set from real work.** Set pass marks before testing. *Smaller organisation: Try the tool on real but low-stakes examples, with the people who will use it.*
- [ ] **Test independently of the build team.** Cover fairness, security and interpretability as well as accuracy.
- [ ] **Ask suppliers for documented evidence.** Record who accepted any residual risk.
- [ ] **Choose the simplest approach that works.** Compare two or three models on cost per completed task.
- [ ] **Assemble the go-live evidence pack.** Decide at the start what it holds and who signs it.

### Operate and scale

- [ ] **Monitor live systems.** Track drift, bias, incidents and cost, with a control to switch off. *Smaller organisation: Go live with a small group, check in after two weeks, then monthly.*
- [ ] **Re-run evals when anything changes.** Treat a new model, prompt, data source or user group as a trigger.
- [ ] **Review the portfolio quarterly.** Decide continue, change or stop, and retire use cases with a record.
- [ ] **Attribute every cost to a use case and owner.** Forecast before scaling and measure cost per outcome.
- [ ] **Measure sustained use, changed ways of working and benefit against the baseline.** Say where any freed time goes.
- [ ] **Feed lessons back to the enterprise level.** Update strategy, readiness and governance from each project and incident.

### Typical documents

The actions above produce a set of documents. A mature organisation keeps them to show how AI is governed, and can produce them on request. The evidence pack in Section 12 draws on them. Some are kept once for the whole organisation, and others for each system. Most are existing documents adapted for AI; however, a few, such as the model card, are largely new.

| Document | What it records | Extends |
|---|---|---|
| **AI principles** | The guiding ethical principles that the organisation adopts for AI | Corporate values and code of conduct |
| **AI policy** | The organisation's commitments and rules for AI, owned by top management: approved tools, what may go into them and prohibited uses. A larger organisation may issue staff rules as a separate acceptable-use policy | Information security, data protection and IT acceptable-use policies |
| **AI inventory** | Every built, bought and embedded AI system, with an owner, its data and its risk tier | Asset register and record of processing |
| **Risk appetite statement and risk register** | How much risk the organisation accepts, and the risks for each system with owners | Enterprise risk appetite and risk register |
| **Training and competence record** | Who has been trained in what, and when | Existing training records |
| **Traceability matrix** | Each requirement linked to the evidence that satisfies it | Requirements traceability in delivery |
| **Risk classification** | The system's risk tier, for example under the EU AI Act, with the reasons | Existing risk rating, with EU AI Act tiers added |
| **Data protection impact assessment (DPIA)** | The risks to people from processing personal data, and how they are reduced | Existing DPIA process |
| **AI impact assessment** | Wider harms to people, society and the environment, including harms with no legal trigger | DPIA and equality impact assessment |
| **Supplier assessment** | Suppliers' answers on data use, security testing, notice of model changes and exit | Third-party risk review |
| **Model card** | Intended use, data, performance and known limitations | Largely new; sits beside the design document |
| **Evaluation report** | Results against the eval set and the pass marks | Test report, with AI-specific methods |
| **Security assessment** | The threat model, security testing and red-team findings, with fixes | Security testing and threat modelling |
| **Go/no-go report** | The evidence against the agreed criteria, the decision, and who accepted the residual risk | Release approval |
| **Monitoring and assurance reports** | Drift, bias, accuracy, incidents and the log of human overrides | Service monitoring and audit reports |
| **Incident log and corrective actions** | What went wrong, who was told and what changed | IT and security incident log |
| **Closure record** | Retirement of the system, deletion of data and lessons learned | Project closure and asset retirement |

---

## 15. Glossary of key terms

These working descriptions cover terms people often hear when AI is discussed, including some that this guide does not otherwise use. For fuller vocabularies, see [ISO/IEC 22989](https://www.iso.org/standard/74296.html) (AI concepts and terminology), [Article 3 of the EU AI Act](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-3) (legal definitions), [NIST, The Language of Trustworthy AI](https://airc.nist.gov/AI_RMF_Knowledge_Base/Glossary), the [UK Civil Service AI glossary](https://analysisfunction.civilservice.gov.uk/ai-hub/ai-glossary/) and the [UK Parliament POST glossary](https://post.parliament.uk/artificial-intelligence-ai-glossary/).

| Term | Meaning |
|---|---|
| **Bias** | A systematic skew in the data, the model or the way a system is used, which leads to unfair or inaccurate results for some people or cases. |
| **Copilot** | An AI assistant built into a tool that people already use. Also the name of a family of Microsoft products. |
| **Drift** | A change over time in the data, or in how inputs relate to outcomes, that makes a model less accurate. |
| **Foundation model** | A large model trained on broad data that can be adapted to many tasks. Large language models are the best-known kind. |
| **Hallucination** | Output that reads fluently and plausibly but is false or not supported by any source. |
| **Large language model (LLM)** | A model trained on very large amounts of text to predict and generate language. Most chatbots are built on one. |
| **Machine learning** | An approach in which a system learns patterns from data instead of following rules written by a person. |
| **Open-weight and open-source** | An open-weight model has its trained parameters published so that others can run it. Open-source usually also covers the code and training information. The terms are used loosely, so check the licence. |
| **Prompt and prompt engineering** | A prompt is the input given to a model, including instructions and supplied material. Prompt engineering is refining prompts to get reliable output. |
| **Token** | A unit of text, such as a word or part of one, that a model reads and writes. Usage and cost are measured in tokens. |
