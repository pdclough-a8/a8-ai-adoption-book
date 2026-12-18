---
title: "Microsoft Copilot: what to consider for one specific tool"
section: guide
order: 18
summary: "A case study of the Microsoft Copilot family showing what one tool needs before rollout, with a reusable checklist for assessing any AI tool."
status: in-review
owner: Paul Clough
updated: 2026-11-18
---

# Microsoft Copilot: what to consider for one specific tool
### A case study in assessing a tool, written so the method transfers

---

**Where to start.** The section "Assessing a tool: a reusable checklist" works for any tool and not only Copilot. If you use a different assistant, start there.

Most organisations meet AI first through an assistant, and for many that assistant is Microsoft Copilot. This case study applies the preceding chapters to that one tool, asking which version is meant, which risks apply to it, what published evidence says about benefit, and which questions to ask before rollout. Copilot is the example, but the method transfers to any assistant or agent platform. Product names, features, settings and prices change often, so every vendor-specific statement below is dated and should be re-checked before it is relied on.

## "Copilot" is a family

The first difficulty is knowing which tool is meant. As of September 2026, Microsoft uses the Copilot name for many products and features (one third-party count puts it above 80), so a statement about "Copilot" is rarely precise enough to assess. A useful way to tell them apart is by autonomy, meaning who authors the plan of action. The table sorts six of them on that basis.

| Tool | What it does | Autonomy | Who authors the plan |
|---|---|---|---|
| GitHub Copilot | Suggests and generates code | Low | The developer, per suggestion |
| Microsoft 365 Copilot Chat | Answers questions over email, files, Teams and SharePoint | Low | The user, per question |
| Windows Copilot+ and Recall | Indexes screen activity for later search | Low (retrieval) | The user, per search |
| Agent Builder | Configures a scoped assistant on chosen knowledge | Low, fixed at creation | The creator, once, in advance |
| Copilot Studio | Builds multi-step agents with external integrations | Medium, designed | The builder, through workflow logic |
| Copilot Cowork | Plans and carries out a goal across tools | High, emergent | The system, at run time |

Microsoft's own guidance (as of October 2026) separates Agent Builder, which configures agents on Microsoft 365 knowledge without external actions, from Copilot Studio, which adds workflows, external integrations and environment-level controls (Microsoft, 2026).

Autonomy matters because governance changes as the plan moves from the person to the builder to the system. For a suggestion tool, the main control is the person reviewing each output. For a built agent, review shifts to the design, its permissions and its test results before release. For an autonomous agent, controls must also cover identity, limits on action, approval points, logging and the ability to stop it. *AI Foundations* sets out this ladder for any agent.

## Issues by tool

Because each tool works differently, each raises a different main concern. The table lists the main issue reported for each, with the check that it prompts. Many of the underlying reports are vendor or consultancy blogs, so treat them as claims to test in your own tenant (your organisation's Microsoft 365 environment), not as measured facts.

| Tool | Main issue | Check to make |
|---|---|---|
| Microsoft 365 Copilot Chat | Oversharing: it shows a user anything that their existing permissions allow, including files shared too widely | Review permissions and sensitivity labels (tags that mark how sensitive a file is) before enabling |
| GitHub Copilot | Copyright and licensing of suggested code; insecure generated code | Licence-matching settings, code review, security scanning |
| Windows Recall | Continuous capture of screen activity raises consent and device-loss risk | Decide by policy whether to enable it; confirm the setting on each device |
| Agent Builder | Easy creation outpaces governance; agents inherit the creator's permissions | Inventory, owner and retirement rule for every agent |
| Copilot Studio | External integrations widen the potential impact of a failure; control splits between Microsoft 365 and Power Platform admins (Power Platform being Microsoft's low-code app and automation tools) | Name one accountable owner across both admin centres |
| Copilot Cowork | Acts under the user's identity, so audit trails do not separate person and agent; usage-based cost | Logging, spend limits, approval points |
| All tools | Indirect prompt injection (hidden instructions in content the assistant reads); availability that varies by region | Test with hostile content; confirm availability and processing location |

Two of these issues need more detail than a table can give.

**Indirect prompt injection.** The EchoLeak exploit of 2025 (CVE-2025-32711, a public vulnerability identifier; Reddy & Gujral, 2025), described in *Securing AI systems: the language and the checks*, showed the risk in Microsoft 365 Copilot itself, because a crafted email could make it send out sensitive data with no action from the user. Microsoft's published position is that its agent platform contains agents through isolated execution, no self-modification without republishing, and the ability to disable an agent immediately (Hudis, 2026). That is a vendor claim, so weigh it against the exploit and test your own configuration.

**Agent identity and cost.** Where an agent acts under a person's identity, an investigation cannot show who did what. Where billing is by usage, an agent can create cost that nobody approved. Both problems need an owner before launch, not after the first invoice, and the *AI Governance* chapter covers ownership and approval.

## Cross-cutting issues

Beyond the issues specific to each tool, four apply to every product in the family.

**Governance lags deployment.** Switching on a feature takes minutes, while writing the policy, naming the owner and training the users takes months. The pattern runs from Agent Builder through to Cowork.

**Transparency.** Users cannot see why a suggestion, answer or action was produced, which limits how far a reviewer can check the reasoning. Review therefore has to test the output against the source.

**Data and consent.** Microsoft states that customer data is not used to train its underlying models. Treat that as the vendor's own position and confirm it in the contract and admin settings. Several reports also describe features that switch on by default, so check defaults after each release.

**Environmental cost.** Every product runs as inference on shared infrastructure in data centres, but the cost is hard to measure. Published per-query energy and water figures vary by orders of magnitude with method and system boundary, and vendor figures are largely self-reported. Use them as a prompt to ask for the method, not as a basis for comparison.

## Lessons from the UK government trials

Does the tool deliver the benefit claimed for it? Published evaluations of Microsoft 365 Copilot in UK central government give an unusually open view of an assistant rollout, and so a rare chance to check. The trials ran between September and December 2024, and the figures below are as published in each report. *Evaluating AI systems: from tests to evals* explains how to run a comparable pilot on your own tasks.

| Trial | Scale | Reported result |
|---|---|---|
| Cross-government (Government Digital Service, 2025) | 20,000 licences, 12 departments | Average self-reported saving of 26 minutes a day; 82% would not want to go back |
| Department for Business and Trade (2025) | 1,000 licences | Faster, better drafting and summarising; Excel analysis and PowerPoint creation slower |
| HMRC phase 3 (HM Revenue & Customs, 2026) | 3,000 licences, random allocation | 83% used it; self-reported saving of about 60 minutes a week, reduced by about 20% by HMRC to allow for survey bias |

The headline figures look strong, but the reports themselves are more cautious, and five lessons follow from reading them closely.

1. **Benefit concentrates in drafting, summarising and communication.** Data-heavy and judgement-heavy work gained little and sometimes slowed down. Set expectations by task type, not as a blanket productivity claim.
2. **Satisfaction is not proof of productivity.** The savings were self-reported, and the reports themselves call for independent or longer-term evaluation before the savings are used to justify scaling.
3. **Training predicts benefit.** Users with lower familiarity and confidence in AI saw lower benefit. Adoption of some tools also fell after the first weeks (in the cross-government trial it peaked at 83% and then declined in some applications), so reinforcement matters.
4. **Sensitive work needs human review.** Participants raised accuracy concerns in areas such as grievance handling. Agents that were explored informally struggled to identify which source documents they had used. This matters wherever provenance counts.
5. **Rollout takes more than switching the tool on.** Benefit depended on digital maturity, change management, and governance and security practice. In the HMRC trial, 46% of non-users cited security and privacy concerns, and the tool could be used only on material below Official Sensitive.

Other evidence points the same way, with a caution. Trade-press coverage reports that NHS England's own trial found higher savings (43 minutes a day) and notes uneven value across departments. A local-authority case study (Buckinghamshire Council; Local Government Association, n.d.) credits governance that was in place before launch. It also records fabricated information in an adult social care use case, which needed tailored prompting to fix. Treat single-source figures as claims until you have read the report.

## Assessing a tool: a reusable checklist

The questions raised by Copilot apply to any AI tool, so the case study ends with them in a form that can be reused. They map loosely to the Govern, Map, Measure and Manage functions of the NIST AI Risk Management Framework (National Institute of Standards and Technology, 2023). They prompt judgement and improve the chances of successful adoption, but do not guarantee it.

| Area | Questions to answer |
|---|---|
| Data and permissions | What can the tool read? Are source permissions and labels clean enough that it will not show a person what they should not see? |
| Residency and processing | Where is data stored and processed, by which company, under which contract? Does any routing or model choice send it elsewhere? |
| Training and retention | Is your data used for training? How long are prompts and outputs kept? Can you set retention? |
| Admin controls and logging | Can you switch features and models on or off per group? Do logs separate person and agent? |
| Security | Has it been tested against prompt injection and data exfiltration in your setup? Who reviews connectors and plug-ins? |
| Evaluation before rollout | Has a pilot on your own tasks measured quality and time against a baseline, not only opinion? |
| Literacy and acceptable use | Do users know what the tool is for, what it is not for, and who reviews sensitive output? |
| Adoption and measurement | Who tracks use after launch, and what triggers a refresher or a stop? |
| Exit | Can you export data, remove the tool, and switch off agents and connectors? |

The residency row needs particular care with Microsoft's tools. As of 29 September 2026, models from other providers inside Copilot may be processed outside the EU Data Boundary (Microsoft's commitment to keep EU customers' data in the EU). One related setting is on by default for UK tenants that were created after 25 March 2026. A capacity "flex routing" feature (one that can move processing to wherever capacity is available) can also send processing outside the boundary. These are dated statements: confirm your tenant's settings, approve each model individually and record the configuration approved (see *Data and model sovereignty*).

## Where the other chapters apply

Three more chapters apply beyond those cited above. *Finding and shortlisting AI use cases* places Copilot in the Adopt route and agents built on it in Build. *Deploying and using AI you did not build* covers vendor due diligence, acceptable use and re-checks after each release. And since the trials linked familiarity with AI to benefit, the *AI Literacy* chapter and *AI Adoption and Change Management*, which cover training and sustained use, are worth reading alongside this one.

## References

Chhabra, A., Datta, S., Nahin, S. K., & Mohapatra, P. (2025). *Agentic AI security: Threats, defenses, evaluation, and open challenges*. arXiv. https://arxiv.org/abs/2510.23883

Department for Business and Trade. (2025). *The evaluation of the M365 Copilot pilot in the Department for Business and Trade*. https://assets.publishing.service.gov.uk/media/68adbe409e1cebdd2c96a19d/dbt-microsoft-365-copilot-evaluation.pdf

Government Digital Service. (2025). *Microsoft 365 Copilot experiment: Cross-government findings report*. GOV.UK. https://www.gov.uk/government/publications/microsoft-365-copilot-experiment-cross-government-findings-report

HM Revenue & Customs. (2026). *Evaluation report - phase 3 trial of Microsoft Copilot*. GOV.UK. https://www.gov.uk/government/publications/evaluation-report-phase-3-trial-of-microsoft-copilot/evaluating-the-impact-of-microsoft-copilot-in-hmrc

Hudis, E. (2026, March 30). *Addressing the OWASP Top 10 risks in agentic AI with Microsoft Copilot Studio*. Microsoft Security Blog. https://www.microsoft.com/en-us/security/blog/2026/03/30/addressing-the-owasp-top-10-risks-in-agentic-ai-with-microsoft-copilot-studio/

Local Government Association. (n.d.). *Buckinghamshire Council: Early adoption of Microsoft Copilot*. https://www.local.gov.uk/node/8277197

Microsoft. (2026). *Choose between Agent Builder and Copilot Studio to build your agent*. Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/copilot-studio-experience

National Institute of Standards and Technology. (2023). *Artificial intelligence risk management framework (AI RMF 1.0)* (NIST AI 100-1). https://www.nist.gov/itl/ai-risk-management-framework

Reddy, P., & Gujral, A. S. (2025). *EchoLeak: The first real-world zero-click prompt injection exploit in a production LLM system*. arXiv. https://arxiv.org/abs/2509.10540
