---
title: "Finding and shortlisting AI use cases"
section: guide
order: 13
summary: "A seven-stage process for gathering a wide set of candidate AI use cases and narrowing them to a shortlist the business can plan around, with idea prompts by approach, task, function and role."
status: in-review
owner: Paul Clough
updated: 2026-11-18
---

# Finding and shortlisting AI use cases
### From a long list of ideas to a shortlist the business can plan around

---

**Where to start.** If AI is already in use, use the intake form in Stage 3 to record existing systems as live, so that screening in Stage 5 and prioritisation in Stage 6 cover them. A small organisation may be able to reduce the process to one workshop and follow-up checks.

The *AI Strategy* chapter explains how to score use cases but not where they come from, and without a deliberate way of finding them the list tends to reflect the loudest voices or a favoured tool. This guide fills that gap with a seven-stage process that gathers ideas widely, then narrows them to a shortlist. A closing section gives prompts for the idea-gathering workshops, organised by approach, task, function and role.

The process fits within the six strategy steps (*AI Strategy*, Section 3.4). Stages 1 to 5 correspond to step 3 ("Find use cases and take stock"), stage 6 is step 4 ("Detail and prioritise"), and stage 7 feeds step 5 ("Build the roadmap").

![From a long list of AI ideas to a shortlist](/images/use-case-process-flow.png)

## Principles

Five principles run through every stage:

- **Gather widely, screen quickly, prioritise carefully.** Do not judge ideas while collecting them, since screening comes later.
- **Link ideas to goals.** Ideas that start from a goal or pain point beat a list of "interesting AI things", because they arrive with a reason to pursue them.
- **Use more than one channel.** Workshops alone over-represent senior and enthusiastic voices.
- **Inclusion is not approval.** Say so at the start and again at the end, so that the long list does not quietly become a commitment.
- **Close the loop.** Tell contributors what happened to their ideas, including those that did not go forward.

## Typical volumes and timeline

The number of ideas falls sharply as they are merged, screened and scored, as Figure {{FIG:use-case-process-flow}} shows. There are 60 to 150 raw ideas, then 40 to 80 after merging duplicates, 20 to 30 after screening and a shortlist of 8 to 12 from scoring.

The process takes about three weeks, scaled to the size of the organisation. Week 1 covers framing, launching the intake form and starting interviews and document review. Workshops run in week 2, while the form closes, and week 3 is for consolidating, screening and handing over to prioritisation.

## The three categories

Not every AI idea means building something, and the work differs by route, so stage 4 labels every idea with one of three categories, which then shapes how it is screened and scored.

| | **Adopt** an assistant | **Enable** a feature | **Build** a solution |
|---|---|---|---|
| What it is | License and roll out an AI assistant people use directly | Turn on or add AI features inside software already owned | Custom-built AI solution (machine learning or generative AI) around your data and processes |
| Typical tools | General assistants such as Microsoft Copilot, ChatGPT Enterprise or Claude; coding assistants for developers | AI features in the CRM, marketing, finance, HR, collaboration, service desk and data platforms | Own models, pipelines, retrieval systems (which look up relevant passages in your documents for a model) and applications, built in-house or with a partner |
| Example use cases | Summarising documents and meetings, drafting and editing content, coding support, research and Q&A | Personalised customer messaging in the CRM, summarising support tickets, forecasting in the planning tool, natural-language queries over a data platform | Predicting customer churn or demand, a chatbot grounded in the organisation's knowledge base (it answers from that material), document processing tuned to its own forms, anomaly detection |
| Where the work sits | Licensing, rollout, training, acceptable-use rules | Switching on, configuration, permissions, supplier terms | Data, engineering, deployment, ownership and monitoring |

Some ideas could fit more than one category, and four rules help with these edge cases:

- If more than one category could meet an idea, label the idea with the simplest category that would work, and note the alternative, so screening can test whether the simple route is enough.
- A chatbot over your own documents may be an assistant with files attached (Adopt) rather than a custom build. The "where the work sits" row helps decide.
- An idea may start as Enable and become Build if the feature proves too limited. Record a possible upgrade path rather than relabelling.
- The build, buy or partner rule (*AI Strategy*, Section 3.3) treats Adopt and Enable as the two "buy" routes. Partner has no category of its own, so note it on a Build idea where a partner would build the solution.


## Stage 1: Frame

The first stage sets direction before anything is collected, so that ideas tie to goals and everyone knows what to expect.

The timings and counts below are illustrative planning assumptions, not tested thresholds for a successful process. Adjust them to the organisation's size, access to contributors and risk.

- Turn the goals and value drivers from the direction-setting step (step 2) into 4 to 6 **idea lenses**, for example: grow revenue, reduce cost, improve customer or employee experience, reduce risk, make better decisions.
- Confirm the agreed **definition of AI and the scope**, so contributors know what counts.
- Set the **ground rules**: all ideas are welcome, nothing is committed, and every idea gets an answer.
- Fix a **collection window** of two to three weeks.

Output: lenses and ground rules, plus a short briefing note to send to contributors.

## Stage 2: Gather

The second stage collects ideas from several channels, so the list is broad and evidence-based. Share the prompts in the final section of this chapter, "Prompts for gathering ideas", before the workshops.

| Channel | What it finds | How |
|---|---|---|
| **Workshops** (top-down) | Strategic, cross-functional ideas | 2 to 3 hours per function or value chain. Walk the process end to end, asking where people read, write, search, summarise, classify, forecast, decide or repeat work. Use capability prompts (generate, summarise, extract, classify, predict, recommend, automate). Start with silent individual idea writing. |
| **Document and data review** | Evidence-backed ideas | Review strategy documents, operating plans, risk registers, audit findings, complaints, helpdesk and ticket data, process maps, the transformation backlog, and past pilots or vendor proposals. Record each source. |
| **Pain-point interviews** | Candid, practical ideas | 30 minutes with function heads and frontline staff. Ask about the most repetitive, slow, error-prone or frustrating work, not "what AI do you want?" Appendix G, card 2, explains how to run an interview. |
| **Open intake form** (bottom-up) | Ideas from across the organisation, and shadow AI (AI tools that staff use without the organisation's approval) | Short form open to all staff for two weeks. Ask which AI tools people already use too; the answers feed the AI inventory. |

Two further sources add to these. The first is **embedded AI**: reviewing contracts, renewals and product roadmaps for software already owned is the main source of Enable ideas. The second is **external prompts**, such as peer examples, vendor reference cases and industry material, which serve as stimulus rather than as the list itself.

Output: raw ideas, each with its source.

### Suggested workshop agenda (about 2 hours 40 minutes)

This agenda suits one function, and it puts silent idea writing before discussion so that the loudest voices do not set the list.

| Time | Activity |
|---|---|
| 10 min | Welcome, goals, ground rules, what counts as AI |
| 15 min | Capability prompts: short examples of what AI can do today |
| 20 min | Map the function's main processes on a wall or board |
| 25 min | Silent idea writing, one idea per card, against the lenses |
| 30 min | Share and cluster ideas; add missing ones |
| 15 min | Break |
| 25 min | Add the problem behind each idea (who benefits, what data is involved) |
| 10 min | Dot vote on the ideas that matter most (for information, not a decision) |
| 10 min | Next steps and how feedback will be given |

## Stage 3: Capture

The third stage gives every idea the same shape with minimal effort, so ideas from different channels can be compared later. The template below takes about two minutes per idea.

| Field | Notes |
|---|---|
| Title | Short, in verb + object form |
| Description | One sentence |
| Process or function | Where the work happens today |
| Problem or opportunity | What is wrong or missing |
| Who benefits | Customers, staff, a function |
| Goal or lens supported | From stage 1 |
| Data likely involved | A guess is fine |
| Suggested category | Adopt, Enable, Build, or unsure |
| Source | Workshop, document, interview, form |
| Submitted by | Name or function |

Leave return-on-investment estimates to stage 6, when there are fewer ideas and more is known about each.

Output: consistent idea cards.

## Stage 4: Consolidate

With the ideas captured, the fourth stage turns raw submissions into one clean long list, in five steps.

1. **Merge duplicates.** Several teams will submit the same idea in different words. Record who submitted each: it shows demand and who could sponsor the idea.
2. **Rewrite** each idea as "verb + object + outcome", for example "Summarise customer calls to reduce after-call work".
3. **Group** into themes by function or value chain. Look for shared platforms (one document-search capability might serve five ideas).
4. **Label** each with a category (Adopt, Enable, Build) using the rules above.
5. **Park** ideas that are not AI (a process fix, a report, rules-based automation). Return them to the owner rather than discarding them.

Output: one consolidated long list, with a parking lot.

## Stage 5: Screen

Before any scoring, the fifth stage applies a fast pass/fail filter that removes ideas that are not ready, so scoring effort goes to the right ones. A small group (the sponsor, the AI lead, and one person each from IT, data and risk) spends minutes per idea.

Every idea passes through the same five gates:

1. **Linked to a stated goal?**
2. **Willing business owner?** Someone who will sponsor it and own the outcome.
3. **Is AI plausibly the right tool?**
4. **Is usable data likely to exist?**
5. **Any legal or ethical barrier?** Stop prohibited uses and escalate unresolved barriers. A high-risk classification is not itself a prohibition; it calls for assessment of the applicable obligations, controls and delivery capability.

Gates 3 to 5 differ by category, because an assistant, a feature and a custom build each raise different issues:

| Category | Is AI the right tool? | Data | Show-stoppers |
|---|---|---|---|
| **Adopt** | Does an approved tool already do this well enough? | Can people use it with the data they need, within acceptable-use rules? | Licensing cost at scale, data leaving the organisation, no approved tool |
| **Enable** | Does the feature exist today, not just on the supplier roadmap? | Where does the data go, and do supplier terms and region fit? | Supplier terms, feature missing from the licence held, extra cost |
| **Build** | Is a custom solution justified over a bought one? | Does the data exist, and is it good enough and accessible? | No team to build and run it, regulatory or risk tier, unclear ownership |

Ideas that fail a gate go to a **"not now" list with the reason recorded**, so contributors see that their idea was considered and the next review has the reason. Ideas that pass move on, ideally 20 to 30 of them.

Output: screened list and "not now" list with reasons.

## Stage 6: Prioritise

The sixth stage chooses the shortlist. It is step 4 of the strategy steps ("Detail and prioritise"), and it uses the value/feasibility matrix (*AI Strategy*, Section 3.1a).

- Write a **one-page profile** for each screened idea, using the template below. The profile is also the paper that the approval body reviews at gate G1 (confirm scope and risk tier, in *Project lifecycle*), and its entries are carried into the use-case register.
- **Score** each on value and feasibility, 1 to 5. Each person scores alone first, then the group discusses differences.
- Place each idea on the matrix (quick wins, strategic bets, defer, avoid).
- Apply the **build, buy or partner rule**.
- Check the shortlist as a **portfolio**: a mix of quick wins and strategic bets, a spread across functions and categories, and shared platforms and data.

| Section | What to record |
|---|---|
| Problem and owner | The problem or opportunity in one or two sentences, the business owner who will sponsor it and the people affected |
| Type of AI and category | Generative, predictive or agentic, and Adopt, Enable or Build. Agentic uses need the closest look at oversight |
| Data needed | Each dataset, who owns it, its sensitivity tier, whether it includes personal data and the lawful basis, and whether it exists and is accessible today |
| Risks and risk tier | The main risks (for example inaccurate output, bias, privacy, security, supplier dependence), the proposed risk tier, any EU AI Act or sector classification, and the human oversight proposed |
| Value | The measure that will show benefit (for example handling time, accuracy, throughput or risk reduced), its baseline, and an estimated range with the assumptions behind it. State what cannot yet be estimated |
| Cost and effort | Build or licence cost, run cost, skills needed and the main dependencies |
| Decision requested | What the approval body is asked to decide (for example proceed to a pilot), the conditions, and the date for review |

The profile is a prompt for judgement. A completed template does not show that the idea is sound, and estimates made at this stage are usually uncertain, so state them as ranges.

Feasibility means something different for each category. For Adopt and Enable ideas it is mainly a matter of rollout and adoption effort, licensing cost and change management. For a Build idea it turns on data readiness, skills, build and run cost, and ownership.

Output: tiered shortlist.

## Stage 7: Hand off and keep the register up to date

The final stage hands the shortlist over for planning and keeps the long list useful for later rounds.

- The shortlist goes into the roadmap (step 5 of the strategy steps) and the strategy's use case portfolio (see *Writing the AI strategy document*).
- Keep the "not now" list with its reasons and a review date.
- **Feed back** to every contributor: what was chosen, what was not, and why.
- Keep the long list as a **use-case register**, refreshed quarterly. New ideas re-enter at stage 2, and "not now" ideas return when circumstances change (a new data source, a new tool feature, a changed priority).

Output: shortlist for the roadmap and a maintained register.

## Prompts for gathering ideas

Most lists of AI use cases are organised by technology or by industry. People, however, think in terms of their own job, and it is easier to spot an opportunity when one can see what colleagues in the same function or role already use AI for. This section gives four views: by approach, by task, by function and by role. Share it before the Stage 2 workshops and use it as a source of ideas, not a fixed list.

The views start from **tasks** and not from tools. A function or a job title is a set of tasks, and AI assists tasks. Nearly every function has some tasks that involve drafting, summarising, searching, checking or analysing, so an assistant can be useful in most of them. This is a statement of what is possible and not of what is certain to deliver value. Value varies by task, by person and by how the work is redesigned around the tool (see the evidence in *Why AI adoption succeeds and fails*).

### By approach

Organisations most often use AI to inform decisions, to automate business processes, to improve productivity and efficiency, and to support innovation. The uses fall into three approaches, each with a different kind of output:

- **Generative AI** creates new content (text, images, code) from patterns in large data sets. Examples are drafting documents, generating and reviewing code, answering questions over internal documents, translation, synthetic data and creative assets.
- **Predictive AI** forecasts outcomes from patterns in historical data and produces probability scores. Examples are fraud and anomaly detection, demand forecasting, churn prediction, predictive maintenance, risk and credit scoring and customer segmentation.
- **Agentic AI** plans and carries out multi-step tasks with little human input and produces completed actions. Examples are workflow orchestration, software development agents, customer service resolution, IT and security operations, research and employee self-service.

The approach affects how an idea is screened. Generative uses are often Adopt or Enable ideas. Predictive uses usually need the organisation's own data and so are usually Build. Agentic uses act on other systems, so they need the most governance and the closest look at oversight (see *AI Foundations*, on agents and agentic AI).

### Tasks that AI can assist

Ten kinds of task account for most of the examples in this section. The table describes each by what the work is, and gives the category (Adopt, Enable or Build, defined in "The three categories" earlier in this chapter) that usually supplies the capability.

| Task | What the work looks like | Usual category |
|---|---|---|
| **Draft** | Write a first version of a document, message, policy or report for a person to edit | Adopt |
| **Summarise** | Condense meetings, threads, documents or cases into the points that matter | Adopt or Enable |
| **Find and answer** | Search internal knowledge and answer questions with sources | Adopt, Enable or Build |
| **Analyse and explain data** | Query, explore and describe data, and explain what it shows | Adopt or Enable |
| **Write and review code** | Write, explain, test, document and review code, queries and configuration | Adopt |
| **Check against a standard** | Compare a document, design or contract with a policy, rule or template and flag gaps | Adopt or Build |
| **Classify and triage** | Sort incoming items such as tickets, requests, alerts or applications and route them | Enable or Build |
| **Transform** | Translate, reformat, migrate or convert content from one form to another | Adopt |
| **Predict** | Forecast demand, churn, failure or risk from historical data | Build |
| **Act across systems** | Carry out a multi-step process with access to other systems (agentic AI) | Enable or Build |

The first eight are mainly generative and are the most accessible to a general assistant. Prediction usually needs the organisation's own data and so tends to be a Build. Acting across systems needs the most governance, because the system does things and does not only suggest them (see *AI Foundations*, on agents).

### By function

The table gives a few examples for each function, the category that usually fits, and the main thing to check. It is a prompt for ideas and not a complete list. The "watch for" column refers to material elsewhere in the guide.

| Function | Tasks AI can assist | Usual category | Watch for |
|---|---|---|---|
| **HR and people** | Draft job descriptions and policies; answer employee questions from the handbook; summarise survey comments; plan learning content | Adopt or Enable | Some recruitment, monitoring and performance-evaluation uses may be high-risk under the EU AI Act, depending on purpose and scope; personnel records are red-tier data, the most sensitive tier of regulated or personal data (*AI Regulation: EU & UK Focus*; *Data and model sovereignty*) |
| **Finance** | Summarise variances and commentary; reconcile and flag anomalies; forecast cash and demand; draft board and investor papers | Enable or Build | Wrong numbers stated confidently; audit trail for anything that reaches reporting |
| **Legal** | Compare contracts with a playbook; summarise long documents; draft and review clauses; track obligations | Adopt or Build | Confidentiality and privilege; professional duties remain with the lawyer; fabricated citations |
| **Marketing and sales** | Draft and adapt copy; personalise messages; summarise accounts and calls; score and route leads | Adopt or Enable | Brand and claims accuracy; consent and personal data; disclosure of AI-generated content |
| **Customer service** | Summarise cases; suggest replies; classify and route requests; resolve routine queries | Enable or Build | Incorrect answers given to customers; an easy route to a person; automated decisions about individuals |
| **Procurement** | Compare supplier responses to criteria; summarise contracts; draft requirements; flag renewal dates | Adopt or Enable | Fair and consistent treatment of bidders; confidentiality of bids |
| **IT and operations** | Triage tickets; draft runbooks and knowledge articles; summarise incidents; predict failures and capacity needs | Enable or Build | Agents with broad access; changes made without review (*Securing AI systems: the language and the checks*) |
| **Security** | Triage alerts; summarise and enrich threat intelligence; draft detection rules and reports; support threat modelling | Enable or Adopt | Sensitive telemetry sent to external services; attackers also use AI (*Securing AI systems: the language and the checks*) |
| **Architecture** | Compare options against stated criteria; draft decision records and diagrams; check designs against standards; explain legacy systems | Adopt | Plausible but wrong design advice; the architect remains accountable for the decision |
| **Delivery and project management** | Draft plans, status reports and risk logs; summarise meetings and actions; estimate from past projects; track dependencies | Adopt or Enable | Invented progress or commitments; treating a draft plan as agreed |

### By role

A role view is narrower than a function view, because the risks differ sharply between roles in the same function. For each role below we give the tasks AI can assist and the checks that matter most. A role entry is not a statement of what a person must do, and one person often holds several roles.

#### Data roles

Data work has two features that make it a good fit for assistants and a hazardous one. Much of it is writing code and queries, which assistants do well. Its outputs, though, are numbers and models that other people trust, so a plausible but wrong result can spread widely before anyone notices it.

| Role | Tasks AI can assist | What to check |
|---|---|---|
| **Data analyst** | Write and explain SQL; explore a dataset and suggest cuts; draft the narrative around a chart; document metrics and definitions; answer routine questions through natural-language queries | Re-run the query and reconcile the number against a known figure; confirm the definition of each metric; do not paste sensitive or personal data into a tool without a residency and retention commitment (a supplier promise on where data is stored and how long it is kept) |
| **Data engineer** | Write and refactor pipeline code; generate tests and data-quality checks; draft documentation and lineage notes (records of where data came from and how it changed); migrate code between platforms; diagnose failed jobs | Invented table or column names; credentials and keys in prompts; changes to production without review and a test run |
| **Data scientist** | Draft feature and experiment code; review the literature; suggest model approaches and baselines; write model cards (short documents on a model's use, data and limits) and documentation; generate synthetic test data | Leakage between training and test data (test data the model has already seen, which inflates results); weak evaluation of the result (*Evaluating AI systems: from tests to evals*); documentation that states more than was tested |
| **Analytics or BI developer** | Build and tidy dashboards and semantic models (shared definitions of business measures and how tables relate); translate requirements into queries; write user guidance | Two tools giving different answers to the same question; metric definitions that change without notice |

#### Other roles

| Role | Tasks AI can assist | What to check |
|---|---|---|
| **Software engineer** | Write, explain, test and review code; generate documentation; investigate bugs; migrate between languages or frameworks | Insecure or unlicensed code; tests that only confirm what the code does; evidence on speed is mixed (see below) |
| **Solution architect** | Compare options against criteria; draft decision records and diagrams; check a design against standards; summarise a legacy estate | Options that ignore a constraint the assistant was not told; decisions the architect cannot defend unaided |
| **Security analyst** | Triage alerts; summarise incidents; draft detection logic and playbooks; support threat modelling | False reassurance from a missed alert; telemetry leaving the organisation |
| **Project or delivery manager** | Draft plans, reports and risk logs; summarise meetings; track actions; estimate from earlier projects | Invented status; plans that look complete and have not been tested with the team |
| **Team leader or manager** | Prepare for one-to-ones; draft feedback and role descriptions; summarise team input | Decisions about people made on AI output alone; personal data about staff |

On software engineering, the evidence is not one-sided. A randomised trial of experienced open-source developers working on their own repositories found that, with early-2025 AI tools, they took 19% longer to complete tasks, although they expected to be faster (Becker et al., 2025). Other studies report gains, especially for less experienced staff and for routine work. The lesson is to measure the effect on one's own work and not to assume it.

### Using the prompts

1. **In the workshops.** Share the relevant function and role tables before Stage 2, and ask each contributor to mark the tasks in their own week that fit. Treat the entries as prompts and not as a menu.
2. **When labelling.** Label each idea Adopt, Enable or Build, using the "usual category" column as a starting point only. The simplest category that would work is the right default.
3. **When screening.** Carry the "watch for" and "what to check" points into the Stage 5 gates, and into acceptable-use rules and role-specific training (*AI Literacy*, Section 3.1).
4. **When measuring.** Choose the task as the unit of measurement, for instance time to first draft or rework rate, and compare against a baseline taken before the tool arrived (*Scaling AI: operating model, portfolio and cost*).

Using these tables does not guarantee that an idea will succeed, and they omit many tasks. They improve the chances of finding good candidates and of spotting the risks early. Judgement about the specific task, data and person remains necessary.

### Where to find more examples

Several organisations publish collections of real uses:

- Google Cloud, [real-world generative AI use cases from industry leaders](https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders), a catalogue of more than a thousand customer uses, grouped by industry and by customer, employee, creative, code, data and security agents.
- Microsoft, [AI-powered success: more than 1,000 stories of customer transformation and innovation](https://www.microsoft.com/en-us/microsoft-cloud/blog/2025/07/24/ai-powered-success-with-1000-stories-of-customer-transformation-and-innovation).
- UK Government, [AI Exemplars programme](https://www.gov.uk/guidance/ai-exemplars-programme), public-service uses that include tools to analyse consultation responses and to turn planning documents into data.
- McKinsey, [The state of AI](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai), an annual survey of which business functions use AI.
- Anthropic, [Economic Index](https://www.anthropic.com/research/anthropic-economic-index-january-2026-report), which tracks the tasks and occupations that people use Claude for.

Treat vendor catalogues as inspiration and not as evidence. They show their own customers' uses, and the results quoted are usually reported by the customer or the supplier. Test any idea that you take from them against your own goals, data and screening criteria.

## References

Becker, J., Rush, N., Barnes, E., & Rein, D. (2025). *Measuring the impact of early-2025 AI on experienced open-source developer productivity*. METR. [https://arxiv.org/abs/2507.09089](https://arxiv.org/abs/2507.09089)
