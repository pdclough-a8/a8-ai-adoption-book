---
title: "Evaluating AI systems: from tests to evals"
section: guide
order: 16
summary: "How to test whether an AI system is good enough to release and stays good enough: the language of evals, how to build a first eval set, release thresholds, and what to evaluate for each form of AI."
status: in-review
owner: Paul Clough
updated: 2026-11-18
---

# Evaluating AI systems: from tests to evals
### How to decide whether an AI system is good enough, and keep deciding

---

**Where to start.** If you are new to AI, read "The language of evals", "Building a first eval set" and "Evaluating an assistant before rollout", then stop. If you already run AI systems, go to "Release thresholds and sign-off", "Re-running evals when something changes" and "An example evaluation plan".

The *AI Project Lifecycle* chapter asks for evidence at every gate, but where does it come from when a system writes text or takes actions rather than producing a score? For a generative or agentic system, much of it comes from evals. An evaluation (usually shortened to "eval") is a repeatable test of how well an AI system does the job it is meant to do. This guide explains why such systems need evals, the terms used, how to build a first eval set, who signs off a release, and what to evaluate for each form of AI. Adversarial testing is covered separately in *Securing AI systems: the language and the checks*.

## Why classic validation is not enough

Established model validation already considers more than accuracy: calibration, subgroup performance, robustness, data leakage and business consequences can all matter. Generative and agentic systems extend that work to open-ended outputs and model-directed actions. Four features need particular attention:

- The output is open text, an image or an action, so there is rarely one correct answer to compare against.
- The same input can produce different outputs on different runs.
- Behaviour depends on the prompt, the retrieved documents, the tools and the model version, any of which can change without the organisation touching the model.
- Users meet the system in ways that the builders did not predict.

Evals therefore need to test the whole system on real tasks, using several metrics and repeated runs where behaviour varies. Evaluation itself is well established; what remains less settled is how particular evaluation practices affect organisational adoption outcomes. *Why AI adoption succeeds and fails* rates that specific evidence as emerging. Begin with proportionate tests, then expand coverage as the system's scope and risk increase.

## The language of evals

Teams, suppliers and reviewers often use the terms of evaluation loosely, so a shared vocabulary helps everyone signing off a release mean the same thing.

| Term | Plain meaning | Example |
|---|---|---|
| Eval | A repeatable test of system behaviour, with inputs, a way to score outputs and a pass mark | 200 real customer questions, scored for correctness |
| Eval set (golden set) | The inputs, plus the expected answer or scoring criteria, agreed by experts | Questions with the policy clause that answers each |
| Metric | A number that summarises results | Share of answers rated correct; cost per task |
| Grader | The method that scores an output: exact match, code, a person or another model | A script that checks the cited clause exists |
| Human rubric | Written criteria that reviewers apply the same way | Correct, complete, appropriately cautious, each scored 1-3 |
| LLM-as-judge | A language model scoring another model's output against a rubric | A model grades summaries for faithfulness |
| Benchmark | A public, shared test set used to compare models | A published reasoning or coding benchmark |
| Offline evaluation | Testing on a fixed set before release | Run the eval set against a new prompt |
| Online evaluation | Measuring behaviour in live use | User ratings, escalation rates, sampled review |
| Regression testing | Re-running the evals to catch a change that makes things worse | Re-run after a model upgrade |
| Groundedness | Whether claims in an answer are supported by the source material supplied | Each statement traces to a retrieved passage |
| Hallucination | Fluent content that is false or unsupported | An invented case reference |

Two of these terms carry limits that deserve attention. An LLM-as-judge is cheap and scales, and Zheng et al. (2023) found that strong judges can agree with human raters at rates similar to agreement between humans. The same study also documents biases, including a preference for longer answers and for the judge's own outputs. So use a judge to triage, calibrate it against human ratings on a sample, and keep humans on high-stakes items. Appendix G explains how to choose test cases and run each one several times (card 5), and how to check that a judge and human raters agree (card 7).

A public benchmark has a different limit: it shows how models compare on its own tasks, which may not resemble yours. Test items can also leak into training data, a problem known as contamination (see Xu et al., 2024), which inflates scores. Benchmarks are therefore useful for shortlisting models, but your own eval set should make the decision.

## Building a first eval set

If benchmarks cannot make the decision, the organisation needs an eval set of its own. A first set can be small and still useful, and it should come from real work, not imagination.

1. **Collect real cases.** Use past queries, tickets, documents or tasks from the people who will use the system. A pilot supplies more of them.
2. **Cover the range.** Include typical cases, hard cases, cases that should be refused or escalated, and cases from sensitive groups or topics. Add each failure found in testing or live use as a new item.
3. **Agree the right answer with domain experts.** Experts write the expected answer or the rubric, and two of them score a sample to see whether they agree. Disagreement means the task or the rubric needs clearer definition.
4. **Choose graders by item.** Use code where a check is exact, human rubrics where judgement matters, and a calibrated LLM-as-judge for volume.
5. **Hold some items back.** Keep part of the set unseen by the team tuning the prompt, so tuning does not overfit it.
6. **Version the set.** Record which set, prompt, model and data version produced each result.

A few dozen well-chosen items are a better start than none, and the set can grow from live failures. Domain testing matters most in sensitive areas, where some errors may only be visible to someone who knows the subject. A UK council, for example, reported that Microsoft 365 Copilot initially produced fabricated information in adult social care use cases and needed bespoke work on its prompts to fix (Local Government Association, n.d.).

A small set is for discovery, not assurance about rare failures. If a failure occurs independently on 1% of representative cases, 30 tests have about a 74% chance of missing it entirely (0.99 to the power of 30). Record denominators and uncertainty, test important groups separately, and distinguish representative sampling from deliberate stress tests. Repeated runs of the same case do not replace coverage of different cases. Size the release evaluation for the failure rate and confidence required, with statistical advice for consequential uses.

## Release thresholds and sign-off

Results become a release decision only when someone has said in advance what counts as good enough. Set the pass marks before testing, so that the results cannot change the pass marks. Match them to the risk tier: a drafting aid for internal notes can pass at a lower threshold than a system that influences decisions about people. For each use case, record the threshold for each metric, the minimum for each critical item type, and who decides. A single wrong answer on a safety-critical item may block release whatever the average.

Sign-off is shared, because no single person can judge every part of the risk. The business owner of the use case accepts the residual quality risk, the technical owner confirms that the results are valid, and the risk or governance function confirms that the thresholds fit the risk tier. This follows the gates in the *AI Project Lifecycle* chapter, which also sets out the evidence needed to move a system from one environment to the next (Section 4.3). The record of thresholds, results and sign-off then joins the system's evidence pack (see the *Trustworthy AI* chapter), where it shows that responsible AI is practised as well as stated.

## How evals fit into a wider view of success

An accurate output does not make a system successful. Whether people trust and use it, whether the support around it works, whether it is safe to release and whether it produces a benefit after its cost and harm also matter. *Measuring the success of an AI system* describes how to use the DeLone and McLean model to bring the evals in this chapter together with that other evidence. It also shows which measures each team should capture, so that the teams work towards one view of success.

## Re-running evals when something changes

A system that passed at release can still get worse, because much of what shapes its behaviour can change. Re-run the evals when any of these change: the model or its version, the prompt or system instructions, the retrieval data, the tools or permissions, and the user population. A provider may update a model behind the same name. Automate the run where possible, compare against the previous result, and set an alert for a drop beyond an agreed margin. Between changes, sample live outputs for human review, since online behaviour drifts from the offline set.

The same pipeline can run safety and security checks. Re-run prompt injection and jailbreak suites (see *Securing AI systems: the language and the checks*) alongside quality evals, and track harmful content, groundedness, bias, data leakage and denial of wallet (unbounded cost) as monitored categories.

## Evaluating an assistant before rollout

An assistant bought off the shelf needs evaluating too, but differently. The supplier has tested the model but not your tasks, data or permissions, so a pilot on your own work is the evaluation. The published UK government trials of Microsoft 365 Copilot (Government Digital Service, 2025; Department for Business and Trade, 2025) show what to measure and what to treat with caution. Their figures are set out in *Microsoft Copilot: what to consider for one specific tool*.

Three lessons follow from them. First, measure by task, because gains cluster in drafting and summarising and may reverse in data-heavy work. Second, pair satisfaction surveys with observed measures such as task time, error rates and expert quality review, since self-reported time saved is a claim that observed measures should confirm. Finally, run the pilot long enough to see adoption decay, and away from holiday periods.

## What to evaluate by form of AI

How much evaluation a system needs, and who carries it out, depends on how the organisation is getting the AI. The table uses the forms from *Finding and shortlisting AI use cases*: Adopt an assistant, Enable a feature, Build a solution. An agent can be any of these forms.

| Form | Main evaluation | Who runs it | When |
|---|---|---|---|
| Assistant (Adopt) | Task benefit and quality on your own tasks; oversharing through permissions | Business owner with the hub team | Pilot before rollout; sampled review after |
| Embedded feature (Enable) | Output quality in your workflow; supplier evidence; effect on existing controls | Product owner, procurement | Before switching on; after each supplier release |
| Built solution (Build) | Full eval set; for RAG (retrieval-augmented generation, where answers draw on looked-up passages), retrieval and answer separately; safety and security; cost and latency | Delivery team, domain experts, risk | Every gate; every change to model, prompt, data or tools |
| Agent | Task success across steps; tool-use correctness; approval points; cost per task; behaviour under attack | Delivery team, risk, security | Before autonomy widens; continuously in live use |

For RAG, score retrieval (did the right passages come back?) separately from the answer (is it correct and supported by those passages?). A model may answer from prior knowledge despite poor retrieval; that does not demonstrate reliable use of the organisation's sources. The Ragas method (Es et al., 2023) offers reference-free metrics, including faithfulness and context relevance, but these still need human calibration (see Table 1).

For agents, score the outcome, the path taken, the permissions used and the cost. Test refusals, approval points, recovery after a failed tool call and repeated actions after partial completion. The cross-government Copilot trial reported difficulty identifying source documents used by agents, so test traceability wherever provenance matters.

## Public guidance

Several public sources set out evaluation methods worth borrowing. The NIST AI Risk Management Framework (NIST, 2023) has a Measure function, which covers analysing, assessing, benchmarking and monitoring AI risks, and its Generative AI Profile (NIST, 2024) adds actions specific to generative AI. The UK Department for Science, Innovation and Technology's *Introduction to AI assurance* (2024) sets out assurance techniques, including testing and evaluation. The UK AI Security Institute publishes Inspect, an open-source framework for writing and running model evaluations. The Holistic Evaluation of Language Models (Liang et al., 2022) is a worked example of evaluating many scenarios against several metrics beyond accuracy. These are sources of method, not standards that certify a system.

## Tools for running evals

The method matters more than the tool, but a tool removes the need to write scoring code and keep results by hand. The open-source options in Table 1 are widely used as of 2026; features change quickly, so check current documentation before choosing.

*Table 1. Open-source tools to start from*

| Tool | Suited to | What it offers |
|---|---|---|
| [Ragas](https://docs.ragas.io/) | Retrieval-augmented generation, with some agent checks | Reference-free metrics for RAG, such as faithfulness to the retrieved passages and relevance of the context; its documentation also lists agent metrics such as tool-call accuracy and goal accuracy |
| [TruLens](https://www.trulens.org/) | Retrieval-augmented generation | Scores for context relevance, groundedness and answer relevance, with tracing of each step |
| [DeepEval](https://deepeval.com/) | RAG, agents and general use | Evals written like unit tests in Python, with metrics for RAG, tool correctness and task completion, and some red-teaming |
| [promptfoo](https://www.promptfoo.dev/) | Prompts, model comparison and security testing | Test cases kept in configuration files and run against several prompts or models; red-team scans |
| [Inspect](https://inspect.aisi.org.uk/) | Models and agents | The UK AI Security Institute's framework, which supports tool use, multi-step agents and sandboxed execution (running code in an isolated environment), with a library of published evals |
| [Phoenix](https://phoenix.arize.com/), [Langfuse](https://langfuse.com/), [MLflow](https://mlflow.org/) | Tracing and monitoring | Records each step of a run (a trace), attaches scores to it and tracks results in live use |

Three cautions apply to all of them. First, several of the scores are produced by a second model acting as a judge, and a judge has its own biases. Check those scores against human labels on a sample before relying on them, and record which judge model and tool version produced each result, since scores shift when either changes. Second, a tool measures what it is configured to measure, so the acceptance criteria and the eval set built from real work remain the organisation's job (see *Building a first eval set*). Third, none of these is a standard, and using one does not show that a system is safe or lawful.

**Agents** need path-level checks as well as outcome checks. Tracing tools record the sequence of tool calls, and the evaluation tools can compare that sequence with the expected one, flag actions outside the task, and count cost and steps. Public agent benchmarks compare models and agent designs. Examples are SWE-bench (Jimenez et al., 2024; software issues), tau-bench (Yao et al., 2024; tool use in retail and airline conversations with policy rules), AgentBench (Liu et al., 2024; several environments) and GAIA (Mialon et al., 2023; assistant questions that need tools). They do not show whether a particular agent works on the organisation's own tasks, so use them to shortlist and the organisation's own evals to decide.

## An example evaluation plan

The outline below brings the guide together into a single record for each system, which can sit in its evidence pack.

| Item | Record |
|---|---|
| Purpose and risk tier | What the system does, for whom, and the tier |
| Quality criteria | The two to five qualities that matter (for example correctness, groundedness, tone, escalation) |
| Eval set | Source, size, owners, how items are added, held-back share |
| Graders | Code, human rubric or judge, and how each was calibrated |
| Metrics and thresholds | Pass mark per metric; critical items that block release |
| Safety and security | Test suites and categories included; link to the security test plan |
| Sign-off | Business, technical and risk approvers; date |
| Triggers to re-run | Model, prompt, data, tool and population changes; schedule for sampled live review |
| Live monitoring | Quality, drift, incidents, cost; thresholds that trigger review or switch-off |

## References

Department for Business and Trade. (2025). *The evaluation of the M365 Copilot pilot in the Department for Business and Trade*. https://assets.publishing.service.gov.uk/media/68adbe409e1cebdd2c96a19d/dbt-microsoft-365-copilot-evaluation.pdf

Department for Science, Innovation and Technology. (2024). *Introduction to AI assurance*. https://www.gov.uk/government/publications/introduction-to-ai-assurance

Es, S., James, J., Espinosa-Anke, L., & Schockaert, S. (2023). *Ragas: Automated evaluation of retrieval augmented generation*. arXiv. https://arxiv.org/abs/2309.15217

Government Digital Service. (2025). *Microsoft 365 Copilot experiment: Cross-government findings report*. https://assets.publishing.service.gov.uk/media/683db42bd23a62e5d32680d0/M365_Copilot_Experiment_Findings_Report.pdf

Jimenez, C. E., Yang, J., Wettig, A., Yao, S., Pei, K., Press, O., & Narasimhan, K. (2024). SWE-bench: Can language models resolve real-world GitHub issues? *ICLR 2024*. https://arxiv.org/abs/2310.06770

Liang, P., Bommasani, R., Lee, T., Tsipras, D., Soylu, D., Yasunaga, M., Zhang, Y., Narayanan, D., Wu, Y., Kumar, A., et al. (2022). *Holistic evaluation of language models*. arXiv. https://arxiv.org/abs/2211.09110

Liu, X., Yu, H., Zhang, H., Xu, Y., Lei, X., Lai, H., et al. (2024). AgentBench: Evaluating LLMs as agents. *ICLR 2024*. https://arxiv.org/abs/2308.03688

Local Government Association. (n.d.). *Buckinghamshire Council: Early adoption of Microsoft Copilot*. https://www.local.gov.uk/node/8277197

Mialon, G., Fourrier, C., Swift, C., Wolf, T., LeCun, Y., & Scialom, T. (2023). *GAIA: A benchmark for general AI assistants*. arXiv. https://arxiv.org/abs/2311.12983

National Institute of Standards and Technology. (2023). *Artificial intelligence risk management framework (AI RMF 1.0)* (NIST AI 100-1). https://www.nist.gov/itl/ai-risk-management-framework

National Institute of Standards and Technology. (2024). *Artificial intelligence risk management framework: Generative artificial intelligence profile* (NIST AI 600-1). https://www.nist.gov/itl/ai-risk-management-framework

UK AI Security Institute. (n.d.). *Inspect*. https://inspect.aisi.org.uk/

Xu, C., Guan, S., Greene, D., & Kechadi, M.-T. (2024). *Benchmark data contamination of large language models: A survey*. arXiv. https://arxiv.org/abs/2406.04244

Yao, S., Shinn, N., Razavi, P., & Narasimhan, K. (2024). *tau-bench: A benchmark for tool-agent-user interaction in real-world domains*. arXiv. https://arxiv.org/abs/2406.12045

Zheng, L., Chiang, W.-L., Sheng, Y., Zhuang, S., Wu, Z., Zhuang, Y., Lin, Z., Li, Z., Li, D., Xing, E. P., Zhang, H., Gonzalez, J. E., & Stoica, I. (2023). *Judging LLM-as-a-judge with MT-Bench and Chatbot Arena*. arXiv. https://arxiv.org/abs/2306.05685
