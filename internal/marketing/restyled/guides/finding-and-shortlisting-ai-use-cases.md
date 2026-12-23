---
title: "Finding and shortlisting AI use cases"
section: guide
order: 13
summary: "A seven-stage process for gathering a wide set of candidate AI use cases and narrowing them to a shortlist the business can plan around."
status: in-review
owner: Paul Clough
updated: 2026-11-18
---

# Finding and shortlisting AI use cases
### From a long list of ideas to a shortlist the business can plan around

---

**Where to start.** If AI is already in use, use the intake form in Stage 3 to record existing systems as live, so that screening in Stage 5 and prioritisation in Stage 6 cover them. A small organisation may be able to reduce the process to one workshop and follow-up checks.

The *AI Strategy* chapter explains how to score use cases but not where they come from, and without a deliberate way of finding them the list tends to reflect the loudest voices or a favoured tool. This guide fills that gap with a seven-stage process that gathers ideas widely, then narrows them to a shortlist.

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

## Common uses of AI, for inspiration

People find it easier to spot opportunities when they can see where AI is already used. Share this list before the workshops in stage 2 and use it as a source of ideas, not a fixed list. Organisations most often use AI to inform decisions, to transform and automate business processes, to improve productivity and efficiency, and to support innovation and differentiation from competitors.

The uses fall into three approaches, each with a different kind of output:

| Approach | Output | Common use case | What it does |
|---|---|---|---|
| **Generative AI** creates new content from patterns in large datasets | New content (text, images, code) | Document drafting | Reports, briefs, proposals and emails |
| | | Code generation | Write, review and refactor code (reorganise it without changing what it does) |
| | | Knowledge Q&A | Answer questions over internal documents and data |
| | | Synthetic data | Generate artificial data that resembles real data, as labelled training sets |
| | | Translation and localisation | Real-time, context-aware language conversion |
| | | Creative asset production | Images, copy and marketing materials |
| **Predictive AI** forecasts future outcomes by finding patterns in historical data | Probability scores | Fraud and anomaly detection | Flag suspicious patterns in real time |
| | | Demand forecasting | Predict the volume needed across time horizons |
| | | Customer churn prediction | Identify at-risk customers before they leave |
| | | Predictive maintenance | Forecast equipment failure before it occurs |
| | | Risk and credit scoring | Assess the probability of default or an adverse event |
| | | Customer segmentation | Cluster customers by predicted behaviour |
| **Agentic AI** plans and executes multi-step tasks with minimal human input | Completed actions | Workflow orchestration (coordinating the steps, models and tools) | Execute multi-step processes end to end |
| | | Software development agents | Plan, write, test and deploy code autonomously |
| | | Customer service resolution | Resolve complex queries without human agents |
| | | IT and security operations | Monitor, detect and respond to incidents |
| | | Research and intelligence | Gather, synthesise and summarise information |
| | | HR and employee self-service | Handle queries, onboarding and scheduling |

The approach affects how you screen an idea. Generative uses are often Adopt or Enable ideas. Predictive uses usually need your own data and so are usually Build. Agentic uses act on other systems, so they need the most governance and the closest look at oversight (see *AI Foundations*, on agents and agentic AI).

**Where to find more examples.** Several organisations publish collections of real uses, which are useful for inspiration:

- Google Cloud, [real-world generative AI use cases from industry leaders](https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders), a catalogue of more than a thousand customer uses, grouped by industry and by customer, employee, creative, code, data and security agents.
- Microsoft, [AI-powered success: more than 1,000 stories of customer transformation and innovation](https://www.microsoft.com/en-us/microsoft-cloud/blog/2025/07/24/ai-powered-success-with-1000-stories-of-customer-transformation-and-innovation).
- UK Government, [AI Exemplars programme](https://www.gov.uk/guidance/ai-exemplars-programme), public-service uses that include tools to analyse consultation responses and to turn planning documents into data.
- McKinsey, [The state of AI](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai), an annual survey of which business functions use AI.
- Anthropic, [Economic Index](https://www.anthropic.com/research/anthropic-economic-index-january-2026-report), which tracks the tasks and occupations that people use Claude for.

**By function and role.** The approach view above is one way of looking at uses. *AI by function and role* offers two more views, with examples for functions such as HR, finance and security and for roles such as data analyst, data engineer, data scientist and software engineer. Share it alongside this list before the stage 2 workshops.

Treat vendor catalogues as inspiration and not as evidence. They show their own customers' uses, and the results quoted are usually reported by the customer or the supplier. Test any idea that you take from them against your own goals, data and screening criteria.

## Stage 1: Frame

The first stage sets direction before anything is collected, so that ideas tie to goals and everyone knows what to expect.

The timings and counts below are illustrative planning assumptions, not tested thresholds for a successful process. Adjust them to the organisation's size, access to contributors and risk.

- Turn the goals and value drivers from the direction-setting step (step 2) into 4 to 6 **idea lenses**, for example: grow revenue, reduce cost, improve customer or employee experience, reduce risk, make better decisions.
- Confirm the agreed **definition of AI and the scope**, so contributors know what counts.
- Set the **ground rules**: all ideas are welcome, nothing is committed, and every idea gets an answer.
- Fix a **collection window** of two to three weeks.

Output: lenses and ground rules, plus a short briefing note to send to contributors.

## Stage 2: Gather

The second stage collects ideas from several channels, so the list is broad and evidence-based.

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

- Write a **one-page profile** for each screened idea: value, cost, dependencies, complexity, data, risk tier and owner.
- **Score** each on value and feasibility, 1 to 5. Each person scores alone first, then the group discusses differences.
- Place each idea on the matrix (quick wins, strategic bets, defer, avoid).
- Apply the **build, buy or partner rule**.
- Check the shortlist as a **portfolio**: a mix of quick wins and strategic bets, a spread across functions and categories, and shared platforms and data.

Feasibility means something different for each category. For Adopt and Enable ideas it is mainly a matter of rollout and adoption effort, licensing cost and change management. For a Build idea it turns on data readiness, skills, build and run cost, and ownership.

Output: tiered shortlist.

## Stage 7: Hand off and keep the register up to date

The final stage hands the shortlist over for planning and keeps the long list useful for later rounds.

- The shortlist goes into the roadmap (step 5 of the strategy steps) and the strategy's use case portfolio (see *Writing the AI strategy document*).
- Keep the "not now" list with its reasons and a review date.
- **Feed back** to every contributor: what was chosen, what was not, and why.
- Keep the long list as a **use-case register**, refreshed quarterly. New ideas re-enter at stage 2, and "not now" ideas return when circumstances change (a new data source, a new tool feature, a changed priority).

Output: shortlist for the roadmap and a maintained register.

## Pitfalls

Each pitfall below has a remedy built into the process:

| Pitfall | What to do |
|---|---|
| Loud voices and senior opinion dominate | Silent idea writing first; balance with interviews and the intake form |
| Tool-led ideas ("we should use X for something") | Require a problem statement and a goal link |
| Only enthusiasts contribute | Interview sceptics and frontline staff; review documents and data |
| The long list quietly becomes a commitment | Say "inclusion is not approval" at the start and in feedback |
| Ideas with no owner | Gate 2 in screening |
| List goes stale | Quarterly refresh and a named register owner |
| Ranking ideas without looking at the whole | Portfolio check in stage 6 |
