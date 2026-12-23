---
title: "AI Compliance"
section: briefing
order: 6
node: compliance
summary: "The lawful pillar: ISO/IEC 42001, the NIST AI RMF, EU AI Act conformity assessment and building an internal compliance programme."
status: in-review
owner: Paul Clough
updated: 2026-11-18
---

# AI Compliance
### Frameworks, standards and governance practice for organisations developing or deploying AI

---

> **Legal content.** This chapter summarises law and guidance as at December 2026, for general information. It is not legal advice and it does not decide whether a law applies to your organisation. Check the primary sources and take legal advice before you rely on it (see the notice at the front of the book).

**Where to start.** If you are new to AI compliance, begin with an inventory and an acceptable-use policy (Sections 7.2 and 7.6). If you already use AI, add risk classification and supplier checks (Sections 7.2 and 7.5). If your programme is established, go to traceability (Section 7.3), ISO/IEC 42001 (Section 4) and NIST (Section 5).

## 1. Purpose and scope

This chapter covers the lawful pillar of Responsible AI, where one distinction is worth drawing at the outset. The *AI Regulation: EU & UK Focus* chapter, in this part, sets out *what the law requires* in the EU and UK, sector by sector. This chapter asks the practical question that follows: *how organisations build and run compliance* against those requirements. It covers the frameworks, standards, roles, documentation and processes that turn legal obligations into an operating AI governance programme.

It starts with what AI compliance is and the concepts that recur across every framework. It then covers the two main voluntary standards (ISO/IEC 42001 and the NIST AI Risk Management Framework), conformity assessment and CE marking for high-risk AI under the EU AI Act, and the building blocks of an internal programme. It ends with the links to existing compliance functions such as data protection, information security and model risk, and with professional certification for the people doing this work.

In practice, the first steps are to keep an inventory of AI in use, classify each system by risk, check whether a data protection impact assessment (DPIA) is needed where personal data is involved, and review suppliers. A DPIA is required where processing is likely to result in a high risk to people. The ICO's guidance on AI suggests that many uses of AI that involve personal data will meet that test, so each use needs to be screened (Information Commissioner's Office, n.d.). The rest of this chapter explains the law and standards behind those steps and how to build them into a programme.

**Caveat:** this practice area moves fast. Standards are being revised, notified-body capacity is scaling, and "what auditors expect" is settling.

---

## 2. What AI compliance actually is - core concepts

**AI compliance** is the continuous, risk-based discipline of keeping an organisation's AI systems, their data, and their use aligned with applicable laws, regulations, standards and ethical commitments across the entire AI lifecycle, rather than a one-off sign-off before launch. It overlaps with **AI governance**, **AI risk management** and **AI ethics**, and the field describes how they fit together in two different ways.

**Model 1: governance as the umbrella.** AI governance is the broad set of policies, structures and oversight mechanisms directing responsible AI development and deployment. Risk management sits underneath it (identifying, assessing, mitigating and monitoring risk), and compliance is the evidence trail showing that the rules are followed. Put simply: *governance sets the rules, risk management finds and treats the hazards, compliance is the proof.*

**Model 2: three coequal pillars.** The other framing (see Section 2.2 and the *Responsible AI* chapter) treats **ethics, compliance, and governance as three parallel, coequal pillars** under a "Responsible AI" umbrella. In this framing **AI ethics** is the *ethical* pillar, concerned with adherence to ethical principles and values beyond what any law strictly requires. **AI compliance** is the *lawful* pillar, concerned with alignment with binding laws, regulations and, on this narrower reading, mandatory obligations specifically. **AI governance** is an internal **risk → controls → assurance** cycle of identifying AI risk, putting controls in place and independently assuring that they work, which in practice makes it closer to a *robustness* pillar.

Neither model is "wrong": the terms are not standardised, and the choice often reflects how an organisation's GRC (governance, risk, compliance) structure was drawn before AI arrived. Either way, these functions share an inventory, documentation, and accountable owners, so treat them as one discipline, not three silos.

### 2.1 The five widely-cited core principles

Whichever model an organisation follows, the substance of compliance is much the same. Five principles recur across regulatory text, standards and practitioner guidance:

1. **Transparency**: being clear about when AI is used, what it does, and its limitations, to the people affected by it and to regulators.
2. **Accountability**: an identifiable person or function owns the outcome of an AI system, and can explain and justify decisions about its design, deployment and monitoring.
3. **Fairness**: actively identifying and managing bias so AI systems do not produce discriminatory or inequitable outcomes across different groups.
4. **Privacy and data protection**: lawful, minimised, and secure handling of the personal data an AI system is trained on or processes.
5. **Continuous risk management**: treating risk assessment as an ongoing lifecycle activity (pre-deployment, at deployment, and post-deployment monitoring), not a single pre-launch gate.

### 2.2 The EU's "Lawful, Ethical, Robust" model - the direct source of the three-pillar structure

The European Commission's **High-Level Expert Group on AI (AI HLEG)** informs this book's three-pillar model, but does not itself define an ethics/compliance/governance split. Its **Ethics Guidelines for Trustworthy AI** (April 2019) identify three components, each "necessary but not sufficient" on its own and intended to "work in harmony and overlap" throughout the lifecycle:

1. **Lawful**: respecting all applicable laws and regulations.
2. **Ethical**: respecting ethical principles and values, going beyond legal compliance.
3. **Robust**: sound from both a technical and a social perspective, so that even well-intentioned systems don't cause unintentional harm.

The Guidelines set out **seven key requirements**: human agency and oversight; technical robustness and safety; privacy and data governance; transparency; diversity, non-discrimination and fairness; societal and environmental well-being; and accountability. In 2020, the AI HLEG added the **Assessment List for Trustworthy AI (ALTAI)**, a self-assessment checklist for each requirement.

This book adapts the lawful and ethical components into compliance and ethics, with governance coordinating responsibilities, risk, controls and assurance. Robustness also requires technical and operational evidence; it is not equivalent to governance. The guidelines influenced the EU AI Act, which acknowledges them in Recital 27.

### 2.3 NIST's seven characteristics of "trustworthy AI"

Where the HLEG gives the institutional definition, the most widely cited technical definition of a compliant, well-governed AI system comes from NIST AI 100-1, the foundational document of the NIST AI Risk Management Framework (AI RMF). It defines seven **interacting and sometimes competing characteristics to balance for the system's context**. The *Trustworthy AI* chapter sets out these characteristics with the trade-offs between them. Compliance work largely consists of making and documenting those trade-offs deliberately.

### 2.4 The OECD AI Principles - the shared starting point

Most of these concepts trace back to the **OECD AI Principles** (adopted 2019, updated May 2024). They are the first intergovernmental AI standard and, although non-binding, the acknowledged common ancestor of the EU AI Act, the NIST AI RMF and most national AI strategies. The Principles comprise five values-based principles (inclusive growth, sustainable development and well-being; human rights, democratic values and fairness, including privacy; transparency and explainability; robustness, security and safety; and accountability), together with five recommendations to policymakers. Since the 2024 update, which added language on general-purpose and generative AI, information integrity and AI-amplified misinformation, 47 governments, including the EU and all OECD members, adhere to them.

### 2.5 Key operational concepts worth knowing

Beyond the principles, a handful of operational terms recur throughout compliance work and the rest of this chapter:

- **AI lifecycle**: the full span from design and data collection, through development and training, testing, deployment and monitoring, to eventual decommissioning. Compliance obligations attach at every stage, not just at launch.
- **Human oversight / human-in-the-loop**: a genuine, effective ability for a person to understand, intervene in and override an AI system's outputs, as distinct from a nominal approval step that lets no one catch or correct errors.
- **Explainability vs. interpretability**: explainability is being able to describe, in terms that a person can use, why a system produced a given output; interpretability is a technical property of the model itself (how transparent its internal logic is). A system can be interpretable but poorly explained to end users, or a "black box" model can still be made explainable through post-hoc techniques.
- **Provenance**: the documented history of a system's data, training process and changes over time, which is the evidence on which both auditability and accountability depend.
- **Model drift**: the gradual degradation of an AI system's performance or behaviour as real-world data diverges from what it was trained and tested on, which is why compliance is continuous rather than a one-time check.
- **Shadow AI**: AI tools adopted and used inside an organisation without any governance or approval process, such as staff pasting data into a public chatbot. It is one of the most common practical compliance gaps, because you cannot govern a system that you don't know exists.
- **Algorithmic/AI impact assessment**: a documented evaluation of a system's likely effects on people before deployment, sometimes combined with a data protection impact assessment (DPIA); see the *AI Ethics* chapter, Section 4.1.
- **Conformity/conformity assessment**: the formal process of checking and evidencing whether a system meets a defined set of requirements (see Section 6 for how this works under the EU AI Act).

---

## 3. Binding law and voluntary standards at a glance

With the concepts in place, the next question is which instruments bind an organisation and which are voluntary but expected. The table sets them out by jurisdiction.

| | **Legally binding** | **Voluntary but expected** |
|---|---|---|
| EU | EU AI Act (Regulation 2024/1689, as amended) | ISO/IEC 42001, harmonised standards (EU-recognised standards that give a presumption of conformity; in development), codes of practice |
| UK | Sector rules (FCA, MHRA, ICO, etc.) applied to AI under existing law | ISO/IEC 42001, NIST AI RMF, AI assurance frameworks |
| Global/cross-border | Varies by jurisdiction | ISO/IEC 42001, NIST AI RMF, OECD AI Principles |

**ISO/IEC 42001 certification does not establish AI Act compliance.** It is a management-system standard, not a harmonised AI Act standard that automatically supplies a presumption of conformity. Applicable harmonised standards can provide such a presumption for the requirements they cover. Treat management-system certification as evidence within a wider compliance assessment, not as a substitute for it.

---

## 4. ISO/IEC 42001 - the AI management system standard

Certification is optional: the standard can be used as a reference without certifying.

ISO/IEC 42001 is the first International Standard for AI management systems. Its requirements and guidance help organisations that develop, provide or use AI systems manage AI-related risks while supporting innovation, trust and accountability.

*Where it sits in the pillar model:* ISO 42001 spans the pillars. Its leadership, policy and roles requirements (clause 5, A.2, A.3) and its risk and audit cycle are **AI governance**. Its documentation and evidence controls (7.5, A.5 to A.8) serve as evidence of **AI compliance**, though the standard is not a legal instrument. Its impact assessment and responsible-use objectives (A.5, A.9) support **AI ethics**. Choosing which standard to base the programme on is a compliance decision made at enterprise level. See *Framework and standards* for the clause-by-clause relationship.

**Structure:** ISO/IEC 42001 is a Type-A management system standard, which means that organisations can be third-party certified against it. It is built on a Plan-Do-Check-Act framework (a repeating cycle of planning, doing, checking and improving) modelled on ISO 9001 (quality) and ISO 27001 (information security). It covers risk assessment, data governance, transparency and ongoing oversight of AI activities, as requirements in clauses 4 to 10 plus 38 reference controls in nine areas (Annex A).

The Annex A controls are not, however, a checklist to complete. Instead, the organisation (1) assesses its AI risks; (2) determines which controls are necessary to treat them; (3) checks that choice against Annex A so nothing necessary is missed; and (4) records the result in a **Statement of Applicability** (a document that lists which controls apply and why). It may add controls beyond Annex A. Annex B gives implementation guidance for the controls, and Annex C lists example AI objectives and risk sources.

**How it fits with other ISO management systems:** its Harmonized Structure (the common clause layout shared by ISO management system standards) eases integration with ISO 9001 and ISO/IEC 27001, so an organisation already running an ISMS or QMS can share much of the governance work (document control, internal audit, management review, corrective action).

**Certification practicalities:**
- Certification is voluntary. ISO itself does not certify organisations; independent, accredited certification bodies such as BSI, DNV, Schellman, KPMG and A-LIGN do.
- Published cost estimates cluster around $20,000-$60,000 for the certification effort (audit fees roughly $5,000-$20,000 plus the cost of internal build and consulting), with surveillance audits adding roughly 20-30% of the initial fee per year.
- Certification typically takes 6-12 months, with annual surveillance audits to maintain it.
- Major cloud and AI providers, including AWS, Anthropic and Microsoft, hold it. Check vendors' certification status in due diligence (see Section 7.5).

**Relationship to the EU AI Act:** management-system records can support AI Act evidence, but no authoritative percentage of coverage is established here. Map the obligations for the organisation's role and systems individually; certification does not establish product conformity or legal compliance.

**Related ISO/IEC standards worth knowing:**
- **ISO/IEC 22989**: AI concepts and terminology, the shared vocabulary (including the roles ISO/IEC 42001 refers to), freely available from ISO's publicly available standards.
- **ISO/IEC 5338**: AI system life cycle processes.
- **ISO/IEC 23894** (AI risk management guidance, complementing the risk requirements in ISO/IEC 42001) and **ISO/IEC 38507** (governance implications of AI use, to which ISO/IEC 42001 points for AI policy): see the *AI Governance* chapter, Section 5.

---

## 5. NIST AI Risk Management Framework (AI RMF)

The US National Institute of Standards and Technology's framework is voluntary and not jurisdiction-specific, so international organisations widely use it alongside ISO 42001.

*Where it sits in the pillar model:* the voluntary AI RMF supports the whole risk, controls and assurance cycle, as well as governance and documentation. It does not itself impose legal obligations.

**Core structure:** the framework is organised around four functions, **Govern, Map, Measure, Manage**, applied across the lifecycle. They are non-sequential and adaptable, not a prescribed checklist or a guarantee of trustworthiness.

**Companion profiles:** NIST has extended the core framework with profiles for particular technologies and settings.
- NIST-AI-600-1, the Generative AI Profile (July 2024), applies the AI RMF's risk-management principles to generative AI. It covers 12 risks specific to generative systems, including hallucination or confabulation, data poisoning, prompt injection, IP concerns and over-reliance. Each risk is mapped to the four core functions.
- As of 2026, an Agentic Profile is in development for autonomous AI agents. NIST's Center for AI Standards and Innovation (CAISI) is running an AI Agent Standards Initiative covering identity and authorisation, security and risk management, and monitoring and logging. An AI Agent Interoperability Profile is planned for Q4 2026.
- A concept note for a Trustworthy AI Profile for Critical Infrastructure appeared in April 2026. A preliminary draft Cyber AI Profile (NIST IR 8596) connects AI risk management with the Cybersecurity Framework 2.0.

**The Playbook and ARIA:** NIST's **AI RMF Playbook** suggests practical actions for the framework's categories and subcategories. The **ARIA** programme (Assessing Risks and Impacts of AI) develops methods, tools and measurements for assessing AI risk and impact in realistic settings.

**Crosswalks:** NIST crosswalks map the AI RMF to other frameworks including ISO 42001, the EU AI Act, and Singapore's AI Verify, showing that the same control evidence can satisfy several frameworks.

**Practical distinction from ISO 42001:** the AI RMF is a *risk-management methodology* (how to think about and reduce AI risk); ISO 42001 is a *management-system standard* (how to structure, document, and certify overall AI governance). Many organisations run both: NIST AI RMF to structure risk thinking, ISO 42001 for the certifiable management system.

---

## 6. EU AI Act: conformity assessment, in practice

Skip this section if you have no EU high-risk systems; Section 7.2 shows how to classify your systems to find out.

For a **high-risk** AI system in scope of the EU AI Act, "compliance" ultimately has to produce a **conformity assessment** (a check that the system meets the Act's requirements) and, where applicable, **CE marking** (the mark that shows conformity with EU requirements), the concrete document that regulators and customers will ask for.

### 6.1 Self-assessment vs third-party (notified body) assessment
The first question for any high-risk system is which assessment route applies.

- Under Article 43, Annex III points 2 to 8 generally use the Annex VI internal-control procedure, without a notified body. This includes the listed critical-infrastructure systems unless the relevant Annex I product legislation also applies.
- For Annex III point 1 biometric systems, the choice between internal control and notified-body assessment depends on the application and availability of harmonised standards or common specifications. Third-party assessment is not categorically required for every biometric system.
- Where Annex I legislation already requires a notified body, that body may cover the sectoral and AI Act requirements together, provided that it is designated for the relevant legislation. This avoids duplicated assessment.

### 6.2 What self-assessment requires
Self-assessment is not light-touch. It requires detailed technical documentation of the system's design, architecture, training data, performance metrics, testing results, and risk-management record, assessed against the Act's standards and requirements.

### 6.3 CE marking mechanics
CE marking is a self-declaration by the manufacturer or provider that a product meets applicable EU harmonised legislation; in most cases it is not a third-party certification mark. It is backed by a technical file and, where required, a third-party conformity assessment. High-risk AI systems must bear the CE marking to indicate conformity with the Act. A notified body that finds a system compliant issues an EU technical documentation assessment certificate with defined content and validity period.

### 6.4 Ongoing obligations after initial assessment
Conformity assessment is not a one-off gate, and the work continues after the initial assessment in three ways. First, providers should run periodic internal audits of the management system and of AI system performance. They should monitor for model drift and data-quality degradation, and track regulatory updates and new harmonised standards. For systems certified by a notified body, they should also take part in periodic, typically annual, surveillance audits.

Every requirement should also be traceable to specific evidence. A compliance matrix that maps each Article and Annex IV requirement to its documentation, process or test result is invaluable for internal review and notified-body audits.

Finally, the assessment must be updated after any "substantial modification", a broad concept covering significant changes to training data, algorithms, intended use or performance characteristics. Change-management processes therefore need triggers that flag when re-assessment is required.

### 6.5 Timing risk
A complex biometric or safety-critical system needing third-party assessment realistically takes 6-12 months or more, especially while notified-body capacity is being built (as of 2026), so late starters risk missing a deadline. As of 2026, the Annex III deadline is **2 December 2027** and Annex I is **2 August 2028** (see the *AI Regulation: EU & UK Focus* chapter, Section 4.2). That is less urgent than earlier 2026 expectations suggested, but the case for starting early stands.

### 6.6 Harmonised standards - progress as of 2026
Harmonised standards matter because, once published and cited in the Official Journal, conformity with them creates a legal presumption of conformity with the corresponding AI Act requirements, materially simplifying self-assessment. In substance, the harmonised AI standards require that oversight of AI systems leads to verifiable outcomes, demonstrated through testing. As of 2026, drafting needs steady progress to finish on schedule, which is part of why the Digital Omnibus deferral happened (see the *AI Regulation: EU & UK Focus* chapter, Section 4.2).

---

## 7. Building an internal AI compliance programme

Standards and conformity routes describe what has to be shown; an internal programme is what produces it. Whichever framework an organisation bases its programme on, a working programme generally needs the components below.

### 7.1 Governance structure
The structure is the one the *AI Governance* chapter (Section 3.2) sets out: a **named accountable owner** for AI risk, as ISO 42001's ownership requirements and sector regulators both expect. It also needs a cross-functional **AI working group** (sometimes called a steering or governance committee), because AI risk does not sit neatly in one existing function. Finally, it needs clear **escalation paths** to senior management or the board for high-risk systems.

### 7.2 Inventory and risk classification
Compliance starts with knowing what AI the organisation has, which means a live **AI inventory** covering internally built systems, procured and vendor AI, and AI embedded inside other software that the organisation buys. This last category is very commonly missed.

Next comes a **methodology for classifying risk** that maps each system against the EU AI Act's four tiers. They are a detailed public taxonomy and a useful benchmark, even for UK-only deployments, but they are a legal classification for EU purposes and not a measure of how rigorous your own risk assessment is. Every system then needs a written **classification rationale**, including systems classified as *not* high-risk, because regulators and auditors will ask why, not just what.

### 7.3 Documentation
Documentation is what turns the programme into evidence that can be shown to an auditor or regulator. A working programme typically keeps:

- **Technical documentation** per system: design, architecture, the provenance of training, validation and testing data, performance metrics, testing results, known limitations.
- **Data governance records**: lawful basis for personal data processing, data quality/bias checks, retention.
- **A data flow mapping exercise**: a named technique from the ICO's AI and Data Protection Risk Toolkit that documents the data flowing in, through and out of an AI system. It is used to confirm that a lawful basis exists at every point and that no purpose creep has occurred as the system evolves. It is cheap to produce and useful as evidence, distinct from the higher-level data governance records above.
- **Human oversight design**: what a person can and does do to intervene (see the *AI Governance* chapter for the test of genuine oversight).
- **Compliance-to-evidence traceability matrix**: a map of each applicable legal or standard requirement to the document, process or test result that satisfies it. It is the single most useful document for both internal review and external audit.

**Document control.** Treat AI records as controlled documents, each with an owner, version, date, approval, and a defined place, access and retention period, so that it is available, protected and current (ISO/IEC 42001, clause 7.5). Keep as evidence the records that the standard calls for: scope, policy, objectives, risk assessment and treatment results, impact assessments, competence, monitoring, audits, management reviews and corrective actions.

### 7.4 Risk management lifecycle
Risk management runs before, at and after deployment, as the *AI Governance* chapter (Section 4.2) describes. For compliance, deployment is the stage that adds legal documents: conformity assessment and CE marking where legally required, and registration in relevant databases, such as the EU AI database for high-risk systems. After deployment, change-management triggers flag any "substantial modification" (Section 6.4).

### 7.5 Third-party and vendor AI risk management
Most organisations use far more third-party AI, through SaaS, embedded features and foundation-model APIs, than they build. A programme therefore needs vendor due diligence and contractual terms that cover certification (such as ISO 42001), documentation, data use, liability, audit rights and incident notification (the questions are in *Deploying and using AI you did not build*, Section 4). It also needs ongoing monitoring, because vendors' AI systems change frequently (model updates, feature additions) and a one-time due diligence check is not sufficient.

### 7.6 Training and culture
Training starts with AI literacy for all staff, which is a legal duty under Article 4 of the EU AI Act where the Act applies and good practice elsewhere (see the *AI Literacy* chapter). Anyone building, procuring or approving AI systems also needs role-specific training. Alongside both, staff need clear internal guidance on acceptable use, such as what can and cannot go into public generative AI tools. This is directly relevant given the UK legal sector warnings covered in the *AI Regulation: EU & UK Focus* chapter, Section 7.3.

### 7.7 Monitoring, audit and incident response
Finally, a programme needs to know whether it is working and how to respond when something goes wrong. That calls for:

- Periodic internal audit of the AI management system itself, not just individual AI systems.
- A defined AI incident response process, including who decides whether an incident triggers a regulatory notification obligation.
- Metrics and reporting up to the governance committee or board, covering utilisation, incidents, audit findings and outstanding remediation.

### 7.8 Checking your role and the rules for your sector

Two checks are easy to miss. The first is the organisation's **role**. The EU AI Act gives different duties to providers, who develop a system or place it on the market, and to deployers, who use it. An organisation that builds or supplies AI for clients may be a provider, and should also check the confidentiality, data and ownership terms in its contracts. The second is **sector and public-sector rules**. Regulators in each sector apply their own rules to AI, so check the guidance from the regulator for your sector, such as financial services or health. Central government bodies in the UK are also expected to publish records of the algorithmic tools they use under the [Algorithmic Transparency Recording Standard](https://www.gov.uk/government/publications/guidance-for-organisations-using-the-algorithmic-transparency-recording-standard); confirm whether it applies to you. The *AI Regulation: EU & UK Focus* chapter covers both in more detail.

### 7.9 UK data protection and equality checks

For UK organisations, four further checks sit alongside the programme above. Where personal data is involved, UK GDPR Article 30 requires most organisations to keep a **record of processing activities** (ROPA) that gives the purposes, data categories, recipients, transfers, retention and security measures. Cross-refer each entry to the AI inventory and to any data protection impact assessment. The [ICO's guidance on documentation](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/guide-to-accountability-and-governance/documentation/) explains what to record.

A **data protection impact assessment** (DPIA) is required where processing is likely to result in a high risk to people. The [ICO's guidance on AI](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/ai-and-data-protection-risk-toolkit/) expects many AI systems that use personal data to need one, because of their novelty, scale or impact. Where a high risk cannot be reduced, Article 36 of the UK GDPR requires consultation with the Information Commissioner's Office (ICO) before processing begins.

Where a system makes or informs significant decisions about people, check **automated decision-making** under Articles 22A to 22D of the UK GDPR. Most solely automated significant decisions are permitted with safeguards, with tighter limits where special category data is involved. Human involvement must be meaningful and not a rubber stamp. Record the type of decision, the human involvement and the safeguards in place.

Finally, **test for discrimination** under the Equality Act 2010, against protected characteristics, especially where AI is used in hiring, lending or access to services. Keep the test results and any mitigations as evidence.

### 7.10 Common challenges at a glance

| Challenge | Practical step |
|---|---|
| It is unclear whether EU law applies | Ask whether the system is placed on the EU market, whether its output is used in the EU, and whether EU-based staff use it, and revisit the answers when the use changes |
| Embedded vendor AI is missed | Include AI inside bought software in the inventory |
| Dates keep moving | Start the inventory and classification now, and check the Official Journal before relying on a date |
| Residency claims are over-trusted | Match the data tier to the tool and the account, and record approvals for each model and setting |
| Vendor defaults change unnoticed | Name an owner to re-check settings after each vendor release and at least quarterly |
| A parallel compliance bureaucracy grows | Extend data protection, security, procurement and audit, which already cover much of the ground (Section 8) |

---

## 8. Where AI compliance connects to existing compliance functions

Few of these programme components need to start from nothing, because existing compliance functions already cover much of the ground:

| Existing function | Overlap with AI compliance |
|---|---|
| **Data protection / DPO** | DPIAs, significant automated decisions (UK Articles 22A-22D; EU Article 22), lawful basis and cross-border transfers - see *AI Regulation: EU & UK Focus*, Section 6 |
| **Ethics / responsible business functions** | Where an organisation runs a distinct AI ethics review (per the three-pillar model in Section 2.2) - e.g. an ethics board or review panel - it typically shares the same impact-assessment process as DPIAs and conformity assessments, just applying a broader values-based lens rather than a strictly legal one |
| **Information security** | AI-specific security risks (prompt injection, data poisoning, model theft) sit naturally alongside existing ISMS/ISO 27001 programmes; NIST's Cyber AI Profile is designed explicitly to connect the two |
| **Model risk management** (financial services) | Existing model risk frameworks (e.g. under PRA SS1/23, the Prudential Regulation Authority's model risk principles for banks) are the natural home for AI model governance in banks/insurers - regulators are explicit that AI should be governed there rather than through new bespoke rules |
| **Procurement / third-party risk** | AI vendor due diligence extends existing supplier risk assessment processes |
| **Internal audit** | AI management system audits (whether or not formally ISO 42001-certified) fit the existing internal audit cycle |
| **Product/quality (regulated products)** | Medical devices, other regulated products with embedded AI fit into existing QMS and regulatory affairs processes (see the MHRA/MDR discussion in the *AI Regulation: EU & UK Focus* chapter, Section 7.2) |

**Practical implication:** do not build AI governance as a separate silo. The most durable programmes extend existing compliance infrastructure (documentation habits, audit cycles, escalation paths, accountable-owner models) to AI risk rather than create a parallel bureaucracy.

---

## 9. Professional certification for AI compliance practitioners

For organisations building internal capability or hiring for AI compliance roles, the main credential as of 2026 is the **IAPP AIGP (Artificial Intelligence Governance Professional)**. It demonstrates competency in AI development, ethical AI deployment and best practice in AI management for safety and trust. It is aimed at professionals across compliance, privacy, security, risk management, legal, HR and governance, as well as data scientists, AI project managers, business analysts, product owners and model-ops teams. Because it aligns directly with the principles of the EU AI Act, the OECD AI Framework and the NIST AI Risk Management Framework, it is a reasonable single reference point for staff who need working fluency across all three. There are no formal prerequisites, though experience in AI, privacy, or data governance and compliance helps. The exam takes 3 hours and has 100 questions. A close alternative is the **EXIN AI Compliance Professional** credential, with similar coverage and slightly different emphasis.

The AIGP sits alongside the IAPP's privacy credentials (CIPP/E, CIPM, etc.). Given the overlap described in Section 8, privacy and data protection professionals are a natural talent pool to extend into AI governance.

---

## 10. Practical compliance checklist

Adapt each item to the organisation's context.

1. **Inventory** all AI systems (built, procured, embedded) and assign an accountable owner for each.
2. **Classify risk** against the EU AI Act's four tiers, in writing, even for UK-only or non-EU systems - it is the most detailed public benchmark available.
3. **Choose the framework to base the programme on**: ISO/IEC 42001 if you want a certifiable management system; NIST AI RMF (plus relevant profiles) if you want a risk-methodology-first approach; most mature programmes use both.
4. **Build the traceability matrix** - map every applicable legal requirement and framework control to the evidence that satisfies it.
5. **Determine the conformity assessment route** for any EU high-risk systems: self-assessment or notified body, and start early, given the 6-12 month timelines for third-party assessment.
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

European Commission Joint Research Centre. (n.d.). *Harmonised standards for the AI Act - Joint Research Centre policy brief*. https://ai-watch.ec.europa.eu/news/harmonised-standards-european-ai-act-2024-10-25_en

European Commission. (n.d.). *AI Act Article 43: Conformity assessment*. AI Act Service Desk. https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-43

Information Commissioner's Office. (n.d.). *AI and data protection risk toolkit*. https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/ai-and-data-protection-risk-toolkit/

International Association of Privacy Professionals. (n.d.). *AI governance hub*. https://iapp.org/ai-governance

International Association of Privacy Professionals. (n.d.). *AIGP certification*. https://iapp.org/certify/aigp

International Organization for Standardization. (n.d.). *ISO/IEC 42001 explained*. https://www.iso.org/home/insights-news/resources/iso-42001-explained-what-it-is.html

National Institute of Standards and Technology. (n.d.). *AI Resource Center*. https://airc.nist.gov/

National Institute of Standards and Technology. (2023). *Artificial intelligence risk management framework (AI RMF 1.0)* (NIST AI 100-1). https://www.nist.gov/itl/ai-risk-management-framework

National Institute of Standards and Technology. (n.d.). *AI risk management framework*. https://www.nist.gov/itl/ai-risk-management-framework

National Institute of Standards and Technology. (n.d.). *AI risks and trustworthiness*. https://airc.nist.gov/airmf-resources/airmf/3-sec-characteristics/

OECD.AI. (2024, May 20). *Evolving with innovation: The 2024 OECD AI Principles update*. https://oecd.ai/en/wonk/evolving-with-innovation-the-2024-oecd-ai-principles-update

Organisation for Economic Co-operation and Development. (n.d.). *AI principles*. https://www.oecd.org/en/topics/ai-principles.html
