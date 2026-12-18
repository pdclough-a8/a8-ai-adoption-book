---
title: "Framework and standards"
section: guide
order: 8
summary: "How this framework relates to ISO/IEC 42001 and the NIST AI RMF: what each is for, how to choose, and a clause-by-clause crosswalk."
status: in-review
owner: Paul Clough
updated: 2026-11-18
---

# Framework and standards
### How this guide relates to ISO/IEC 42001 and the NIST AI RMF

---

**Where to start.** If you are new to AI, you do not need a standard yet: read *The short version* and *Choosing a standard*, then stop. The two crosswalk tables are reference material for organisations working towards ISO/IEC 42001.

## The short version

The *AI Regulation: EU & UK Focus* chapter sets out the law, and this guide turns to the voluntary standards that sit beside it, ISO/IEC 42001 and the NIST AI Risk Management Framework (AI RMF). If you already know these standards, this chapter shows where the framework fits; if not, it says what they are. It does not replace either; it is the layer around them, and the three layers work together:

| Layer | What it gives you | Examples |
|---|---|---|
| **Regulation** | A boundary the organisation does not design | EU AI Act, UK GDPR, sector regulators |
| **Standards** | Auditable requirements and controls you select, implement and can be certified or assessed against | ISO/IEC 42001, NIST AI RMF, ISO/IEC 23894 (AI risk management), ISO/IEC 38507 (governance of AI) |
| **This framework** | The whole picture of what to put in place and why, including the capability and people work that standards assume already exists, and a route to select and use a standard well | Strategy, readiness, literacy, adoption, Responsible AI at enterprise, project and individual level |

**Standards set out what a well-run AI management system must contain. The framework helps you choose a standard, get the organisation ready to implement it, and make it work in practice, from the board to the individual user.** Implementing ISO/IEC 42001 is one thing it supports, not the whole of it.

## What the standards are, and are not

The two standards are often mentioned together, but they do different jobs. **ISO/IEC 42001** is a certifiable management-system standard (one that sets out how an organisation runs and reviews its own controls) for organisations that develop, provide or use AI. Its requirements (clauses 4 to 10, the numbered sections of the standard: context, leadership, planning, support, operation, performance evaluation and improvement) are mandatory if you claim conformity, that is, that you meet the standard. Its 38 reference controls in Annex A are selected against your own risk assessment (clauses 6.1.2 and 6.1.3) and recorded in a **Statement of Applicability** (a record of which controls you chose and why), as the *AI Compliance* chapter (Section 4) explains.

The **NIST AI RMF**, by contrast, is a voluntary, non-certifiable risk-management methodology organised around four functions: Govern, Map, Measure and Manage.

**What neither does.** Both assume that an AI-capable organisation already exists. They say what to manage, not how to build the data, technology, skills and culture to manage it, and neither addresses adoption and change, which is the area that this framework's readiness, literacy and adoption parts fill. Nor does either replace legal advice or give a presumption of conformity with the EU AI Act.

## Choosing a standard

Which standard fits depends on what the organisation needs it for.

| If... | Consider |
|---|---|
| Clients, regulators or procurement teams ask for certifiable assurance | ISO/IEC 42001 |
| You already run ISO 27001 or ISO 9001 | ISO/IEC 42001: it shares the harmonised management-system structure (the common clause layout of ISO management-system standards), so document control, internal audit and management review can be reused |
| You want a risk methodology and a shared vocabulary first, or work with US organisations | NIST AI RMF |
| You are mature and global | Both: NIST AI RMF to structure risk thinking, ISO/IEC 42001 as the certifiable management system around it |
| You are a smaller organisation starting out | Neither at first: use *AI Adoption for Smaller Organisations*, and revisit when clients or regulators ask |

Whichever standard is chosen, the AI Readiness Assessment shows whether the prerequisites a management system needs (data, governance, people, process) are in place, and so informs the choice and the effort. It prompts judgement and improves the chances of successful adoption but does not guarantee it.

## Using the framework to implement ISO/IEC 42001

Once an organisation has chosen ISO/IEC 42001, the question becomes how the rest of this guide helps it meet each part of the standard. The table follows the standard's own structure, step by step.

| ISO/IEC 42001 step | Where the framework helps |
|---|---|
| Understand context, roles and scope (clauses 4.1 to 4.4) | Strategy; the AI Readiness Assessment scope (building AI, using AI tools, or both); *AI Regulation: EU & UK Focus* for the legal context |
| Leadership, AI policy, roles (clause 5) | *Blueprint* (Appendix B), for the organisation: accountable executive, principles, use policy; *AI Governance* |
| Plan: risk assessment, treatment, impact assessment, objectives (clause 6) | *AI Governance* (risk management); *AI Ethics* (impact assessments, and the principles that the objectives in Annex C, the standard's list of example AI objectives and risk sources, map to) |
| Support: resources, competence, awareness, communication, documents (clause 7) | AI Readiness Assessment; *AI Literacy*; *AI Adoption and Change Management*; *AI Compliance* (evidence and traceability) |
| Operate (clause 8) | *AI Project Lifecycle*; *Blueprint* (Appendix B), for a single project |
| Evaluate: monitoring, internal audit, management review (clause 9) | Operate and Monitor stage; three lines of defence; re-running the readiness assessments |
| Improve (clause 10) | Lessons learned fed back to enterprise level; the review note and its cadence in *Templates: draft AI management documents* |

*Templates: draft AI management documents* gives draft templates for the records that the standard expects (scope, policy, register, risk log, impact note, supplier check, review note and more).

## How far does following this guide get you towards ISO/IEC 42001?

Following this guide goes a long way towards preparation, but not all the way. Most of what the standard expects will exist in some form, and what remains is mostly writing it down and showing that it works. This is only a rough indication, not a certification-readiness assessment, and it guarantees nothing.

**What the guide covers.** The crosswalks below show every clause group (4 to 10) and Annex A control area (A.2 to A.10) addressed at least in outline. Checked theme by theme, the guide covers all 21 themes of ISO/IEC 42001: 15 strongly and 6 partially, with no gaps.

**Where coverage is thinner.** Interested parties (clause 4.2) is only partly covered. Security and robustness, expected within the AI system life cycle (A.6), was the other area with less coverage. *Securing AI systems: the language and the checks* covers AI-specific threats and the checks for them.

**What is left to do.** The remaining work falls into six steps, most of them about writing things down and showing that they work:

1. **Select and justify your controls.** Work through Annex A against your own risk assessment and record which controls apply and why, in a Statement of Applicability.
2. **Write things down to the standard's expectations.** Scope, AI policy, risk and impact assessment results, objectives, competence, monitoring, audit and review records should all be under document control. The draft templates help.
3. **Run it, and keep the evidence.** Keep records of a management review that has actually been held, corrective actions taken, and monitoring results over time.
4. **Run an internal audit.** This is a planned, recorded check by someone who did not do the work.
5. **Read the standard itself.** Some details need the text, for example the standard's expectations about your role and about climate change as a relevant issue.
6. **Certification, if you want it.** An accredited certification body decides whether you meet the standard. This guide cannot do that or predict the result.

## Crosswalk: ISO/IEC 42001 clauses to this guide

The two crosswalks give the detail behind that assessment, first for the clauses and then for the Annex A control areas. References are to clause numbers and titles only, so read the standard for the requirements. In both crosswalks, a short name such as "Governance" or "Ethics" means the chapter on that topic.

| Clause | Topic | Where the guide covers it | Notes |
|---|---|---|---|
| 4.1 | Understanding the organisation and its context | Strategy; Regulation | The standard asks organisations to determine their **role** (for example provider, producer, customer, partner) and to consider climate change as a relevant issue. Roles are covered in *Deploying and using AI you did not build*; climate is covered under societal and environmental impact in the *AI Ethics* chapter |
| 4.2 | Needs and expectations of interested parties | Ethics (stakeholder engagement); Regulation | Partial |
| 4.3, 4.4 | Scope and the AI management system | *Blueprint* (Appendix B), for the organisation; readiness assessment scope | |
| 5.1 | Leadership and commitment | Strategy; Governance (board and executive oversight) | |
| 5.2 | AI policy | Governance; Compliance; *Blueprint* (Appendix B), for the organisation | *AI Governance*, Section 3.1 (top-management AI policy), distinct from principles and the acceptable-use policy |
| 5.3 | Roles, responsibilities and authorities | Governance; Lifecycle roles | |
| 6.1.2, 6.1.3 | AI risk assessment and treatment | Governance (risk taxonomy, risk tools and risk management); *AI Compliance*, Section 4 (Statement of Applicability) | |
| 6.1.4 | AI system impact assessment | Ethics; Project lifecycle (Initiate and Plan) | |
| 6.2 | AI objectives | Strategy; principles | |
| 6.3 | Planning of changes | Adoption and Change Management; Lifecycle | |
| 7.1 | Resources | AI Readiness Assessment (Data, Technology, People pillars) | |
| 7.2, 7.3 | Competence and awareness | Literacy | |
| 7.4 | Communication | Adoption and Change Management; Literacy | |
| 7.5 | Documented information | Compliance (traceability matrix, model documentation) | |
| 8.1 to 8.4 | Operational planning; risk assessment, treatment and impact assessment in operation | Project Lifecycle; Governance | |
| 9.1 | Monitoring, measurement, analysis and evaluation | Operate and Monitor | |
| 9.2 | Internal audit | Governance (third line) | |
| 9.3 | Management review | *AI Governance*, Section 4.2 | |
| 10.1, 10.2 | Continual improvement; nonconformity and corrective action | *AI Governance*, Section 4.2 (corrective action); lessons learned; re-assessment | |

## Crosswalk: Annex A control areas to this guide

| Area | Topic | Where the guide covers it |
|---|---|---|
| A.2 | Policies related to AI | *Blueprint* (Appendix B), for the organisation (principles, use policy) |
| A.3 | Internal organisation (roles; reporting of concerns) | Governance structures; a real channel for raising concerns |
| A.4 | Resources for AI systems (data, tooling, computing, human) | AI Readiness Assessment pillars |
| A.5 | Assessing impacts of AI systems (individuals, groups, society) | Ethics; *Blueprint* (Appendix B), for a single project |
| A.6 | AI system life cycle (requirements, design, verification and validation, deployment, operation, technical documentation, event logs) | *AI Project Lifecycle*; *Securing AI systems: the language and the checks* (security) |
| A.7 | Data for AI systems (acquisition, quality, provenance, preparation) | Data Foundation pillar; Project lifecycle (design and develop) |
| A.8 | Information for interested parties (documentation, external reporting, incident communication) | Compliance (transparency, incident response); user and affected-person guidance |
| A.9 | Use of AI systems (responsible use processes and objectives; intended use) | **Individual level**; acceptable-use policy; Literacy; *Deploying and using AI you did not build*; *AI Project Lifecycle*, Section 3.4 (unintended uses) |
| A.10 | Third-party and customer relationships (allocating responsibilities, suppliers, customers) | Vendor and procurement due diligence |

## Where the framework goes beyond the standards

The crosswalks show how much of the standards the framework covers. The reverse question matters too, because the framework adds five things that neither standard addresses, or addresses only in part.

The first is **capability assessment**. The AI Readiness Assessment measures whether data, technology, people, process and portfolio are ready, and ranks the failure modes that the gaps create, whereas the standards assume that they are ready. The second is **adoption and change**. Whether people change how they work lies outside both standards, yet it is where most AI value is realised or lost. The third is **literacy as capability**: the standards require competence and awareness, while the framework treats literacy as a tiered programme that includes people affected by AI.

The fourth is **three levels of responsibility**, enterprise, project and individual, with personal accountability at the individual level. ISO/IEC 42001 touches this in A.9 but offers no model for individuals. The fifth is **project-level readiness**, where the AI Project Readiness Assessment scores a single project against its gate evidence.

## UK Government AI Playbook

Many UK public bodies and suppliers follow the government's AI Playbook; see *Crosswalk: AI Playbook for the UK Government*.

## NIST AI RMF, briefly

For organisations that use the NIST AI RMF instead of, or as well as, ISO/IEC 42001, the table shows the closest place in the framework for each of its four functions.

| Function | Closest place in the framework |
|---|---|
| Govern | Enterprise level: *AI Governance*; *Blueprint* (Appendix B), for the organisation |
| Map | Context and impact: Strategy, Ethics, and the Initiate and Plan stage of a project |
| Measure | Testing, evaluation and monitoring: Design, Deploy and Operate and Monitor stages |
| Manage | Risk treatment and operation: Governance (risk management), Operate and Monitor |

## Notes on sources

This guide cites ISO/IEC 42001:2023 by clause number and title only; obtain the standard from ISO or your national standards body. NIST publishes crosswalks between the AI RMF and other frameworks, including ISO/IEC 42001, on its AI Resource Center.
