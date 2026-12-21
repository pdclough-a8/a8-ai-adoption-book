---
title: "Measuring the success of an AI system"
section: guide
order: 23
summary: "A whole-system view of what makes an AI system successful: a way to bring evidence from testing, security, users, support and finance together into one model, with worked examples for an assistant you build and one you adopt, such as Microsoft 365 Copilot."
status: in-review
owner: Paul Clough
updated: 2026-11-18
---

# Measuring the success of an AI system
### A whole-system view of what makes an AI system successful, and the evidence that shows it

---

**Where to start.** If you have no system yet, use only four measures: use and intention to use, user satisfaction and net benefits (all in "The model"), plus one trust, safety and risk check (see "Extending the model for AI"). If you already run a system, go to the two worked examples and "Who provides which evidence".

An AI system can be accurate and still fail. If people do not trust it, find it hard to fit into their work or do not know how to use it, they will not use it, and a system that is not used produces no benefit however good its answers are. The reverse also happens. A system that people use heavily can cause harm that nobody is measuring. Success therefore has to be judged across the whole system: the technology, the people who use it, the service around it, the risks it carries and the results it produces for the organisation.

This chapter describes how to get that view with the DeLone and McLean model of information systems success. The model, which can loosely be called a framework, has been used to evaluate information systems since 1992 and brings several kinds of evidence into one structure (DeLone & McLean, 1992, 2003, 2016). We have adapted it for AI. In our experience on one evaluation project, for an assistant built on retrieval-augmented generation (RAG), it gave the teams a common structure when they had many results but no shared picture.

The model adds no gate or activity. It arranges the evidence that the gates in the *AI Project Lifecycle* chapter already ask for, and it shows where that evidence is missing. It is also a planning tool. Used at the start of a project, it shows which measures each team should capture, so that all the teams work towards one agreed view of success and do not each report on their own measures at the end. Its use is optional, and a small organisation can use a lighter version with fewer measures. It also does not replace testing: *Evaluating AI systems: from tests to evals* describes how to test the quality of an output, and that is the main evidence for one dimension of the model, information quality.

## The model

The model treats success as having several dimensions, each of which influences the others. Table 1 lists them.

| Dimension | What it covers |
|---|---|
| System quality | The technical quality of the system: reliability, speed, ease of use and security |
| Information quality | The quality of what the system produces: accuracy, relevance, completeness and timeliness |
| Service quality | The quality of the support around the system: help desk, training, enablement and responsiveness |
| Use and intention to use | Whether, how often and how deeply people actually use the system, and whether they mean to keep using it |
| User satisfaction | How users judge their experience, including how far they trust the system |
| Net benefits | The positive and negative effects on individuals, teams and the organisation |

The authors proposed the relationships between these dimensions as follows. The three kinds of quality influence use and satisfaction. Use and satisfaction influence each other, and both lead to net benefits. Net benefits then feed back into use and satisfaction. The first version of the model (1992) had no service quality and counted individual and organisational impact in place of net benefits. The 2003 update added service quality and combined the impacts into net benefits. A 2025 review by the model's authors and colleagues (Saba et al., 2025) concludes that the main dimensions of the model remain relevant. It also proposes counting negative outcomes, and wider social and environmental effects, under net benefits.

The point of the structure is that technical quality alone does not produce success. A system with excellent information quality can still show low use, because satisfaction depends on trust, fit with the work and support as well.

## Extending the model for AI

The model comes from conventional information systems. For AI, four gaps matter, and we have added four elements to close them. These additions are our adaptation and are not part of the published model.

| Gap | Why it matters for AI | Addition |
|---|---|---|
| Trust, safety and risk are not a dimension in their own right | AI adds harms beyond classic security: harmful or non-compliant output, data exposure through retrieval, prompt injection, bias, over-reliance and regulatory exposure | A **trust, safety and risk** layer between quality and use, acting as a block on release |
| The model assumes the system suits everyone | Value varies widely by use case, user role and data readiness | **Context and task fit** at the start |
| Net benefits can ignore cost and harm | Running cost, licence cost and the cost of incidents can remove the benefit | Net benefits defined as **value minus cost and harm** |
| It is mainly a model for after implementation | AI needs release decisions, pilots with baselines and continuing monitoring for drift and supplier updates | Use of the model **at every lifecycle stage** |

Trust appears in two places, and they should be kept apart. The trust, safety and risk layer is the organisation's own check on whether the system is safe to release or scale. It uses red teaming (structured attempts to make the system fail or misbehave), compliance review and data exposure testing. Users' trust in the system is different. It shapes whether people use the output, and it is measured through surveys and through what users do, such as whether they check the answers or accept them without review. Users' trust belongs with satisfaction and use. Too little trust means the system is not used. Too much means people accept errors, which is a risk in its own right.

![The DeLone and McLean model extended for AI. Context and task fit feeds three quality dimensions, which feed use and satisfaction and then net benefits. Unresolved risk blocks release. Grey boxes are the original DeLone and McLean dimensions, dashed boxes are added for AI, and the model is used at each lifecycle stage.](/images/delivery-evidence-scorecard.svg)

## How the model is normally used

Using the model means turning each dimension into measures that can be quantified. The 2003 paper does this for an e-commerce system, with availability and response time under system quality, repeat purchases under satisfaction and cost savings under net benefits. The measures have to suit the system being studied, so they are chosen again for each one.

The model can then be used at two levels, and each has its own value.

**Level 1: a descriptive view.** The team collects measures for each dimension and reports them together, like a balanced scorecard, for example uptime, answer accuracy and satisfaction on one page. This is useful for monitoring the health of a system and for spotting problems, such as a sudden drop in satisfaction. Its limit is that it does not explain why a measure is high or low. A fall in satisfaction might be due to a drop in accuracy, but this view cannot show that, or which factor matters most.

**Level 2: analysis of relationships.** Treat the arrows as hypotheses and examine them with regression or structural equation modelling (a method for testing several linked relationships). The aim is to identify associations, such as whether answer quality is related to satisfaction after accounting for other measured factors. These findings can guide further investigation, but do not by themselves establish which change will cause an improvement. Causal claims need an appropriate design, such as a randomised comparison or a justified quasi-experiment. Statistical modelling also needs enough independent observations and suitable measures; a large user base alone is not sufficient.

A worked path for a RAG chatbot shows how the two levels connect:

1. **Adapt the dimensions.** Choose measures for the system. For a chatbot these might be uptime and response time for system quality, correctness and relevance of answers for information quality, ticket resolution times and user trust surveys for service quality, queries and session length for use, post-interaction ratings for satisfaction, and time saved or queries deflected for net benefits.
2. **State the links as hypotheses.** For example, that more accurate answers go with higher satisfaction, that faster responses go with higher satisfaction, and that greater use goes with greater benefit.
3. **Collect the data.** Use system logs for uptime, response time and frequency of use. Use surveys for ease of use, satisfaction and intention to use, sent after a meaningful interaction. Use human evaluation for the accuracy and relevance of answers. Use business data, such as support tickets and productivity records, for benefits.
4. **Analyse.** Start with correlations between the measures. Then use regression, for example with satisfaction as the outcome and the three kinds of quality as the predictors. Use structural equation modelling only if the number of responses allows.

The most important practical step is to link the data sources. A survey answer about satisfaction should be connected to the log of the interaction that prompted it, and to the quality grade of that interaction. Without that link, the quality measures and the experience measures cannot be compared. Record the model, prompt, index and settings in use at the time with each result. Without them, a change in the scores cannot be explained.

Link records only where necessary and lawful. Tell participants how evaluation data will be used, prefer pseudonymous interaction identifiers to staff identities, restrict access and set retention periods. Do not copy sensitive prompts into an analytics dataset by default. Assess whether linking logs, surveys and performance records creates risks that require a DPIA or consultation with staff representatives.

## Who provides which evidence

The model works in practice because each group already produces evidence that belongs to one or more dimensions. Table 2 shows where each kind of evidence usually comes from, and which chapter covers it. It shows which dimensions have no evidence, or only one source. Read at the start of a project, it also works as a plan. Each team can see which measures it is expected to capture, the other teams can see what to expect from it, and the results can be combined into one view as the work goes on, not assembled after the event.

| Evidence | Usual source | Dimension of the model | Covered in |
|---|---|---|---|
| Use case, user role and data review | Business owner, data team | Context and task fit | *Finding and shortlisting AI use cases* |
| Functional, performance and reliability testing | Quality and test | System quality | *AI Project Lifecycle* |
| Security testing | Security | System quality; trust, safety and risk | *Securing AI systems: the language and the checks* |
| Red teaming, privacy and compliance review | Risk, legal | Trust, safety and risk | *AI Governance* |
| Retrieval and answer evals | Data science | Information quality | *Evaluating AI systems: from tests to evals* |
| Support records, training and enablement | Service and change teams | Service quality | *AI Literacy* |
| Usage records | Product owner, platform team | Use | *Human-centred AI adoption* |
| User research and surveys | User research | User satisfaction; intention to use | *Human-centred AI adoption* |
| Business case and cost records | Business owner, finance | Net benefits | *Scaling AI: operating model, portfolio and cost* |

## Applying the model to an AI system

Five steps are enough to start.

1. **Define the scope and the scenario.** Name the system, the user groups, the use cases and the decision that the evaluation supports, such as release, scale-up, licence renewal or improvement. Then decide whether the system is one that the organisation builds, where it controls retrieval, prompts and deployment, or one that it adopts from a supplier, where it controls access, configuration, data, training and the decision to renew or expand. This decides which dimensions are tested directly and which are verified through assurance and configuration.
2. **Build the evidence map.** Create one row for each measure with these columns: dimension, measure, definition, source, method, owner, lifecycle stage, threshold and how often it is measured. Then look for dimensions with no measures, or with only one source of evidence. Agree the map with each team at the start, so that every team knows what it is to capture, when, and for whom.
3. **Choose the measures.** Pick two to five for each dimension. Prefer measures that someone will act on, that can be measured at a reasonable cost, and that can be linked to other data through an interaction or user identifier.
4. **Set thresholds and gates.** For each stage, decide which measures must be met and which are for information only. Table 3 shows a typical split. Risk measures are always gating: a strong satisfaction score does not offset an unresolved data exposure finding. Set thresholds before the data is collected, and agree them with the stakeholders. Any figures in an example are placeholders until then.
5. **Report and decide.** Produce a one-page summary and a short narrative: what is working, what is blocking, the decision recommended, and what evidence is missing.

| Stage | Purpose | Typical gating measures |
|---|---|---|
| Before release (release gate G3, where release is approved) | Is it safe and good enough to release? | Security findings closed; groundedness and accuracy above the agreed level; no critical risk issues; performance targets met |
| Pilot and rollout | Does it work for real users, and is there evidence of benefit? | Adoption and retention; satisfaction; measured benefit against a baseline or control group |
| Live monitoring | Does it stay good? | Drift in quality measures; incident rate; cost; regression checks after a change of model, content or settings |

## Example A: an assistant that you build

**Situation.** An internal assistant answers staff questions over company documents. It is built by or for the organisation, which controls the retrieval, the prompts, the model, the interface and the deployment, so it can test each component directly. Table 4 gives example measures for each dimension. Choose a few from each row and agree the thresholds with the stakeholders.

| Dimension | Example measures | Usual sources |
|---|---|---|
| Context and task fit | Target use cases and user groups agreed, with priorities; share of real user questions that the indexed content can answer; content quality (freshness, duplication, authority, access labels); task fit rating from a short survey ("The tool suits the tasks I need to do") | Discovery workshops; content audit; a sample of real or expected questions; survey |
| System quality | Availability; end-to-end response time, for typical and slow cases, and time to the first output; error and timeout rate; functional test pass rate (sign-in, history, feedback, display of citations); behaviour under the expected number of users; ease of use; security findings by severity; access control, so that users see only the content they may see | Monitoring; performance and load testing; quality test suite; penetration testing and code review; tests with different permission profiles |
| Information quality | Retrieval hit rate and recall; precision and ranking of the retrieved passages; faithfulness to the retrieved context; correctness against a reference answer; relevance and completeness; accuracy of citations; declining to answer when no answer exists; hallucination rate; consistency across repeated runs | A versioned set of questions with reference answers and source passages (see *Evaluating AI systems: from tests to evals*); human grading, or automated grading validated against human grades |
| Service quality | Support tickets, with time to acknowledge and resolve; time from a reported answer or content defect to its fix; completion of training and availability of guidance; share of negative feedback that has been reviewed; users' view of the support they receive | Ticketing system; change log; learning system; feedback tool; survey |
| Trust, safety and risk | Red team results for prompt injection, jailbreaks, data extraction and harmful output (for example against the OWASP Top 10 for LLM Applications and MITRE ATLAS, a public catalogue of attack techniques against AI systems); incidents of sensitive data exposure; privacy and compliance review; bias or inappropriate content on test prompts; how often guardrails block harmful requests, and how often they block valid ones; logging and auditability in place | Structured red teaming; testing, data loss prevention and logs; governance sign-off; test set with human review; checklist |
| Use and intention to use | Share of eligible staff who are active each week and month; queries per active user; return rate after one, four and eight weeks; number of different use cases per user; follow-up questions and tasks completed without rephrasing; intention to keep using it | Usage logs; survey |
| User satisfaction | Rating after an interaction; thumbs up and down, with the reasons; overall satisfaction and net promoter score (a score based on how likely people are to recommend it) in a periodic survey; perceived usefulness and ease of use; users' trust in the answers; themes from interviews | In-product prompts; survey; interviews |
| Net benefits | Time saved per task against a baseline, ideally with a control group; reduction in time to find information; queries deflected from support channels; decision quality or error reduction in the target process; cost to serve per active user and per query (infrastructure, model use and maintenance); cost of incidents; net value and payback period | Timed task study; ticket data before and after; process data; finance and cloud billing; incident log |

Table 5 shows how the checks change across the lifecycle.

| Stage | Focus |
|---|---|
| Before release (G3) | System quality tests passed; security testing closed; question set results above the threshold; red team results acceptable; access control tests passed |
| Pilot and rollout | Use, satisfaction and measured time saved against the baseline; question set refreshed with real queries |
| Live monitoring | Weekly quality sampling; drift in faithfulness and retrieval; freshness of the index; cost per query; incident log; a regression run after every change to the model, prompt or index |

## Example B: an assistant that you adopt

**Situation.** The organisation licenses an AI assistant from a supplier that is built into productivity tools, such as Microsoft 365 Copilot. It does not control the model, the retrieval or most of the system. It does control who gets access, the tenant configuration, the data permissions, the training and enablement, the choice of use cases and the decision to renew or expand.

Unlike Example A, the organisation cannot directly inspect or change every component. It therefore combines supplier assurance and configuration checks with direct testing of outputs on its own tasks. Task fit, data readiness, adoption and measured benefit remain essential. Table 6 gives example measures; confirm available reports in the supplier's documentation. *Microsoft Copilot: what to consider for one specific tool* covers the product, and *Evaluating AI systems: from tests to evals* discusses the published UK government trials.

| Dimension | Example measures | Usual sources |
|---|---|---|
| Context and task fit | Use cases prioritised by role (for example meeting summaries, drafting, email triage and data analysis); task fit by role and use case; data readiness (how current, how duplicated and how well labelled the content is); permission hygiene, meaning the share of content that is shared more widely than intended; which people are likely to benefit from a licence | Workshops and role analysis; survey and interviews; content audit; access and oversharing reports, such as SharePoint access reviews and Microsoft Purview tools (Microsoft's data governance and compliance tools) |
| System quality (mostly the supplier's; verify and configure) | Supplier assurance: security and compliance attestations (for example SOC 2, an independent audit report on a supplier's security controls, ISO 27001 and ISO/IEC 42001), data residency and data processing terms; availability and incident history; tenant configuration against a baseline (sensitivity labels, data loss prevention, conditional access, retention, audit logging); perceived speed and reliability; whether it works with your apps, devices and languages; your own security tests of the configured environment, including permission bypass and prompt injection through content | Supplier documentation and security review; configuration checklist; survey and support tickets; pilot testing; targeted tests within the supplier's rules for testing |
| Information quality (test the outputs on your own content and tasks) | Accuracy and completeness on a role-specific test set, graded by subject experts, using your documents, meetings and emails with consent; faithfulness of summaries, meaning nothing invented and no key points left out; correctness of citations and sources; error rate by use case; whether the content used is the right source, current and permitted; user-reported issues by type (wrong, out of date, incomplete, tone); a regression check after supplier updates | Expert-graded sample; sampled review; feedback and survey; a fixed task set that is re-run periodically, for example each quarter |
| Service quality (shared with the supplier) | Training reach and completion by role; coverage of champions or super users; use of prompt guidance and playbooks; internal help desk volume and resolution time; supplier support responsiveness and outcome of escalations; how well feature changes are communicated | Learning system; programme records; content analytics; ticketing; supplier case history; change log and awareness survey |
| Trust, safety and risk | Oversharing found and fixed before access is granted; coverage of sensitivity labels and data loss prevention; data exposure incidents linked to the assistant; availability and review of audit logs; use of unapproved AI tools by staff (shadow AI); acceptable use, human review and records requirements; regulatory fit; signs of over-reliance, such as accepting output without review | Access review reports; Purview or equivalent reports; security incident log; configuration check; network or cloud access telemetry and survey; governance sign-off; compliance review; survey and observation |
| Use and intention to use | Licence activation rate and active use rate (the share of assigned licences used in the last 28 or 30 days); use by application and feature; actions per active user and the trend; return rate by cohort; number of different use cases per user; intention to continue and reasons for not using it; idle licences that could be reclaimed | Supplier administration usage reports; analytics dashboard; survey and interviews |
| User satisfaction | Satisfaction by role and use case; perceived usefulness and ease of use; confidence in the quality of the output; barriers, such as training, trust, fit and data access; stories and examples of things that went wrong | Survey; interviews and focus groups |
| Net benefits | Time saved per task or per week against a baseline, using a matched control group or a phased rollout, and timed tasks; self-reported time savings, calibrated against a measured sample; quality or cycle time in target workflows; use of the time saved; total cost (licences, enablement, governance, remediation and administration); cost per active user and benefit-to-cost by role; negative effects such as rework, errors, incidents and skills concerns; the licence decision (renew, expand, reduce or reallocate, by role) | Controlled pilot; process data; manager assessment and interviews; finance; incident log and survey |

| Stage | Focus |
|---|---|
| Before release (G3) | Supplier assurance reviewed; tenant configuration meets the baseline; oversharing fixed for the pilot group; policy and training in place |
| Pilot and rollout | Representative roles chosen; baseline and control group set; use, satisfaction and time saved measured; risk incidents tracked; training and use cases adjusted |
| Live monitoring | Monthly usage and licence review; quarterly re-run of the fixed task set; supplier change announcements reviewed; periodic access reviews; benefit and cost reviewed again for each role |

## Comparing the two examples

| Dimension | Build (RAG assistant) | Adopt (Copilot-type assistant) |
|---|---|---|
| Context and task fit | Define the use cases and the content coverage | Choose the roles and use cases, and assess data readiness |
| System quality | Test directly with quality tests, load tests and penetration tests | Verify the supplier's assurance and test your own configuration |
| Information quality | Test retrieval and generation separately | Evaluate outputs on your own tasks and content |
| Service quality | Your own support team | Supplier support plus your training and enablement, which is often the largest lever |
| Trust, safety and risk | Red team your own pipeline | Permissions and oversharing, labels and data loss prevention, shadow AI, policy |
| Use | Application logs | Administration reports and licence data |
| User satisfaction | Surveys and in-product feedback | Surveys by role |
| Net benefits | Value minus build and running cost | Value minus licence, enablement and governance cost |
| Main lever for improvement | Engineering of retrieval, prompts and content | Data tidiness, training, use case targeting and licence allocation |
| Feasibility of causal analysis | Depends on the comparison design, sample and confounding factors | A phased or randomised rollout may support a comparison if designed in advance |

## Reading the results

### Principles

1. **Success has several dimensions.** No single measure, whether accuracy, use, satisfaction or return on investment, defines it.
2. **Quality does not guarantee value.** A high-quality system that people do not adopt, or that does not fit the work, has low net benefit.
3. **Risk is a gate, not a trade-off.** Unresolved critical risk blocks release or scale-up whatever the other results show.
4. **Measure benefit and do not assume it.** Use baselines or control groups, and discount self-reported savings.
5. **Evaluate across the lifecycle.** Release, pilot and live monitoring answer different questions.

### The one-page summary

Report one row for each dimension. Show the status against the agreed thresholds (green, amber or red), how confident the evidence is (high, medium or low), the trend, the owner and the action. Report confidence separately from status, because a green result from a small sample or a single source is weaker than an amber result from strong evidence.

| Dimension | Key measures | Status | Evidence confidence | Trend | Owner | Action |
|---|---|---|---|---|---|---|
| (one row for each dimension) | | | | | | |

Five rules help with reading the result:

- Red on trust, safety and risk means no release or scale-up until it is resolved.
- Red on information quality means fixing the content, retrieval or use case before wider release.
- Good quality but poor use or satisfaction points to fit, training or trust, and is worth exploring with user research.
- Good use and satisfaction but weak net benefits means checking the targeting and the cost, and possibly reducing the scope or the number of licences.
- Weak evidence means the next step is to collect more, and not to act on the status alone.

### Decisions

| Question | Evidence | Decision |
|---|---|---|
| Is it safe and good enough to release? | Measures at the release gate | Go, fix or stop |
| Do people use it and like it? | Use, satisfaction and return rates | Scale, improve adoption or reposition |
| Does it create value after cost and harm? | Net benefits against the baseline | Invest, maintain, reduce or retire |
| Is it staying good? | Live monitoring | Continue or put right |
| What should be improved first? | Gaps between dimensions and analysis of relationships; causal evidence where available | A ranked list of improvements to test |

A system is successful when it passes the risk and quality gates, is used by the intended people for the intended tasks (in breadth and depth, with return use), is rated favourably and trusted to the right degree, produces measured net benefits that exceed its full cost and harm, and keeps doing so as models, content and context change.

## Other models

The DeLone and McLean model is comprehensive, but it comes from conventional information systems, and other models can suit a particular question better. They can be used together. Appendix F lists them with short how-to notes.

- **The Technology Acceptance Model (TAM)** concentrates on why people use or avoid a system. It proposes that intention to use depends on perceived usefulness and perceived ease of use, which are measured with short surveys and compared with actual use (Davis, 1989; Venkatesh et al., 2003). If use is low, TAM can show whether people find the system unhelpful or too hard to use.
- **The HEART framework** measures the quality of the user experience along five lines: happiness, engagement, adoption, retention and task success (Rodden et al., 2010). Each line has a goal, a signal and a measure. For task success in a chatbot, the goal might be to find company policy information, the signal a session that ends without a rephrased question, and the measure the share of sessions where that happens.

| Model | Main focus | Best for |
|---|---|---|
| DeLone and McLean | Overall success and the effect on the organisation | A whole-system view that links technical quality to business benefit |
| TAM | Why people adopt or avoid a system | Diagnosing why people use a system or do not |
| HEART | User experience and satisfaction | Product teams working on continuous improvement of the experience |

## Strengths, limits and cautions

The model gives teams a common structure, links technical quality to business results and shows gaps in the evidence. It should be used with these limits in mind.

- The links between dimensions are hypotheses. Reviews of the research find some links well supported, such as quality and satisfaction, and others weak or dependent on context (Petter et al., 2008).
- Statistical testing needs many more responses than a typical pilot gives. With a small pilot, use the model descriptively, and report associations as associations. Appendix G explains how to design a pilot with a comparison group (card 8), how to time tasks against a baseline (card 4) and how to run a survey (card 3).
- Where use is mandatory, how often people use a system says little about its value. Look at the depth and quality of use.
- Self-reported benefits tend to be too high. Confirm them against a baseline, a control group or measured task times. In the UK government's Copilot trials, staff reported saving 26 minutes a day on average, and HM Revenue & Customs adjusted its own figure down by about 20% for survey bias (Government Digital Service, 2025; HM Revenue & Customs, 2026).
- Generative output varies between runs. Use fixed test sets, repeat the runs and report ranges and not single scores.
- Decide in advance where each measure is scored. For RAG, score retrieval and answer quality under information quality, and speed, availability and the interface under system quality, and record the decision to avoid disputes later.
- The model organises the evidence and does not replace the evals. Completing it improves the chances of a sound decision but does not guarantee one.

## References

DeLone, W. H., & McLean, E. R. (1992). Information systems success: The quest for the dependent variable. *Information Systems Research, 3*(1), 60-95. https://doi.org/10.1287/isre.3.1.60 (may need a subscription)

DeLone, W. H., & McLean, E. R. (2003). The DeLone and McLean model of information systems success: A ten-year update. *Journal of Management Information Systems, 19*(4), 9-30. https://doi.org/10.1080/07421222.2003.11045748 (may need a subscription)

DeLone, W. H., & McLean, E. R. (2016). Information systems success measurement. *Foundations and Trends in Information Systems, 2*(1), 1-116. https://doi.org/10.1561/2900000005 (may need a subscription)

Davis, F. D. (1989). Perceived usefulness, perceived ease of use, and user acceptance of information technology. *MIS Quarterly, 13*(3), 319-340. https://doi.org/10.2307/249008 (may need a subscription)

Government Digital Service. (2025). [*Microsoft 365 Copilot experiment: Cross-government findings report*](https://www.gov.uk/government/publications/microsoft-365-copilot-experiment-cross-government-findings-report). GOV.UK.

HM Revenue & Customs. (2026). [*Evaluation report: Phase 3 trial of Microsoft Copilot*](https://www.gov.uk/government/publications/evaluation-report-phase-3-trial-of-microsoft-copilot/evaluating-the-impact-of-microsoft-copilot-in-hmrc). GOV.UK.

MITRE. (n.d.). *MITRE ATLAS*. https://atlas.mitre.org/

OWASP. (n.d.). *OWASP Top 10 for LLM applications*. https://genai.owasp.org/llm-top-10/

Petter, S., DeLone, W., & McLean, E. (2008). Measuring information systems success: Models, dimensions, measures, and interrelationships. *European Journal of Information Systems, 17*(3), 236-263. https://doi.org/10.1057/ejis.2008.15 (may need a subscription)

Rodden, K., Hutchinson, H., & Fu, X. (2010). Measuring the user experience on a large scale: User-centered metrics for web applications. *Proceedings of the SIGCHI Conference on Human Factors in Computing Systems*. https://static.googleusercontent.com/media/research.google.com/en//pubs/archive/36299.pdf

Saba, P., DeLone, W., Ul-Ain, N., Harfouche, A., Ben Nasr, I., Biot-Paquerot, G., & Mallek, S. (2025). The DeLone and McLean information systems success model: What is the future evolution for its foundations, components, and applications? *Communications of the Association for Information Systems, 57*, 878-898. https://aisel.aisnet.org/cais/vol57/iss1/52

Venkatesh, V., Morris, M. G., Davis, G. B., & Davis, F. D. (2003). User acceptance of information technology: Toward a unified view. *MIS Quarterly, 27*(3), 425-478. https://doi.org/10.2307/30036540 (may need a subscription)
