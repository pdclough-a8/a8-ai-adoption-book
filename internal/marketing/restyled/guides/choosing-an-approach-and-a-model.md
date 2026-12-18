---
title: "Choosing an approach and a model"
section: guide
order: 21
summary: "How to pick the simplest approach that solves the problem, then choose a model with governance gates, a shortlist, side-by-side tests on your own tasks and cost measured per completed task."
status: in-review
owner: Paul Clough
updated: 2026-11-18
---

# Choosing an approach and a model
### Start with the simplest approach that works, then choose the model on your own evidence

---

**Where to start.** If you already run something, use "A short checklist" to challenge the rung of the ladder that you are on now.

Most organisations choose tools and approaches far more often than they choose raw models. They switch on an assistant, buy software with AI inside, or call a model through an API from a service that they build. Even so, the model underneath shapes quality, cost, risk and where data goes, so choosing it is an adoption and cost decision as well as a technical one. *Deploying and using AI you did not build* covers roles, vendor terms and deployer duties. This guide covers two choices, in order: the approach (which kind of solution fits the problem) and, where the approach needs one, the model.

A word on sources before starting. Three of the main sources used here are vendor guidance from Microsoft, OpenAI and Anthropic. They are detailed and consistent with each other, but each vendor sells models, so treat their advice as input to your own testing rather than a verdict. Vendor model names and prices also change often, so this guide leaves them out. Check them at the source on the day you decide.

## Choose the approach before the model

Whether AI is the right tool at all is covered in *Deploying and using AI you did not build*. If it is, the next question is how much complexity the problem really needs, because each step up in complexity brings more cost and more ways to fail. The ladder below runs from the simplest approach to the most complex. Start at the top and move down only when the rung above cannot meet the acceptance criteria.

| Approach | Use when | Main cost | Main risk |
|---|---|---|---|
| Change the process, or use rules | The logic can be written down and rarely changes | Analysis and maintenance of the rules | Rules that cannot cope with variation |
| Classic machine learning | Predicting or classifying from structured data with labelled history | Data preparation, training, monitoring for drift | Bias in the history; model decay |
| Prompt a general model | Language tasks (drafting, summarising, extracting) over input you supply | Usage fees and reviewer time | Plausible but wrong output |
| Add retrieval (RAG, retrieval-augmented generation, which gives the model passages looked up from your sources) | The answer depends on your documents, which change or must be cited | Search pipeline, data quality, evaluation | Exposing content through weak permissions; poor retrieval |
| Fine-tune a model | Behaviour or format must change and prompting has not achieved it | Training data, training runs, re-tuning with each new base model | Locking in a model; loss of general ability |
| Build an agent | The task has several steps and acts on other systems | Orchestration, many model calls, logging | Unsafe actions; runaway cost (see *Securing AI systems: the language and the checks*) |

Rules and classic machine learning are often the right answer, even though the sources used here say little about them. Those sources concentrate on generative AI, so the ladder's first two rungs rest on general practice and not on cited evidence. The reasoning is simple enough: a rule that costs little to run and can be explained to an auditor beats a model that needs monitoring.

**Knowledge or behaviour?** Retrieval and fine-tuning can look like alternatives, but OpenAI (n.d.-a) frames the choice between them as two different problems. If failures come from missing or outdated knowledge, add context through retrieval. If they come from inconsistent behaviour, such as format, tone or reasoning, fine-tuning is the tool. Microsoft (2025) similarly describes retrieval as the pattern for applying a model to specific or proprietary data that it does not already know. The two can also be combined. OpenAI notes that the techniques can be used together, with fine-tuning shortening prompts while retrieval supplies current context. It also notes that adding one to the other can reduce accuracy in a particular case, so each addition needs testing. OpenAI's own advice is to begin with prompting and an evaluation set, then diagnose which kind of failure remains.

In practice, agents are the rung most often reached for too early. An agent multiplies model calls and gives the system more ways to act wrongly, so reserve it for tasks that need several steps and actions in other systems. *AI Foundations* sets out the forms of AI and what counts as an agent.

## Selection criteria

Once the approach is settled and it calls for a model, the question becomes which one, and not every criterion for choosing carries equal weight. Microsoft (2026) orders its criteria by general priority and treats each as a filter that narrows thousands of models to a manageable set. We go further and split them into gates and ranking criteria, because some criteria are not trade-offs at all: a model that fails a gate is out, however well it performs.

**Gates (pass or fail, applied first).** These are governance decisions rather than technical ones, so they usually involve security, legal and procurement.

| Gate | The question | Where to look |
|---|---|---|
| Security and compliance | Does the model and its hosting meet your security standards and regulatory obligations? | *Securing AI systems: the language and the checks* |
| Region and data residency | Can it run where your data must stay, and where is data processed? | *Data and model sovereignty* |
| Deployment option | Vendor cloud, your own tenant, or on the device: which can you accept for this data? | *Deploying and using AI you did not build* |
| Licence and exit | Do the terms allow your use, and can you leave without losing your work? | *Deploying and using AI you did not build* |

On deployment, Microsoft (2026) notes that on-device models can keep sensitive data local and work offline, but often carry fewer enterprise guarantees and leave more responsibility for updates, safety and provenance with the workload owner.

**Ranking criteria (compared on your own evidence).** Only the models that pass the gates go forward to be compared on these.

| Criterion | What to establish |
|---|---|
| Task fit | Does it do this kind of task (chat, reasoning, embedding, multimodal, tool use)? |
| Quality on your evals | Does it meet your acceptance criteria on your representative tasks? |
| Context window | Is it large enough for the inputs you will send? This is how much text, counted in tokens (words or parts of words), the model can take in one request. |
| Latency | Is it fast enough for the way people or systems use it? |
| Cost per task | What is the full cost of a completed, accepted result? |
| Tunability | Can you adapt it by fine-tuning, or by distilling (training a smaller model to imitate a larger one), if you need to? |
| Domain fit | Is it trained for your field or language? |
| Support and lifecycle | What support exists, and how long will this version stay available? |

Cultural popularity and the publisher are not criteria: Microsoft (2026) says that both should be left out as criteria, because they rarely align with a workload's functional or non-functional requirements. A well-known name is not evidence that the model fits your task.

## A shortlist process

The gates and criteria say what to look for; a shortlist process puts them in order so that the choice is based on evidence. The process has four steps, which prompt judgement and improve the chances of a sound choice but do not guarantee one. Appendix G (card 6) explains how to compare two options fairly on the same tasks.

1. **Apply the gates.** Remove every model that fails one. Record why, so the decision can be defended later.
2. **Shortlist two or three.** More candidates multiply testing effort without improving the decision.
3. **Define acceptance criteria first.** Decide what a good result looks like before seeing any output, as OpenAI (n.d.-b) advises. *Evaluating AI systems: from tests to evals* explains how to build the eval set and who signs it off, and this guide does not repeat it.
4. **Test side by side.** Run every candidate on the same representative tasks under the same conditions, and compare outputs on quality, latency and cost (Microsoft, 2026). Measure total time as well as model output: OpenAI (n.d.-b) recommends including review and repair time, and changing one factor at a time.

**Start capable or start cheap?** On where to begin testing, the vendors differ, which suggests that the answer depends on your situation. OpenAI (n.d.-b) suggests starting with quality, then moving to a lighter model or lower reasoning effort once output meets the acceptance criteria, and keeping the lightest setting that works. Anthropic (2026) recommends starting with the most capable tier and optimising down, for two reasons. A capable model can finish in fewer steps and so cost less per task, and a failure on a small model can be hard to attribute to the model or to the setup. Anthropic also notes that some organisations start with the cheapest tier and move up when quality falls short. Starting capable shortens the time to a working result and shows what is possible. Starting cheap forces cost discipline early but may reject a good use case on the strength of a weak model. Either works if the eval set decides the final choice.

**Benchmarks and leaderboards are weak proxies.** Public benchmarks measure general ability, not your tasks. Anthropic (2026) notes that standard benchmarks often fail to separate the top models, and most leaderboards ignore cost and latency. Use them to build the first longlist, then rely on your own tests. AWS describes the same pattern in its open-source 360-Eval tool, which compares models on a customer's own prompts for accuracy, latency and cost (Ramel, 2025).

None of this calls for an exhaustive trial every time. If a model already meets your requirements, Microsoft (2026) points out that a lengthy evaluation is not always worth the time, so keep the test proportionate to the risk.

## Cost: price per completed task

Cost is usually compared on token prices, because those are the visible cost. The cost that matters, though, is the cost per completed, accepted task, which includes review and rework. Several cost drivers are not visible in the token price:

- Output tokens usually cost more than input tokens, so a verbose model costs more than the input suggests.
- Reasoning features can add compute and billed tokens beyond the visible answer (Microsoft, 2026).
- Larger context windows raise input costs, and images or audio add tokenisation overhead, the work of converting them into tokens (Microsoft, 2026).
- Agents multiply cost through steps, tool calls and retries.

The example below is illustrative, with made-up round numbers, to show how the ranking can invert. Suppose reviewers cost GBP 30 an hour (GBP 0.50 a minute) and every output takes two minutes to check.

| | Small, fast model | More capable model |
|---|---|---|
| Model cost per attempt | GBP 0.01 | GBP 0.08 |
| Share needing rework | 30% | 5% |
| Rework time when needed | 6 minutes | 6 minutes |
| Review cost per task | GBP 1.00 | GBP 1.00 |
| Rework cost per task | GBP 0.90 | GBP 0.15 |
| Cost per completed task | GBP 1.91 | GBP 1.23 |

The small model costs an eighth as much per call and still costs half as much again per completed task, because its cheaper output needs far more rework. Change the rework rates and the order reverses, which is why you measure on your own tasks. The figures are not benchmarks.

**Tiering and routing.** If no single model is best for every step, the work can be split between models. Tiering assigns a small, fast model to simple steps and a more capable one to hard steps, and routing automates that assignment. Microsoft (2026) describes cost-optimised routing (cheaper models for simple or non-critical requests), quality-optimised routing (capable models for complex or high-risk requests) and balanced routing. Routing adds complexity, however. Microsoft cautions that dynamic routing can complicate cost forecasting, debugging and performance analysis. It adds that the effective context window is set by the smallest model in the pool, and that opaque routing should be avoided unless observability and traceability are guaranteed. It is worthwhile only when request complexity varies enough to justify the extra components.

Cost governance, meaning tagging, budgets, quotas, showback and forecasting, is covered in *Scaling AI: operating model, portfolio and cost* and is not repeated here.

## Plan for change

Choosing a model is not a one-time decision. Models are updated and retired, and Microsoft (2026) notes that a team may prototype on a capable model and later move to a more specialised or smaller one. Change is therefore something to plan for from the start, and five habits reduce its cost.

- **Isolate model-specific code** behind an abstraction in your application, so a switch touches one place (Microsoft, 2026).
- **Keep your eval set** and re-run it on any candidate or new version. It is the main asset that remains usable after a change of model.
- **Pin versions** where the provider allows it, so behaviour does not shift without notice.
- **Re-check residency and retention** after each release. A model upgrade can change where data is processed or how long it is kept (see *Data and model sovereignty*).
- **Re-test when the model changes**, including changes that you did not request. Deprecation notices and release notes need an owner.

## A short checklist

These prompts help judgement and improve the chances of a sound choice, but they do not guarantee one.

- Have you tried a rule, a process change or classic machine learning before reaching for a generative model?
- Is the problem one of knowledge (retrieval), behaviour (fine-tuning), or neither (prompting)?
- Did the candidate models pass the security, residency, deployment and licence gates before any quality testing?
- Is the shortlist two or three models, tested on the same representative tasks?
- Were acceptance criteria written before the tests?
- Does the comparison include review and rework time, and cost per completed task?
- Is any routing or tiering justified by variation in the work, and can you observe it?
- Are model-specific code, version pinning (fixing the model version so that it does not change unannounced), the eval set and an owner for release notes in place?

## Decision recap

The table below draws the guide together as a sequence of questions, from the choice of approach through to the choice of model and what to do when it changes.

| Question | If yes | If no |
|---|---|---|
| Can rules or a process change solve it? | Use them | Go to the next question |
| Is it prediction on structured data with labelled history? | Consider classic machine learning | Go to the next question |
| Is it a language task over input you supply? | Prompt a general model | Reconsider the problem |
| Does it need your documents, which change or must be cited? | Add retrieval | Prompting may be enough |
| Must behaviour or format change, and does prompting fail? | Consider fine-tuning | Stay with prompting and retrieval |
| Does the task need several steps and actions on other systems? | Build an agent with limits and approval points | Keep to a single call |
| Does the model pass every gate? | Add it to the shortlist | Drop it and record why |
| Does it meet acceptance criteria on your evals at an acceptable cost per task? | Choose it, and pin the version | Try the next candidate, or move up or down a tier |
| Is the model changing or retiring? | Re-run the evals and re-check residency | Keep monitoring |

## References

Anthropic. (2026, July 24). *Claude models explained: Choosing the best model for your use case*. https://claude.com/resources/articles/claude-models-explained-choosing-the-best-model-for-your-use-case

Microsoft. (2025, December 17). *Design and develop a RAG solution on Azure*. Azure Architecture Center. https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-solution-design-and-evaluation-guide

Microsoft. (2026, February 17). *Choose the right AI model for your workload*. Azure Architecture Center. https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/choose-ai-model

OpenAI. (n.d.-a). *Optimizing LLM accuracy*. https://developers.openai.com/api/docs/guides/optimizing-llm-accuracy

OpenAI. (n.d.-b). *Model selection*. https://developers.openai.com/api/docs/guides/model-selection

Ramel, D. (2025, October 22). *AWS details how to pick right AI model with 360-Eval framework*. AWS Insider. https://awsinsider.net/articles/2025/10/22/aws-details-how-to-pick-right-ai-model-with-360-eval-framework.aspx
