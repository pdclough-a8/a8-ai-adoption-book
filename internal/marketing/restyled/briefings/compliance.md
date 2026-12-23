---
title: "AI Compliance"
section: briefing
order: 6
node: compliance
summary: "The lawful pillar: ISO/IEC 42001 and the NIST AI RMF, how to choose between them, building an internal compliance programme, and how this framework maps to the standards."
status: in-review
owner: Paul Clough
updated: 2026-12-23
---

# AI Compliance
### Standards, evidence and the internal programme that shows AI is used lawfully

---

> **Legal content.** This chapter summarises law and guidance as at December 2026, for general information. It is not legal advice and it does not decide whether a law applies to your organisation. Check the primary sources and take legal advice before you rely on it (see the notice at the front of the book).

**Where to start.** If you are new to AI compliance, begin with an inventory and an acceptable-use policy (Sections 6.2 and 6.6), and leave the standards until clients or regulators ask for them. If you already use AI, add risk classification and supplier checks (Sections 6.2 and 6.5). If your programme is established, go to documentation (Section 6.3), the choice of standard (Section 5) and the ISO/IEC 42001 crosswalks (Section 8).

This chapter covers the lawful pillar of Responsible AI. The *AI Regulation: EU & UK Focus* chapter sets out *what the law requires* in the EU and UK; this chapter asks the practical question that follows, which is *how an organisation builds and runs compliance* against those requirements and shows that it has done so. It explains what compliance is, how law, standards and this framework fit together, and what ISO/IEC 42001 and the NIST AI Risk Management Framework each offer. It then describes the parts of an internal programme, how they connect to the compliance functions that most organisations already have, and how far this framework takes an organisation towards ISO/IEC 42001. In practice, the first steps are to keep an inventory of AI in use, classify each system by risk, screen each use of personal data for a data protection impact assessment (DPIA), and review suppliers. The practice area moves fast: standards are being revised, notified-body capacity is growing, and what auditors expect is still settling.

## 1. What AI compliance is

**AI compliance** is the continuous, risk-based discipline of keeping an organisation's AI systems, their data, and their use aligned with applicable laws, regulations, standards and ethical commitments across the entire AI lifecycle, rather than a one-off sign-off before launch. It overlaps with **AI governance**, **AI risk management** and **AI ethics**, and the field describes how they fit together in two different ways.

**Model 1: governance as the umbrella.** AI governance is the broad set of policies, structures and oversight mechanisms directing responsible AI development and deployment. Risk management sits underneath it (identifying, assessing, mitigating and monitoring risk), and compliance is the evidence trail showing that the rules are followed. Put simply: *governance sets the rules, risk management finds and treats the hazards, compliance is the proof.*

**Model 2: three coequal pillars.** The other framing, which this book follows (see the *Responsible AI* chapter, Section 2.2), treats **ethics, compliance, and governance as three parallel, coequal pillars** under a "Responsible AI" umbrella. In this framing **AI ethics** is the *ethical* pillar, concerned with adherence to ethical principles and values beyond what any law strictly requires. **AI compliance** is the *lawful* pillar, concerned with alignment with binding laws, regulations and, on this narrower reading, mandatory obligations specifically. **AI governance** is an internal **risk → controls → assurance** cycle of identifying AI risk, putting controls in place and independently assuring that they work.

Neither model is "wrong": the terms are not standardised, and the choice often reflects how an organisation's GRC (governance, risk, compliance) structure was drawn before AI arrived. Either way, these functions share an inventory, documentation, and accountable owners, so treat them as one discipline, not three silos.

Whichever model an organisation follows, the substance of compliance is much the same. Five principles recur across regulatory text, standards and practitioner guidance: transparency about when and how AI is used; accountability, meaning that an identifiable person owns each system's outcomes; fairness, meaning that bias is identified and managed; privacy and data protection; and continuous risk management across the lifecycle rather than a single check before launch. The principles come from the EU's 2019 Ethics Guidelines for Trustworthy AI, the NIST AI RMF and the OECD AI Principles. The *Trustworthy AI* chapter (Section 3.1) shows how those sources line up, and much of compliance work consists of making and documenting the trade-offs between them deliberately.

### 1.1 Operational terms

A handful of operational terms recur throughout compliance work and the rest of this chapter:

- **AI lifecycle**: the full span from design and data collection, through development and training, testing, deployment and monitoring, to eventual decommissioning. Compliance obligations attach at every stage, not just at launch.
- **Human oversight / human-in-the-loop**: a genuine, effective ability for a person to understand, intervene in and override an AI system's outputs, as distinct from a nominal approval step that lets no one catch or correct errors.
- **Explainability vs. interpretability**: explainability is being able to describe, in terms that a person can use, why a system produced a given output; interpretability is a technical property of the model itself (how transparent its internal logic is). A system can be interpretable but poorly explained to end users, or a "black box" model can still be made explainable through post-hoc techniques.
- **Provenance**: the documented history of a system's data, training process and changes over time, which is the evidence on which both auditability and accountability depend.
- **Model drift**: the gradual degradation of an AI system's performance or behaviour as real-world data diverges from what it was trained and tested on, which is why compliance is continuous rather than a one-time check.
- **Shadow AI**: AI tools adopted and used inside an organisation without any governance or approval process, such as staff pasting data into a public chatbot. It is one of the most common practical compliance gaps, because you cannot govern a system that you don't know exists.
- **Algorithmic/AI impact assessment**: a documented evaluation of a system's likely effects on people before deployment, sometimes combined with a DPIA; see the *AI Ethics* chapter, Section 4.1.
- **Conformity assessment**: the formal process of checking and evidencing whether a system meets a defined set of requirements. The *AI Regulation: EU & UK Focus* chapter (Section 4.5) explains how it works under the EU AI Act.

---

## 2. Regulation, standards and this framework

Three layers bear on an AI compliance programme, and each does a different job. Regulation sets a boundary that the organisation does not design. Standards set out auditable requirements and controls. This framework connects those requirements to the capability-building, people and delivery work that makes them work in practice. The table summarises the three.

| Layer | What it gives you | Examples |
|---|---|---|
| **Regulation** | A boundary the organisation does not design | EU AI Act, UK GDPR, sector regulators |
| **Standards** | Auditable requirements and controls you select, implement and can be certified or assessed against | ISO/IEC 42001, NIST AI RMF, ISO/IEC 23894 (AI risk management), ISO/IEC 38507 (governance of AI) |
| **This framework** | A practical way to connect management and risk requirements to capability-building, people and delivery | Strategy, readiness, literacy, adoption, Responsible AI at enterprise, project and individual level |

In other words, standards set out what a well-run AI management system must contain. The framework helps an organisation choose a standard, get ready to implement it, and make it work from the board to the individual user. Implementing ISO/IEC 42001 is one thing that it supports, not the whole of it. For a UK organisation, the *AI Regulation: EU & UK Focus* chapter (Section 1.2) shows which laws bind and which standards are voluntary.

The layers are separate in law. **ISO/IEC 42001 certification does not establish AI Act compliance.** It is a management-system standard, not a harmonised AI Act standard that automatically supplies a presumption of conformity. Applicable harmonised standards can provide such a presumption for the requirements they cover. Treat management-system certification as evidence within a wider compliance assessment, not as a substitute for it.

---

## 3. ISO/IEC 42001 - the AI management system standard

ISO/IEC 42001 is the first International Standard for AI management systems. Its requirements and guidance help organisations that develop, provide or use AI systems manage AI-related risks while supporting innovation, trust and accountability. Certification is optional: the standard can be used as a reference without certifying.

**Structure.** ISO/IEC 42001 is a certifiable management-system standard, meaning one that sets out how an organisation runs and reviews its own controls. Its requirements are set out in clauses 4 to 10 (context, leadership, planning, support, operation, performance evaluation and improvement), and they are mandatory if the organisation claims conformity, that is, that it meets the standard. It is built on a Plan-Do-Check-Act framework (a repeating cycle of planning, doing, checking and improving) modelled on ISO 9001 (quality) and ISO 27001 (information security). It covers risk assessment, data governance, transparency and ongoing oversight of AI activities, with 38 reference controls in nine areas (Annex A).

The Annex A controls are not, however, a checklist to complete. Instead, the organisation (1) assesses its AI risks (clauses 6.1.2 and 6.1.3); (2) determines which controls are necessary to treat them; (3) checks that choice against Annex A so nothing necessary is missed; and (4) records the result in a **Statement of Applicability** (a document that lists which controls apply and why). It may add controls beyond Annex A. Annex B gives implementation guidance for the controls, and Annex C lists example AI objectives and risk sources.

*Where it sits in the pillar model:* ISO 42001 spans the pillars. Its leadership, policy and roles requirements (clause 5, A.2, A.3) and its risk and audit cycle are **AI governance**. Its documentation and evidence controls (7.5, A.5 to A.8) serve as evidence of **AI compliance**, though the standard is not a legal instrument. Its impact assessment and responsible-use objectives (A.5, A.9) support **AI ethics**.

**How it fits with other ISO management systems:** its Harmonized Structure (the common clause layout shared by ISO management system standards) eases integration with ISO 9001 and ISO/IEC 27001, so an organisation already running an ISMS or QMS can share much of the governance work (document control, internal audit, management review, corrective action).

**Certification practicalities:**
- Certification is voluntary. ISO itself does not certify organisations; independent, accredited certification bodies such as BSI, DNV, Schellman, KPMG and A-LIGN do.
- Published cost estimates cluster around $20,000-$60,000 for the certification effort (audit fees roughly $5,000-$20,000 plus the cost of internal build and consulting), with surveillance audits adding roughly 20-30% of the initial fee per year.
- Certification typically takes 6-12 months, with annual surveillance audits to maintain it.
- Major cloud and AI providers, including AWS, Anthropic and Microsoft, hold it. Check vendors' certification status in due diligence (see Section 6.5).

**Relationship to the EU AI Act:** management-system records can support AI Act evidence, but no authoritative percentage of coverage is established here. Map the obligations for the organisation's role and systems individually; certification does not establish product conformity or legal compliance.

**Related ISO/IEC standards:**
- **ISO/IEC 22989**: AI concepts and terminology, the shared vocabulary (including the roles ISO/IEC 42001 refers to), freely available from ISO's publicly available standards.
- **ISO/IEC 5338**: AI system life cycle processes.
- **ISO/IEC 23894** (AI risk management guidance, complementing the risk requirements in ISO/IEC 42001) and **ISO/IEC 38507** (governance implications of AI use, to which ISO/IEC 42001 points for AI policy): see the *AI Governance* chapter, Section 5.

---

## 4. NIST AI Risk Management Framework (AI RMF)

The US National Institute of Standards and Technology's framework is voluntary, not certifiable and not jurisdiction-specific, so international organisations widely use it alongside ISO 42001. It supports the whole risk, controls and assurance cycle, as well as governance and documentation, but it does not itself impose legal obligations.

**Core structure:** the framework is organised around four functions, **Govern, Map, Measure, Manage**, applied across the lifecycle. They are non-sequential and adaptable, not a prescribed checklist or a guarantee of trustworthiness.

**Companion profiles:** NIST has extended the core framework with profiles for particular technologies and settings.
- NIST-AI-600-1, the Generative AI Profile (July 2024), applies the AI RMF's risk-management principles to generative AI. It covers 12 risks specific to generative systems, including hallucination or confabulation, data poisoning, prompt injection, IP concerns and over-reliance. Each risk is mapped to the four core functions.
- As of 2026, an Agentic Profile is in development for autonomous AI agents. NIST's Center for AI Standards and Innovation (CAISI) is running an AI Agent Standards Initiative covering identity and authorisation, security and risk management, and monitoring and logging. An AI Agent Interoperability Profile is planned for Q4 2026.
- A concept note for a Trustworthy AI Profile for Critical Infrastructure appeared in April 2026. A preliminary draft Cyber AI Profile (NIST IR 8596) connects AI risk management with the Cybersecurity Framework 2.0.

**The Playbook and ARIA:** NIST's **AI RMF Playbook** suggests practical actions for the framework's categories and subcategories. The **ARIA** programme (Assessing Risks and Impacts of AI) develops methods, tools and measurements for assessing AI risk and impact in realistic settings.

**Crosswalks:** NIST crosswalks map the AI RMF to other frameworks including ISO 42001, the EU AI Act, and Singapore's AI Verify, showing that the same control evidence can satisfy several frameworks.

**Practical distinction from ISO 42001:** the AI RMF is a *risk-management methodology* (how to think about and reduce AI risk); ISO 42001 is a *management-system standard* (how to structure, document, and certify overall AI governance). Many organisations run both: NIST AI RMF to structure risk thinking, ISO 42001 for the certifiable management system.

**The limits of both standards.** Both address organisational capability as well as controls. ISO/IEC 42001 includes resources, competence, awareness and communication, and NIST's GOVERN function includes training and organisational culture. However, neither is a complete implementation manual for the strategy, use-case and change work described in this book. Nor does either replace legal advice or, by itself, give a presumption of conformity with the EU AI Act.

---

## 5. Choosing a standard

Which standard fits depends on what the organisation needs it for. Choosing the standard on which to base the programme is a compliance decision made at enterprise level, and the table sets out the usual choices.

| If... | Consider |
|---|---|
| Clients, regulators or procurement teams ask for certifiable assurance | ISO/IEC 42001 |
| You already run ISO 27001 or ISO 9001 | ISO/IEC 42001: it shares the harmonised management-system structure, so document control, internal audit and management review can be reused |
| You want a risk methodology and a shared vocabulary first, or work with US organisations | NIST AI RMF |
| You are mature and global | Both: NIST AI RMF to structure risk thinking, ISO/IEC 42001 as the certifiable management system around it |
| You are a smaller organisation starting out | Neither at first: use *AI Adoption for Smaller Organisations*, and revisit when clients or regulators ask |

Whichever standard is chosen, the AI Readiness Assessment shows whether the prerequisites that a management system needs (data, governance, people, process) are in place, and so informs the choice and the effort.

---

## 6. Building an internal AI compliance programme

Standards describe what has to be shown; an internal programme is what produces it. Whichever standard an organisation bases its programme on, a working programme generally needs the components below.

### 6.1 Governance structure
The structure is the one the *AI Governance* chapter (Section 3.2) sets out: a **named accountable owner** for AI risk, as ISO 42001's ownership requirements and sector regulators both expect. It also needs a cross-functional **AI working group** (sometimes called a steering or governance committee), because AI risk does not sit neatly in one existing function. Finally, it needs clear **escalation paths** to senior management or the board for high-risk systems.

### 6.2 Inventory and risk classification
Compliance starts with knowing what AI the organisation has, which means a live **AI inventory** covering internally built systems, procured and vendor AI, and AI embedded inside other software that the organisation buys. This last category is very commonly missed.

Next comes a **methodology for classifying risk** that maps each system against the EU AI Act's four tiers. They are a detailed public taxonomy and a useful benchmark, even for UK-only deployments, but they are a legal classification for EU purposes and not a measure of how rigorous your own risk assessment is. Every system then needs a written **classification rationale**, including systems classified as *not* high-risk, because regulators and auditors will ask why, not just what. Record at the same time the organisation's role for each system (provider, deployer or another role), whether it has an EU connection, and which sector regulator's guidance applies; the *AI Regulation: EU & UK Focus* chapter (Sections 1.1, 4.3 and 5) explains each.

### 6.3 Documentation
Documentation is what turns the programme into evidence that can be shown to an auditor or regulator. A working programme typically keeps:

- **Technical documentation** per system: design, architecture, the provenance of training, validation and testing data, performance metrics, testing results, known limitations.
- **Data governance records**: lawful basis for personal data processing, data quality/bias checks, retention.
- **A data flow mapping exercise**: a named technique from the ICO's AI and Data Protection Risk Toolkit that documents the data flowing in, through and out of an AI system. It is used to confirm that a lawful basis exists at every point and that no purpose creep has occurred as the system evolves. It is cheap to produce and useful as evidence, distinct from the higher-level data governance records above.
- **Human oversight design**: what a person can and does do to intervene (see the *AI Governance* chapter for the test of genuine oversight).
- **Compliance-to-evidence traceability matrix**: a map of each applicable legal or standard requirement to the document, process or test result that satisfies it. It is the single most useful document for both internal review and external audit.

**Document control.** Treat AI records as controlled documents, each with an owner, version, date, approval, and a defined place, access and retention period, so that it is available, protected and current (ISO/IEC 42001, clause 7.5). Keep as evidence the records that the standard calls for: scope, policy, objectives, risk assessment and treatment results, impact assessments, competence, monitoring, audits, management reviews and corrective actions.

### 6.4 Risk management lifecycle
Risk management runs before, at and after deployment, as the *AI Governance* chapter (Section 4.2) describes. For compliance, deployment is the stage that adds legal documents: conformity assessment and CE marking where legally required, and registration in relevant databases, such as the EU AI database for high-risk systems. After deployment, change-management triggers flag any "substantial modification" that requires re-assessment (*AI Regulation: EU & UK Focus*, Section 4.5).

### 6.5 Third-party and vendor AI risk management
Most organisations use far more third-party AI, through SaaS, embedded features and foundation-model APIs, than they build. A programme therefore needs vendor due diligence and contractual terms that cover certification (such as ISO 42001), documentation, data use, liability, audit rights and incident notification (the questions are in *Deploying and using AI you did not build*, Section 4). It also needs ongoing monitoring, because vendors' AI systems change frequently (model updates, feature additions) and a one-time due diligence check is not sufficient.

### 6.6 Training and acceptable use
Training starts with AI literacy for all staff, which is a legal duty under Article 4 of the EU AI Act where the Act applies and good practice elsewhere (see the *AI Literacy* chapter). Anyone building, procuring or approving AI systems also needs role-specific training. Alongside both, staff need clear internal guidance on acceptable use, such as what can and cannot go into public generative AI tools. This is directly relevant given the UK legal sector warnings covered in the *AI Regulation: EU & UK Focus* chapter, Section 5.3.

### 6.7 Monitoring, audit and incident response
A programme also needs to know whether it is working and how to respond when something goes wrong. That calls for:

- Periodic internal audit of the AI management system itself, not just individual AI systems.
- A defined AI incident response process, including who decides whether an incident triggers a regulatory notification obligation.
- Metrics and reporting up to the governance committee or board, covering utilisation, incidents, audit findings and outstanding remediation.

### 6.8 UK data protection and equality records

For UK organisations, four records sit alongside the programme above. The *AI Regulation: EU & UK Focus* chapter (Section 3.2) explains the law behind each.

- **Record of processing activities.** Where personal data is involved, UK GDPR Article 30 requires most organisations to keep a record of processing activities (ROPA) that gives the purposes, data categories, recipients, transfers, retention and security measures. Cross-refer each entry to the AI inventory and to any DPIA. The [ICO's guidance on documentation](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/guide-to-accountability-and-governance/documentation/) explains what to record.
- **DPIA screening.** Record the screening decision for each use. The [ICO's guidance on AI](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/ai-and-data-protection-risk-toolkit/) expects many AI systems that use personal data to need a DPIA, because of their novelty, scale or impact (Information Commissioner's Office, n.d.).
- **Automated decisions.** Where a system makes or informs significant decisions about people, record the type of decision, the human involvement and the safeguards in place under Articles 22A to 22D of the UK GDPR. Human involvement must be meaningful and not a rubber stamp.
- **Discrimination testing.** Test for discrimination under the Equality Act 2010, against protected characteristics, especially where AI is used in hiring, lending or access to services. Keep the test results and any mitigations as evidence.

### 6.9 Common challenges at a glance

| Challenge | Practical step |
|---|---|
| It is unclear whether EU law applies | Ask whether the system is placed on the EU market, whether its output is used in the EU, and whether EU-based staff use it, and revisit the answers when the use changes |
| Embedded vendor AI is missed | Include AI inside bought software in the inventory |
| Dates keep moving | Start the inventory and classification now, and check the Official Journal before relying on a date |
| Residency claims are over-trusted | Match the data tier to the tool and the account, and record approvals for each model and setting |
| Vendor defaults change unnoticed | Name an owner to re-check settings after each vendor release and at least quarterly |
| A parallel compliance bureaucracy grows | Extend data protection, security, procurement and audit, which already cover much of the ground (Section 7) |

---

## 7. Where AI compliance connects to existing compliance functions

Few of these programme components need to start from nothing, because existing compliance functions already cover much of the ground:

| Existing function | Overlap with AI compliance |
|---|---|
| **Data protection / DPO** | DPIAs, significant automated decisions (UK Articles 22A-22D; EU Article 22), lawful basis and cross-border transfers - see *AI Regulation: EU & UK Focus*, Section 3.2 |
| **Ethics / responsible business functions** | Where an organisation runs a distinct AI ethics review (per the three-pillar model in Section 1) - e.g. an ethics board or review panel - it typically shares the same impact-assessment process as DPIAs and conformity assessments, just applying a broader values-based lens rather than a strictly legal one |
| **Information security** | AI-specific security risks (prompt injection, data poisoning, model theft) sit naturally alongside existing ISMS/ISO 27001 programmes; NIST's Cyber AI Profile is designed explicitly to connect the two |
| **Model risk management** (financial services) | Existing model risk frameworks (e.g. under PRA SS1/23, the Prudential Regulation Authority's model risk principles for banks) are the natural home for AI model governance in banks/insurers - regulators are explicit that AI should be governed there rather than through new bespoke rules |
| **Procurement / third-party risk** | AI vendor due diligence extends existing supplier risk assessment processes |
| **Internal audit** | AI management system audits (whether or not formally ISO 42001-certified) fit the existing internal audit cycle |
| **Product/quality (regulated products)** | Medical devices, other regulated products with embedded AI fit into existing QMS and regulatory affairs processes (see the MHRA/MDR discussion in the *AI Regulation: EU & UK Focus* chapter, Section 5.2) |

**Practical implication:** do not build AI governance as a separate silo. The most durable programmes extend existing compliance infrastructure (documentation habits, audit cycles, escalation paths, accountable-owner models) to AI risk rather than create a parallel bureaucracy.

---

## 8. Working towards ISO/IEC 42001 with this framework

This section is reference material for organisations that have chosen ISO/IEC 42001, or that use the NIST AI RMF. It sets out how far the framework takes an organisation, what is left to do, and where in this book each part of the standard is covered.

### 8.1 How far the framework takes you

This book helps an organisation prepare, but reading or following it does not establish conformity. The remaining work may include substantive changes to responsibilities, controls, resources and operation, not merely documentation. Only a scoped gap assessment against the applicable standard can establish what is missing.

The crosswalks in Sections 8.4 and 8.5 identify related material for clause groups 4 to 10 and Annex A control areas A.2 to A.10. They are the author's thematic mapping, not an independent assessment of completeness. A chapter reference does not show that every requirement has been explained or implemented. Coverage is thinner in two places. Interested parties (clause 4.2) is only partly covered, and security and robustness, expected within the AI system life cycle (A.6), was the other area with less coverage. *Securing AI systems: the language and the checks* covers AI-specific threats and the checks for them. *Templates: draft AI management documents* gives draft templates for the records that the standard expects (scope, policy, register, risk log, impact note, supplier check, review note and more).

### 8.2 What is left to do

Six steps identify and address the remaining work:

1. **Select and justify your controls.** Work through Annex A against your own risk assessment and record which controls apply and why, in a Statement of Applicability.
2. **Write things down to the standard's expectations.** Scope, AI policy, risk and impact assessment results, objectives, competence, monitoring, audit and review records should all be under document control. The draft templates help.
3. **Run it, and keep the evidence.** Keep records of a management review that has actually been held, corrective actions taken, and monitoring results over time.
4. **Run an internal audit.** This is a planned, recorded check by someone who did not do the work.
5. **Read the standard itself.** Some details need the text, for example the standard's expectations about your role and about climate change as a relevant issue.
6. **Certification, if you want it.** An accredited certification body decides whether you meet the standard. This book cannot do that or predict the result.

### 8.3 Where the framework goes beyond the standards

The framework provides additional practical methods in five areas. These complement the standards; they are not evidence that the underlying topics are absent from them.

The first is **capability assessment**: the AI Readiness Assessment organises discussion of data, technology, people, process and portfolio, with heuristic ratings of failure risks. The second is **adoption and change**: this book gives practical methods for changing workflows and supporting users. The third is **literacy as capability**, presented as a tiered programme that includes people affected by AI.

The fourth is **three levels of responsibility**, enterprise, project and individual, with personal accountability at the individual level. ISO/IEC 42001 touches this in A.9 but offers no model for individuals. The fifth is **project-level readiness**, where the AI Project Readiness Assessment scores a single project against its gate evidence. Many UK public bodies and suppliers also follow the government's AI Playbook, which *Crosswalk: AI Playbook for the UK Government* compares with the framework in the same way.

### 8.4 Crosswalk: ISO/IEC 42001 clauses to this book

The two crosswalks give the detail behind Section 8.1, first for the clauses and then for the Annex A control areas. References are to clause numbers and titles only, so read the standard for the requirements. In both crosswalks, a short name such as "Governance" or "Ethics" means the chapter on that topic.

| Clause | Topic | Where the book covers it | Notes |
|---|---|---|---|
| 4.1 | Understanding the organisation and its context | Strategy; Regulation | The standard asks organisations to determine their **role** (for example provider, producer, customer, partner) and to consider climate change as a relevant issue. Roles are covered in *Deploying and using AI you did not build*; climate is covered under societal and environmental impact in the *AI Ethics* chapter |
| 4.2 | Needs and expectations of interested parties | Ethics (stakeholder engagement); Regulation | Partial |
| 4.3, 4.4 | Scope and the AI management system | *Blueprint* (Appendix B), for the organisation; readiness assessment scope | |
| 5.1 | Leadership and commitment | Strategy; Governance (board and executive oversight) | |
| 5.2 | AI policy | Governance; Compliance; *Blueprint* (Appendix B), for the organisation | *AI Governance*, Section 3.1 (top-management AI policy), distinct from principles and the acceptable-use policy |
| 5.3 | Roles, responsibilities and authorities | Governance; Lifecycle roles | |
| 6.1.2, 6.1.3 | AI risk assessment and treatment | Governance (risk taxonomy, risk tools and risk management); Section 3 of this chapter (Statement of Applicability) | |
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
| 10.1, 10.2 | Continual improvement; nonconformity and corrective action | *AI Governance*, Section 4.2 (corrective action); lessons learned; re-assessment; the review note and its cadence in *Templates: draft AI management documents* | |

### 8.5 Crosswalk: Annex A control areas to this book

| Area | Topic | Where the book covers it |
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

### 8.6 The NIST AI RMF functions in this framework

For organisations that use the NIST AI RMF instead of, or as well as, ISO/IEC 42001, the table shows the closest place in the framework for each of its four functions.

| Function | Closest place in the framework |
|---|---|
| Govern | Enterprise level: *AI Governance*; *Blueprint* (Appendix B), for the organisation |
| Map | Context and impact: Strategy, Ethics, and the Initiate and Plan stage of a project |
| Measure | Testing, evaluation and monitoring: Design, Deploy and Operate and Monitor stages |
| Manage | Risk treatment and operation: Governance (risk management), Operate and Monitor |

**Notes on sources.** This book cites ISO/IEC 42001:2023 by clause number and title only; obtain the standard from ISO or your national standards body. The editorial check used ISO's public description, not the full licensed normative text, so the detailed clause and control mappings require specialist confirmation before reliance. NIST publishes crosswalks between the AI RMF and other frameworks, including ISO/IEC 42001, on its AI Resource Center.

---

## 9. Professional certification for AI compliance practitioners

For organisations building internal capability or hiring for AI compliance roles, the main credential as of 2026 is the **IAPP AIGP (Artificial Intelligence Governance Professional)**. It demonstrates competency in AI development, ethical AI deployment and best practice in AI management for safety and trust. It is aimed at professionals across compliance, privacy, security, risk management, legal, HR and governance, as well as data scientists, AI project managers, business analysts, product owners and model-ops teams. Because it aligns directly with the principles of the EU AI Act, the OECD AI Framework and the NIST AI Risk Management Framework, it is a reasonable single reference point for staff who need working fluency across all three. There are no formal prerequisites, though experience in AI, privacy, or data governance and compliance helps. The exam takes 3 hours and has 100 questions. A close alternative is the **EXIN AI Compliance Professional** credential, with similar coverage and slightly different emphasis.

The AIGP sits alongside the IAPP's privacy credentials (CIPP/E, CIPM, etc.). Given the overlap described in Section 7, privacy and data protection professionals are a natural talent pool to extend into AI governance.

---

## 10. Practical compliance checklist

Adapt each item to the organisation's context.

1. **Inventory** all AI systems (built, procured, embedded) and assign an accountable owner for each.
2. **Classify risk** against the EU AI Act's four tiers, in writing, even for UK-only or non-EU systems - it is the most detailed public benchmark available.
3. **Choose the standard to base the programme on** (Section 5): ISO/IEC 42001 if you want a certifiable management system; NIST AI RMF (plus relevant profiles) if you want a risk-methodology-first approach; most mature programmes use both.
4. **Build the traceability matrix** - map every applicable legal requirement and framework control to the evidence that satisfies it.
5. **Determine the conformity assessment route** for any EU high-risk systems: self-assessment or notified body, and start early, given the 6-12 month timelines for third-party assessment (*AI Regulation: EU & UK Focus*, Section 4.5).
6. **Extend, don't duplicate**, existing compliance infrastructure (DPO, InfoSec, model risk, internal audit, procurement) to cover AI risk.
7. **Formalise vendor AI due diligence** - certification status, data-use terms, audit rights, ongoing monitoring.
8. **Train staff** - general AI literacy plus role-specific training for builders/approvers.
9. **Establish incident response and monitoring** - drift detection, incident logging, a defined path to determine whether an incident triggers a regulatory notification.
10. **Review quarterly** - classification, documentation, and framework alignment all need to keep pace with fast-moving regulation and standards.

---

## 11. References

British Standards Institution. (n.d.). *ISO 42001 AI management system*. https://www.bsigroup.com/en-US/products-and-services/standards/iso-42001-ai-management-system/

DNV. (n.d.). *ISO/IEC 42001 certification*. https://www.dnv.com/services/iso-iec-42001-artificial-intelligence-ai--250876/

European Commission. (n.d.). *Ethics guidelines for trustworthy AI*. https://digital-strategy.ec.europa.eu/en/library/ethics-guidelines-trustworthy-ai

Information Commissioner's Office. (n.d.). *AI and data protection risk toolkit*. https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/ai-and-data-protection-risk-toolkit/

International Association of Privacy Professionals. (n.d.). *AI governance hub*. https://iapp.org/ai-governance

International Association of Privacy Professionals. (n.d.). *AIGP certification*. https://iapp.org/certify/aigp

International Organization for Standardization. (n.d.). *ISO/IEC 42001 explained*. https://www.iso.org/home/insights-news/resources/iso-42001-explained-what-it-is.html

National Institute of Standards and Technology. (n.d.). *AI Resource Center*. https://airc.nist.gov/

National Institute of Standards and Technology. (2023). *Artificial intelligence risk management framework (AI RMF 1.0)* (NIST AI 100-1). https://www.nist.gov/itl/ai-risk-management-framework

National Institute of Standards and Technology. (n.d.). *AI risk management framework*. https://www.nist.gov/itl/ai-risk-management-framework

National Institute of Standards and Technology. (n.d.). *AI risks and trustworthiness*. https://airc.nist.gov/airmf-resources/airmf/3-sec-characteristics/

Organisation for Economic Co-operation and Development. (n.d.). *AI principles*. https://www.oecd.org/en/topics/ai-principles.html
