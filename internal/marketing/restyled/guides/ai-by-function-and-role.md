---
title: "AI by function and role"
section: guide
order: 22
summary: "Where AI can assist the tasks that make up each business function and job role, from HR and finance to data engineers and architects, and what to check before relying on it."
status: in-review
owner: Paul Clough
updated: 2026-11-18
---

# AI by function and role
### Where AI can assist, organised by task and job role

---

**Where to start.** If you are new to AI, start with the Draft and Summarise tasks in the table below. If you already use AI, use the "Watch for" and "What to check" columns to review what you run.

Most lists of AI use cases are organised by technology or by industry. People, however, think in terms of their own job, and it is easier to spot an opportunity when one can see what colleagues in the same function or role already use AI for. This guide offers that view. It is a companion to *Finding and shortlisting AI use cases* and can be shared before the idea-gathering workshops in stage 2.

The guide starts from **tasks** and not from tools. A function or a job title is a set of tasks, and AI assists tasks. Nearly every function has some tasks that involve drafting, summarising, searching, checking or analysing, so an assistant can be useful in most of them. This is a statement of what is possible and not of what is certain to deliver value. Value varies by task, by person and by how the work is redesigned around the tool (see the evidence in *Why AI adoption succeeds and fails*).

## Tasks that AI assists

Ten kinds of task account for most of the examples in this guide. Each is described by what the work is, with the usual way of getting the capability from the Adopt, Enable or Build routes in *Finding and shortlisting AI use cases*.

| Task | What the work looks like | Usual route |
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

In the Usual route column, Adopt means use a ready-made tool, Enable means configure or connect one, and Build means develop your own.

The first eight are mainly generative and are the most accessible to a general assistant. Prediction usually needs the organisation's own data and so tends to be a Build. Acting across systems needs the most governance, because the system does things and does not only suggest them (see *AI Foundations*, on agents).

## By function

The table gives a few examples for each function, the route that usually fits, and the main thing to check. It is a prompt for ideas and not a complete list. The "watch for" column refers to material elsewhere in the guide.

| Function | Tasks AI can assist | Usual route | Watch for |
|---|---|---|---|
| **HR and people** | Draft job descriptions and policies; answer employee questions from the handbook; summarise survey comments; plan learning content | Adopt or Enable | Some recruitment, monitoring and performance-evaluation uses may be high-risk under the EU AI Act, depending on purpose and scope; personnel records are red-tier data, the most sensitive tier of regulated or personal data (*Regulation*; *Data and model sovereignty*) |
| **Finance** | Summarise variances and commentary; reconcile and flag anomalies; forecast cash and demand; draft board and investor papers | Enable or Build | Wrong numbers stated confidently; audit trail for anything that reaches reporting |
| **Legal** | Compare contracts with a playbook; summarise long documents; draft and review clauses; track obligations | Adopt or Build | Confidentiality and privilege; professional duties remain with the lawyer; fabricated citations |
| **Marketing and sales** | Draft and adapt copy; personalise messages; summarise accounts and calls; score and route leads | Adopt or Enable | Brand and claims accuracy; consent and personal data; disclosure of AI-generated content |
| **Customer service** | Summarise cases; suggest replies; classify and route requests; resolve routine queries | Enable or Build | Incorrect answers given to customers; an easy route to a person; automated decisions about individuals |
| **Procurement** | Compare supplier responses to criteria; summarise contracts; draft requirements; flag renewal dates | Adopt or Enable | Fair and consistent treatment of bidders; confidentiality of bids |
| **IT and operations** | Triage tickets; draft runbooks and knowledge articles; summarise incidents; predict failures and capacity needs | Enable or Build | Agents with broad access; changes made without review (*Securing AI systems*) |
| **Security** | Triage alerts; summarise and enrich threat intelligence; draft detection rules and reports; support threat modelling | Enable or Adopt | Sensitive telemetry sent to external services; attackers also use AI (*Securing AI systems*) |
| **Architecture** | Compare options against stated criteria; draft decision records and diagrams; check designs against standards; explain legacy systems | Adopt | Plausible but wrong design advice; the architect remains accountable for the decision |
| **Delivery and project management** | Draft plans, status reports and risk logs; summarise meetings and actions; estimate from past projects; track dependencies | Adopt or Enable | Invented progress or commitments; treating a draft plan as agreed |

## By role

A role view is narrower than a function view, because the risks differ sharply between roles in the same function. For each role below we give the tasks AI can assist and the checks that matter most. A role entry is not a statement of what a person must do, and one person often holds several roles.

### Data roles

Data work has two features that make it a good fit for assistants and a hazardous one. Much of it is writing code and queries, which assistants do well. Its outputs, though, are numbers and models that other people trust, so a plausible but wrong result can spread widely before anyone notices it.

| Role | Tasks AI can assist | What to check |
|---|---|---|
| **Data analyst** | Write and explain SQL; explore a dataset and suggest cuts; draft the narrative around a chart; document metrics and definitions; answer routine questions through natural-language queries | Re-run the query and reconcile the number against a known figure; confirm the definition of each metric; do not paste sensitive or personal data into a tool without a residency and retention commitment (a supplier promise on where data is stored and how long it is kept) |
| **Data engineer** | Write and refactor pipeline code; generate tests and data-quality checks; draft documentation and lineage notes (records of where data came from and how it changed); migrate code between platforms; diagnose failed jobs | Invented table or column names; credentials and keys in prompts; changes to production without review and a test run |
| **Data scientist** | Draft feature and experiment code; review the literature; suggest model approaches and baselines; write model cards (short documents on a model's use, data and limits) and documentation; generate synthetic test data | Leakage between training and test data (test data the model has already seen, which inflates results); weak evaluation of the result (*Evaluating AI systems: from tests to evals*); documentation that states more than was tested |
| **Analytics or BI developer** | Build and tidy dashboards and semantic models (shared definitions of business measures and how tables relate); translate requirements into queries; write user guidance | Two tools giving different answers to the same question; metric definitions that change without notice |

### Other roles

| Role | Tasks AI can assist | What to check |
|---|---|---|
| **Software engineer** | Write, explain, test and review code; generate documentation; investigate bugs; migrate between languages or frameworks | Insecure or unlicensed code; tests that only confirm what the code does; evidence on speed is mixed (see below) |
| **Solution architect** | Compare options against criteria; draft decision records and diagrams; check a design against standards; summarise a legacy estate | Options that ignore a constraint the assistant was not told; decisions the architect cannot defend unaided |
| **Security analyst** | Triage alerts; summarise incidents; draft detection logic and playbooks; support threat modelling | False reassurance from a missed alert; telemetry leaving the organisation |
| **Project or delivery manager** | Draft plans, reports and risk logs; summarise meetings; track actions; estimate from earlier projects | Invented status; plans that look complete and have not been tested with the team |
| **Team leader or manager** | Prepare for one-to-ones; draft feedback and role descriptions; summarise team input | Decisions about people made on AI output alone; personal data about staff |

On software engineering, the evidence is not one-sided. A randomised trial of experienced open-source developers working on their own repositories found that, with early-2025 AI tools, they took 19% longer to complete tasks, although they expected to be faster (Becker et al., 2025). Other studies report gains, especially for less experienced staff and for routine work. The lesson is to measure the effect on one's own work and not to assume it.

## How to use this guide

1. **In the workshops.** Share the relevant function and role tables before stage 2 of *Finding and shortlisting AI use cases*, and ask each contributor to mark the tasks in their own week that fit. Treat the entries as prompts and not as a menu.
2. **When labelling.** Label each idea Adopt, Enable or Build, using the "usual route" column as a starting point only. The simplest route that would work is the right default.
3. **When screening.** Carry the "watch for" and "what to check" points into the screening gates, and into acceptable-use rules and role-specific training (*AI Literacy*, Section 3.1).
4. **When measuring.** Choose the task as the unit of measurement, for instance time to first draft or rework rate, and compare against a baseline taken before the tool arrived (*Scaling AI: operating model, portfolio and cost*).

Using these tables does not guarantee that an idea will succeed, and they omit many tasks. They improve the chances of finding good candidates and of spotting the risks early. Judgement about the specific task, data and person remains necessary.

## Where to find more

- Anthropic, [Economic Index](https://www.anthropic.com/research/anthropic-economic-index-january-2026-report), which tracks the tasks and occupations for which people use Claude.
- McKinsey, [The state of AI](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai), an annual survey of the business functions that use AI.
- UK Government, [AI Exemplars programme](https://www.gov.uk/guidance/ai-exemplars-programme), public-service examples.

Becker, J., Rush, N., Barnes, E., & Rein, D. (2025). *Measuring the impact of early-2025 AI on experienced open-source developer productivity*. METR. [https://arxiv.org/abs/2507.09089](https://arxiv.org/abs/2507.09089)
