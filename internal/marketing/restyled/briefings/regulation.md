---
title: "AI Regulation: EU & UK Focus"
section: briefing
order: 8
node: regulation
summary: "What applies to a UK organisation, the existing UK law that governs AI, the EU AI Act and its conformity assessment, and the sector rules."
status: in-review
owner: Paul Clough
updated: 2026-12-23
---

# AI Regulation: EU & UK Focus
### What the law requires of organisations that build or use AI in the UK and the EU

---

> **Legal content.** This chapter summarises law and guidance as at December 2026, for general information. It is not legal advice and it does not decide whether a law applies to your organisation. Check the primary sources and take legal advice before you rely on it (see the notice at the front of the book).

**Where to start.** Read Section 1 for the short answer and Section 6 for the practical steps. Go to Section 4 when a system has an EU connection, and to Section 5 for the rules in your sector.

This chapter sets out the binding law behind the *AI Compliance* chapter, which explains how to build and evidence a compliance programme against it. It begins with the question that most UK readers ask first, which is what applies to them. It then explains how AI is regulated, what existing law requires of every UK organisation, what the EU AI Act adds where there is an EU connection, and how sector regulators apply their own rules. It ends with one set of practical steps. AI regulation is changing quickly in both the UK and the EU, and several dates below have already moved by amendment, so check the primary sources and the trackers in the references before relying on a date.

## 1. What applies to a UK organisation

As of 2026, no AI-specific statute applies to a UK organisation that uses or builds AI. Existing law and existing regulators govern AI instead, principally through data protection, equality, consumer and sector rules. The **EU AI Act** applies only where there is an EU connection, although many UK organisations use it as a benchmark. Standards such as ISO/IEC 42001 and the NIST AI Risk Management Framework (AI RMF) are voluntary, although customers, insurers and procurement teams ask for them and may require them by contract.

For most organisations, three questions settle what applies: whether they have an EU connection, whether they are in a regulated sector, and whether they are a public body. The decision tree below sets out those questions in order.

![Which AI rules apply to a UK organisation](/images/uk-rules-decision-tree.png)

### 1.1 The EU connection test

The EU AI Act can apply outside the EU's borders, so being based in the UK does not by itself put a system outside it. The three questions below are a first screen only. They suggest whether the Act may apply to a system, and a legal adviser should confirm the answer. Ask them of each system:

1. Do you **place the system on the EU market**, for example by selling or supplying it to customers in the EU?
2. Does the system's **output affect people in the EU**, or is it **used in the EU**?
3. Do you have **EU subsidiaries, offices or staff** who use or deploy it?

If any answer is yes, the Act is likely to apply, with obligations that depend on whether the organisation is the provider, deployer, importer or distributor (Section 4.3). EU GDPR and the EU's revised Product Liability Directive may then also apply, but each has its own scope and commencement rules, so neither follows automatically from the AI Act applying. If all three answers are no, the Act does not bind the organisation. However, that answer can change, because an EU connection can arise without anyone noticing, through a customer, supplier, platform or cross-border team. For this reason, revisit the questions whenever AI use changes.

### 1.2 Quick reference

The table shows which laws, rules and standards apply to a UK organisation, with and without an EU connection.

**Key:** <span class="lbl applies">Applies</span> = a legal duty. <span class="lbl scope">If in scope</span> = a legal duty if you are in that sector or meet the condition. <span class="lbl bench">Benchmark</span> = good practice, not a legal duty for you. <span class="lbl vol">Voluntary</span> = your choice. <span class="lbl na">Not applicable</span> = does not bind you. "EU connection" means a yes to any of the three questions in Section 1.1. **Abbreviations:** ICO = Information Commissioner's Office, the UK data protection regulator. PRA = Prudential Regulation Authority, the regulator of banks and insurers. CMA = Competition and Markets Authority. DPIA = data protection impact assessment, a written assessment of the privacy risks of using personal data. ATRS = Algorithmic Transparency Recording Standard, the UK government standard for publishing records of algorithmic tools. Article 4 of the EU AI Act covers AI literacy, and Article 50 covers transparency duties for chatbots and synthetic content.

| Law, rule or standard | UK-based, no EU connection | UK-based, with an EU connection |
|---|---|---|
| A UK AI-specific statute | None (as of 2026; check for developments) | None (as of 2026; check for developments) |
| UK GDPR, Data Protection Act 2018, Data (Use and Access) Act 2025 (ICO) | <span class="lbl applies">Applies</span> | <span class="lbl applies">Applies</span> |
| EU GDPR | <span class="lbl na">Not applicable</span> | <span class="lbl scope">If in scope</span> |
| Equality Act 2010 | <span class="lbl applies">Applies</span> | <span class="lbl applies">Applies</span> |
| Consumer protection and product liability (UK) | <span class="lbl applies">Applies</span> | <span class="lbl applies">Applies</span>, plus the EU Product Liability Directive if in scope |
| Copyright, confidentiality and contract law | <span class="lbl applies">Applies</span> | <span class="lbl applies">Applies</span> |
| Your sector regulator and professional rules (FCA, PRA, MHRA, Ofcom, CMA, SRA, BSB and others) | <span class="lbl scope">If in scope</span> | <span class="lbl scope">If in scope</span> |
| Online Safety Act 2023 | <span class="lbl scope">If in scope</span> | <span class="lbl scope">If in scope</span> |
| EU AI Act: risk tiers and duties by role | <span class="lbl bench">Benchmark</span> | <span class="lbl applies">Applies</span> (your duties depend on your role) |
| EU AI Act: Article 4 AI literacy | <span class="lbl bench">Benchmark</span> | <span class="lbl applies">Applies</span> |
| EU AI Act: Article 50 transparency (chatbots, synthetic content) | <span class="lbl bench">Benchmark</span> | <span class="lbl scope">If in scope</span> |
| EU AI Act: obligations for general-purpose AI model providers (organisations that build large models that others adapt) | <span class="lbl na">Not applicable</span> unless you provide such models | <span class="lbl scope">If in scope</span> |
| UK Government guidance (AI Playbook, Service Standard, ATRS) | <span class="lbl scope">If in scope</span> (public sector) | <span class="lbl scope">If in scope</span> (public sector) |
| ISO/IEC 42001 | <span class="lbl vol">Voluntary</span> | <span class="lbl vol">Voluntary</span> |
| NIST AI RMF | <span class="lbl vol">Voluntary</span> | <span class="lbl vol">Voluntary</span> |

The benchmark and voluntary entries do not bind a UK organisation by law, but they are still worth using. The EU risk tiers are the most detailed public classification of AI risk and give structure to an inventory. The Article 4 literacy duty describes what staff need in order to use AI safely, and customers may ask about it. ISO/IEC 42001 is certifiable evidence of good governance, which customers, insurers and procurement teams request, and the NIST AI RMF is a recognised risk methodology. The *AI Compliance* chapter explains how to choose between them.

Much of this book is written with EU law in view. For a UK organisation with no EU connection, wording such as "the EU AI Act requires", "the Article 4 AI literacy obligation" and "classify against the EU risk tiers" describes a benchmark rather than a legal duty. In contrast, references to the UK GDPR, DPIAs and the ICO apply to any organisation operating in the UK, and references to sector regulators apply to organisations in that sector.

---

## 2. How AI is regulated

**AI regulation** is the body of binding law, meaning statutes, regulations and the enforceable rules issued under them, that governs how AI systems may be developed, placed on the market and used. It sits at one end of a spectrum, with non-binding "soft law" (principles, guidelines, codes of conduct, voluntary standards) at the other. Both matter, but only binding law carries direct legal penalties.

### 2.1 Two regulatory models

Faced with the same technology, jurisdictions have converged on two broad approaches. The first, **horizontal, risk-based regulation**, is the EU model: a single cross-economy statute that classifies AI systems by risk and attaches binding obligations accordingly, whatever the sector. The second, **sectoral, principles-based regulation**, is the approach of the UK and, historically, of the US federal government. There is no dedicated AI statute. Instead, sector regulators apply existing powers and general legal principles to AI within their own remit. The table compares the two models.

| | **EU** | **UK** |
|---|---|---|
| Model | Horizontal, binding, risk-tiered statute (EU AI Act, Regulation 2024/1689) | Sectoral, principles-based - no single AI statute; existing regulators (FCA, MHRA, ICO, Ofcom, etc.) apply their own rules to AI |
| Core legislation | AI Act, as amended by the "Digital Omnibus on AI" | None dedicated; UK GDPR, Data (Use and Access) Act 2025, Online Safety Act 2023, plus regulator guidance |
| Enforcement | AI Office (EU-level, GPAI) + Member State market surveillance authorities | Existing sector regulators (FCA, MHRA, the Information Commissioner's Office or ICO, the Competition and Markets Authority or CMA, Ofcom) under their existing powers |
| Direction of travel | Comprehensive rules phasing in, with deadlines pushed back in 2026 | A "Regulating for Growth" Bill (announced in the 2026 King's Speech) is intended to introduce cross-economy AI regulatory sandboxes, not a general AI law |

The UK government has repeatedly confirmed that it does **not** intend to mirror the EU AI Act, favouring "regulation at the point of use" by existing regulators. Even so, **UK organisations cannot ignore the EU Act**: those developing or deploying AI systems placed on the EU market or affecting EU users must still comply, to keep market access and avoid penalties.

Most other major jurisdictions sit between the two models. China uses detailed, use-case-specific administrative rules, while the US in 2026 combines federal voluntary frameworks, executive-branch policy and assertive state legislation, such as California's frontier-model transparency law. Rules outside the UK and EU differ by country and, in some countries, by region, and they change quickly. An organisation that operates elsewhere should check the local position. The [OECD.AI Policy Navigator](https://oecd.ai/en/dashboards/overview) lists public AI policies and initiatives by country and is a good place to start.

### 2.2 Key legal concepts that recur across regimes

Whichever model a jurisdiction follows, almost every AI statute or framework is built from the same few concepts, so learning them once makes it easier to read every regime.

The first is **risk-based regulation**: tiering AI systems by the severity of potential harm, for example as unacceptable, high, limited or minimal risk under the EU AI Act, and scaling legal obligations to match, rather than regulating all AI uniformly. At the top of that scale sits the line between **prohibited and permitted-with-obligations practices**. A small category of AI uses is banned outright, such as social scoring and certain manipulative or exploitative systems, and the rest is regulated by degree.

Most regimes also distinguish **provider from deployer**. The provider is the organisation that builds a system and places it on the market, and it carries the heaviest documentation and conformity obligations. The deployer is the organisation that uses it, and its obligations are lighter but real: human oversight, monitoring, and use within stated parameters.

Jurisdiction is usually **extraterritorial, or market-based**. Like the GDPR's "targeting" test, most AI statutes apply according to where a system's output is used or who it affects, not just where the developer is based. This is why the EU AI Act may apply to a UK-only company whose system's outputs are used in the EU. Whether it does depends on the organisation's role and the system's intended use, so treat it as a question to confirm (Section 1.1).

Two further kinds of obligation recur. **Transparency and disclosure obligations** are duties to tell people they are interacting with AI, or that content is AI-generated, whether or not the system is high-risk. **Conformity assessment** is the formal process, by self-assessment or independent third-party review, of checking and evidencing that a system meets the applicable legal requirements before it is placed on the market. Section 4.5 explains how it works under the EU AI Act, including self-assessment versus review by a notified body (an independent organisation approved to carry out such checks) and CE marking (the mark that shows a product meets EU requirements).

**General-purpose AI (GPAI), or foundation models,** form a regulatory category distinct from "AI systems" built for a specific purpose, because one model can be adapted into countless downstream applications with different risk profiles. Finally, **regulatory sandboxes** are supervised, time-bound environments where novel AI products are tested with regulator involvement before full launch. They are mandated under the EU AI Act and used extensively by UK regulators such as the Financial Conduct Authority (FCA) and the Medicines and Healthcare products Regulatory Agency (MHRA), as Section 5 describes.

### 2.3 International instruments and soft law

Alongside national law, a few international instruments influence how AI is discussed, even though most have no direct legal force.

The **OECD AI Principles** (adopted 2019, updated May 2024) were the first intergovernmental AI standard. Although non-binding, they are the acknowledged common source of the EU AI Act, the NIST AI RMF and most national AI strategies. They comprise five values-based principles (inclusive growth, sustainable development and well-being; human rights, democratic values and fairness, including privacy; transparency and explainability; robustness, security and safety; and accountability), together with five recommendations to policymakers. Since the 2024 update, which added language on general-purpose and generative AI, information integrity and AI-amplified misinformation, 47 governments, including the EU and all OECD members, adhere to them. The **UNESCO Recommendation on the Ethics of Artificial Intelligence** (2021) is a non-binding but influential global instrument on AI ethics, covered in the *AI Ethics* chapter.

The **Council of Europe Framework Convention on Artificial Intelligence** (CETS No. 225, its number in the Council of Europe's treaty series) is different in kind, because it is the first legally binding international AI treaty. Opened for signature in September 2024, it aims to keep AI activities consistent with human rights, democracy and the rule of law, rather than prescribing product-level technical controls as the EU AI Act does. The UK, EU and US are among the signatories, but signing is not ratifying. According to the Council of Europe's live tracker, as of 2026 the EU is the only signatory to have ratified, becoming a "Party" with effect from 1 September 2026. The treaty enters into general force once five signatories, at least three of them Council of Europe member states, have ratified. The count changes quickly, and secondary sources disagreed in 2026 on whether the threshold had been reached. Check the current count on the Council of Europe's Framework Convention page.

These instruments sit alongside the EU's 2019 "Ethics Guidelines for Trustworthy AI", on which the EU AI Act draws (Section 4). Together they explain why "trustworthy AI" language recurs across documents that otherwise look legally unrelated. The *Trustworthy AI* chapter (Section 3.1) shows how their principles line up.

---

## 3. Law that applies to every UK organisation

With no AI-specific statute, compliance in the UK means mapping each AI use against existing law. This section covers the UK's approach, data protection, the other areas of general law that apply to AI, and the guidance for the public sector. Sector rules follow in Section 5.

### 3.1 The UK approach and what is coming

The UK has taken a different path from the EU. It has no single AI statute and, as of 2026, no general AI bill before Parliament. Instead, existing regimes regulate AI, principally the UK GDPR and the Data (Use and Access) Act 2025, alongside sector regulators such as the FCA, MHRA and Ofcom. The government promised a dedicated bill for the most powerful AI models in 2024 but has not introduced it. It has since moved to the view that most AI systems should be regulated at the point of use, by existing expert regulators.

Those regulators apply cross-cutting principles within their own remits. The government's 2023 white paper set out five such principles: safety, security and robustness; appropriate transparency and explainability; fairness; accountability and governance; and contestability and redress. They line up with the principles in the *AI Ethics* chapter.

What is coming in the UK is a set of narrower measures rather than a general AI law. The **Regulating for Growth Bill**, announced in the King's Speech of May 2026, would establish a statutory framework for AI testing through cross-economy sandboxing powers, introducing an "AI Growth Lab" for supervised, real-world testing under bespoke licences. As announced, it is designed to enable faster innovation and testing and would impose no new obligations. The **Crime and Policing Act 2026** gives the government powers to extend the reach of the existing Online Safety Act 2023 to capture more AI chatbots. The Online Safety Act already applies to services in its scope and is regulated by Ofcom. Meanwhile, sector regulators (FCA, MHRA, ICO, Ofcom, CMA) are each issuing their own AI-specific guidance under existing powers rather than new statutes.

### 3.2 Data protection

For any AI system that uses personal data, data protection law applies alongside AI regulation. The two overlap heavily and must be read together, because the AI Act does not replace GDPR and the two are cumulative. In the UK, the **Data (Use and Access) Act 2025** amends the UK GDPR and the Data Protection Act 2018. It is one of the main vehicles that the government is using to address AI-adjacent data issues, such as reform of automated decision-making, without a standalone AI law. The **[ICO](https://ico.org.uk/about-the-ico/what-we-do/our-work-on-artificial-intelligence/)** is the relevant authority for both AI-driven personal-data processing and general data protection compliance in the UK.

The overlaps start with **lawful basis and fairness**. Processing personal data for training, fine-tuning or inference needs an appropriate lawful basis and, for special category data, an additional condition. AI Act compliance does not supply these automatically.

**Automated decision-making requires a separate review.** EU GDPR Article 22 generally restricts solely automated decisions with legal or similarly significant effects, subject to exceptions and safeguards. In the UK, Articles **22A-22D** replaced Article 22 from **5 February 2026**. The UK regime permits a wider range of significant automated decisions but requires safeguards, with additional restrictions for special category data. These tests are not limited to systems classified as high-risk under the AI Act. Meaningful human involvement requires a person able and competent to reconsider the individual decision; sampling some decisions does not change the status of unchecked decisions.

For processing of personal data likely to result in a high risk to people's rights and freedoms, a **Data Protection Impact Assessment (DPIA)** is required under Article 35. Many AI uses meet that threshold, but personal-data processing or an AI Act classification does not alone settle the question. Record the screening decision and integrate related assessments without losing their distinct legal tests. If a UK DPIA identifies residual high risk that cannot be sufficiently mitigated, **consult the ICO before processing begins** under Article 36.

Some requirements line up closely enough to be met together. The **data governance requirements** in Article 10 of the AI Act, covering training data quality and bias examination, closely mirror the GDPR's data minimisation and accuracy principles, so a single data governance framework can usually satisfy both. Others apply in addition. Where AI training or inference transfers personal data outside the UK or EU, for example to a cloud AI provider, the standard **cross-border transfer** mechanisms still apply on top of any AI-specific obligation. These mechanisms are standard contractual clauses (SCCs, model contract terms approved by the EU), the UK International Data Transfer Agreement (IDTA, the UK's equivalent contract) and adequacy decisions (where a country is approved as offering equivalent protection).

**Practical takeaway:** record the lawful basis, DPIA screening, applicable AI Act classification and automated-decision review. Complete the assessments and safeguards that those reviews identify, distinguishing EU and UK rules. The *AI Compliance* chapter (Section 6.8) lists the records to keep.

### 3.3 Other existing law

Data protection is not the only existing law in play. General law applies whether or not a system counts as "AI" under the Act, and the summaries below are meant to prompt the right questions. Several of these areas are moving, so check the current position and take advice.

- **Intellectual property and training data.** Whether training on copyrighted works is lawful, and who owns or is liable for outputs, are live questions. In the UK the text and data mining exception is narrow, reform has been consulted on, and the position is moving. The Act requires GPAI providers to have a copyright policy and publish a summary of training content (Section 4.7). Organisations using AI should check vendor IP indemnities and licence terms for open-weight models, and not put third-party copyrighted or confidential material into tools without the right to do so.
- **Non-discrimination.** Discrimination law (in the UK the Equality Act 2010) applies to AI-assisted decisions in employment, credit, housing, insurance and services. Indirect discrimination can arise from biased data or proxy variables, and liability stays with the organisation using the system.
- **Consumer protection.** Rules on unfair or misleading commercial practices (in the UK under the Digital Markets, Competition and Consumers Act 2024) apply to claims made about AI, including AI-washing, and to AI-driven interactions with consumers.
- **Product liability.** Defective products give rise to liability (in the UK the Consumer Protection Act 1987). The EU's revised Product Liability Directive (EU) 2024/2853 expressly covers software, including AI, and is due to apply to products placed on the market from December 2026; check timing.
- **Contract, confidentiality and employment law** also bear on how AI can be used with client data and with workers.

### 3.4 The public sector

Public bodies follow government guidance, such as the AI Playbook for the UK Government and the GOV.UK Service Standard. Central government departments and arm's length bodies are also expected to publish records of the algorithmic tools they use under the [Algorithmic Transparency Recording Standard](https://www.gov.uk/government/publications/guidance-for-organisations-using-the-algorithmic-transparency-recording-standard); confirm whether it applies to you. *Crosswalk: AI Playbook for the UK Government* compares the Playbook with this framework.

---

## 4. EU AI Act - the core framework

The EU AI Act is the horizontal statute described in Section 2.1. This section sets out its risk tiers and timeline, the duties it gives each role in the value chain, and what it requires of high-risk systems, including conformity assessment. It ends with the lighter duties for other systems and the separate rules for general-purpose AI models.

The Act's concepts have a clear origin. In April 2019 the European Commission's High-Level Expert Group on AI (AI HLEG) published the non-binding "Ethics Guidelines for Trustworthy AI". The Act's **Recital 27** (a recital is an explanatory note at the start of an EU law) credits this work. It states that the risk-based approach forms the basis for binding rules, but that it is important to recall the 2019 guidelines and their seven principles, designed to help ensure that AI is trustworthy and ethically sound. The Act's high-risk obligations (Section 4.4) are a binding version of several of those principles. The *Responsible AI* chapter (Section 2.2) explains how the guidelines inform this book's three pillars, and the *Trustworthy AI* chapter (Section 3.1) lists the seven requirements.

### 4.1 Risk tiers
The Act applies the risk-based approach described in Section 2.2, under which obligations rise with the potential for harm. It classifies AI systems into four tiers:
1. **Unacceptable risk**: banned outright, for example social scoring, certain biometric categorisation and manipulative systems.
2. **High-risk**: permitted but subject to extensive obligations (Annex III use-cases, the Act's list of high-risk uses, and Annex I product-embedded AI, meaning AI built into products already covered by EU product-safety law).
3. **Limited or transparency risk**: obligations to disclose AI use, for example for chatbots and deepfakes, under Article 50.
4. **Minimal risk**: systems outside the high-risk and specific transparency provisions. General AI Act duties, including Article 4 where applicable, and other laws can still apply.

### 4.2 Implementation timeline as of 2026 (as amended by the Digital Omnibus on AI)
The Act does not apply all at once but in phases, and the timetable has already moved. In 2026 the Digital Omnibus on AI, adopted as Regulation (EU) 2026/1744 and in force from 27 July 2026, deferred several dates, and the table notes the date from which each was deferred. Check the Official Journal text before relying on a date.

| Date | What applies |
|---|---|
| 2 Feb 2025 | Prohibited-practice bans; mandatory AI literacy obligations |
| 2 Aug 2025 | General-purpose AI (GPAI) model obligations; governance bodies established |
| **2 Aug 2026** | General application of the Act, including Article 50 transparency duties within their defined scope and exceptions |
| **2 Dec 2026** | Article 50(2) marking deadline for systems placed on the market before 2 Aug 2026; additional prohibition concerning AI-generated non-consensual intimate content and child sexual abuse material takes effect |
| **2 Aug 2027** (deferred from 2 Aug 2026) | Each Member State must have at least one national AI regulatory sandbox operational |
| **2 Dec 2027** (deferred from 2 Aug 2026) | High-risk obligations for stand-alone, use-based systems under Annex III (covering hiring, credit scoring, education, and critical infrastructure) become applicable |
| **2 Aug 2028** (deferred from 2 Aug 2027) | High-risk AI embedded in already-regulated products under Annex I (e.g. medical devices, machinery, toys) becomes applicable |

The deferral was caused by delays elsewhere. European standardisation bodies missed their deadline for the harmonised standards that let providers demonstrate compliance (Section 4.5), and the Commission's classification guidance was late, leaving businesses due to comply from August 2026 without a clear roadmap.

**Practical implication:** the later dates are no reason to wait for 2027/2028. Some organisations may have deployed high-risk systems without recognising their status, so it pays to start early by completing an AI inventory and risk classification.

### 4.3 Obligations by role: providers, deployers, importers and distributors

The risk tier sets how heavy the obligations are, and an organisation's role in the value chain decides which of them it carries. The Act defines the roles in Article 3, and one organisation can hold several:

- **Providers** carry the heaviest duties for high-risk systems: those listed in Section 4.4, plus a quality management system, CE marking, post-market monitoring and serious-incident reporting.
- **Deployers** have their own duties when using high-risk systems (Article 26), and some must carry out a fundamental rights impact assessment (Article 27). See *Deploying and using AI you did not build*.
- **Importers** bring a system from outside the EU onto the market (Article 23). They must check that the provider has completed the conformity assessment and documentation, and that the system carries the required marking and instructions. They must not place a system that appears non-conforming on the market. They must also identify themselves on the system and cooperate with authorities.
- **Distributors** make a system available without affecting its properties (Article 24). They must check the marking, documentation and instructions, ensure that storage and transport do not compromise compliance, and take corrective action or withdraw a system that they have reason to think is non-conforming.
- **Role changes.** A deployer, importer or distributor becomes the provider by putting their name on a high-risk system, substantially modifying it, or changing its intended purpose so it becomes high-risk (Article 25).

An organisation that builds or supplies AI for clients may therefore be a provider, and should also check the confidentiality, data and ownership terms in its contracts.

### 4.4 High-risk systems

For a stand-alone system, high-risk status depends on its intended use and the criteria in Article 6 and Annex III, including any applicable exceptions. Listed uses include certain biometric systems, employment and education decisions, critical infrastructure, creditworthiness assessment (excluding fraud detection), and risk assessment and pricing for natural persons in life and health insurance. Not every system in those sectors is high-risk.

Once a system is high-risk, the heaviest duties fall on its provider. **System requirements (Articles 8-15) and provider obligations (Article 16 onwards)** broadly require:
- A documented **risk management system** across the system's lifecycle
- **Data governance**, covering the quality of training, validation and testing data, and bias checks
- **Technical documentation** and **automated logging** (traceability)
- **Transparency**: instructions for use enabling deployers to comply
- **Human oversight** measures built in
- **Accuracy, robustness and cybersecurity** by design
- **Conformity assessment** before market placement, and registration in the EU database

**Deployer obligations (Article 26)** include following instructions, assigning competent human oversight, monitoring and keeping required logs. The separate **fundamental rights impact assessment** duty in Article 27 applies to specified deployers, including public-law bodies, private providers of public services and deployers of the listed creditworthiness and life/health insurance systems. It excludes Annex III point 2 critical-infrastructure systems and is not a blanket duty for every employer using AI.

The penalties show why getting this right matters. Violations of high-risk obligations reach up to €15 million or 3% of global annual turnover, whichever is higher, and other provisions carry higher maximums still, up to €35m/7% for the most serious prohibited-practice breaches.

### 4.5 Conformity assessment and CE marking

For a high-risk system in scope of the Act, compliance has to produce a **conformity assessment** (a check that the system meets the Act's requirements) and, where applicable, **CE marking**. These are the documents that regulators and customers will ask for. Readers with no EU high-risk systems can skip this section; the *AI Compliance* chapter (Section 6.2) shows how to classify systems to find out.

**Which assessment path applies.** The first question for any high-risk system is whether a notified body is involved.

- Under Article 43, Annex III points 2 to 8 generally use the Annex VI internal-control procedure, without a notified body. This includes the listed critical-infrastructure systems unless the relevant Annex I product legislation also applies.
- For Annex III point 1 biometric systems, the choice between internal control and notified-body assessment depends on the application and availability of harmonised standards or common specifications. Third-party assessment is not categorically required for every biometric system.
- Where Annex I legislation already requires a notified body, that body may cover the sectoral and AI Act requirements together, provided that it is designated for the relevant legislation. This avoids duplicated assessment.

**What self-assessment requires.** Self-assessment is not light-touch. It requires detailed technical documentation of the system's design, architecture, training data, performance metrics, testing results, and risk-management record, assessed against the Act's standards and requirements.

**CE marking.** CE marking is a self-declaration by the manufacturer or provider that a product meets applicable EU harmonised legislation; in most cases it is not a third-party certification mark. It is backed by a technical file and, where required, a third-party conformity assessment. High-risk AI systems must bear the CE marking to indicate conformity with the Act. A notified body that finds a system compliant issues an EU technical documentation assessment certificate with defined content and validity period.

**After the initial assessment.** Conformity assessment is not a one-off gate. Providers should run periodic internal audits of the management system and of AI system performance, monitor for model drift and data-quality degradation, and track regulatory updates and new harmonised standards. For systems certified by a notified body, they should also take part in periodic, typically annual, surveillance audits. Every requirement should be traceable to specific evidence, and a compliance matrix that maps each Article and Annex IV requirement to its documentation, process or test result is invaluable for internal review and notified-body audits. Finally, the assessment must be updated after any "substantial modification", a broad concept covering significant changes to training data, algorithms, intended use or performance characteristics. Change-management processes therefore need triggers that flag when re-assessment is required.

**Timing and harmonised standards.** A complex biometric or safety-critical system needing third-party assessment realistically takes 6-12 months or more, especially while notified-body capacity is being built (as of 2026), so late starters risk missing the deadlines in Section 4.2. Harmonised standards matter because, once published and cited in the Official Journal, conformity with them creates a legal presumption of conformity with the corresponding AI Act requirements, which materially simplifies self-assessment. In substance, the harmonised AI standards require that oversight of AI systems leads to verifiable outcomes, demonstrated through testing. As of 2026, drafting needs steady progress to finish on schedule, which is part of why the Digital Omnibus deferral happened.

### 4.6 Systems outside the high-risk category
Systems outside the high-risk category may still have Article 4 literacy duties and specific Article 50 transparency duties. Providers must generally inform people when they interact directly with AI, unless that is obvious in context, and mark synthetic outputs in machine-readable form within the provision's technical scope and exceptions. Deployers have distinct disclosure duties for deepfakes and certain public-interest text. Human editorial review with editorial responsibility can exempt the latter disclosure; assistive editing and other exceptions also matter. This is not a blanket requirement to label every AI-assisted output. Document the classification rationale and check the exact provision for each use.

If you only buy and use tools, your duties are mainly the deployer duties (Section 4.3) and the AI literacy duty.

### 4.7 General-purpose AI (GPAI) models
If you are a provider of a foundation or GPAI model, separate obligations apply from August 2025, covering technical documentation, a copyright policy and training-content summaries. Fine-tuning or modifying a model may in some circumstances make you a provider; this depends on the extent of the change and the guidance in force, so take advice. Models presenting "systemic risk" carry extra obligations.

---

## 5. Sector-specific rules

AI-specific horizontal rules sit on top of, and are shaped by, existing sectoral regulation. The sectors below show how differently that plays out.

### 5.1 Financial services (UK)
The FCA, the Prudential Regulation Authority (PRA) and the Bank of England have deliberately chosen **not** to create AI-specific rules and said in 2026 that none are planned. Instead, AI must be governed under existing frameworks such as the Consumer Duty, the Senior Managers and Certification Regime (SMCR, which makes named senior people personally accountable), model risk management and operational resilience.

No new rules does not mean no change, because guidance and scrutiny are both moving. By the end of 2026, the FCA is expected to publish practical guidance for firms on applying existing consumer protection rules to AI, and on accountability and the assurance expected from senior managers under the SMCR for harm caused through AI. The **FCA's "Mills Review"** is examining AI's long-term impact on retail financial services, and the **[FCA AI Lab](https://www.fca.org.uk/firms/innovation/ai-lab)** offers a **Supercharged Sandbox** and **AI Live Testing** for trialling AI use-cases with regulator engagement.

Regulators are also watching particular risks: bias and fairness in credit and insurance pricing, cyber risk (including AI-enabled attacks), third-party and model concentration risk (reliance on a few AI infrastructure providers), and operational resilience if AI failures cascade. Under the **Critical Third Party (CTP) regime**, HM Treasury can designate AI and cloud infrastructure providers underpinning the financial system as "critical", subjecting them to direct regulatory oversight.

**Financial services in the EU** must also assess AI Act exposure. Annex III lists certain creditworthiness systems and risk assessment and pricing for life and health insurance for natural persons, not all insurance AI. Applicable sectoral rules and GDPR remain separate requirements.

### 5.2 Healthcare / medical devices (UK & EU)
This is one of the most concretely regulated sectors: "Software as a Medical Device" (SaMD) rules predate the AI Act and the UK AI debate, and AI is being brought into that regime.

**UK (MHRA):** Software can be a medical device when its intended purpose meets the applicable definition; not all software used in healthcare qualifies. The manufacturer determines classification. A UK approved body assesses conformity where required, while some devices can be self-declared; the MHRA regulates and registers devices rather than generally certifying them. Great Britain accepts UKCA and, under transitional arrangements, qualifying CE-marked devices. For EU MDR/IVDR devices, CE acceptance extends to 30 June 2030; legacy devices have different conditions and deadlines. Northern Ireland follows a different path, including CE requirements. Check the MHRA's guidance for the device and market concerned.

The MHRA's **[AI Airlock](https://www.gov.uk/government/collections/ai-airlock-the-regulatory-sandbox-for-aiamd)** programme is a regulatory sandbox specifically for "AI as a Medical Device" (AIaMD). Its Phase 2 involved AI-enabled ambient voice technology, cancer diagnostics, a genetic eye disease detection tool and weight-loss management technology, and it identified the need for pre-market evidence designed around realistic deployment conditions, with post-market monitoring specified from the outset.

The rules themselves are adapting to software that changes after approval. Draft **Medical Devices (Amendment) Regulations 2026** introduce **Predetermined Change Control Plans (PCCPs)**, which let manufacturers define anticipated software modifications in the initial submission, supporting agile development while maintaining oversight. The UK is also moving to a risk-based IVD classification system mirroring the EU IVDR. The MHRA has also clarified borderline cases, for example in its **AVT (ambient voice/scribing tool) guidance** on when AI transcription tools count as a medical device.

**EU (MDR/IVDR + AI Act):** AI-enabled medical devices must satisfy the **Medical Devices Regulation 2017/745 (MDR)** or the **In Vitro Diagnostic Regulation 2017/746 (IVDR)**, as applicable, *and*, where they meet the Annex I high-risk criteria (safety component of an already-regulated product), the **AI Act's** high-risk obligations, which apply from **2 August 2028**. The Commission is also revising **MDR Rule 11** (software classification) to fit AI diagnostic and decision-support tools better. Industry is contesting the distinction between AI that "informs" and AI that "drives" clinical management. Meanwhile, **EUDAMED**, the EU medical devices database, is being progressively activated for transparency and traceability.

**Takeaway for health AI**: expect a combined MDR/IVDR-or-UK-MDR classification alongside AI Act/AI-Airlock-style analysis, plus GDPR/UK GDPR for patient data (almost always special category data, which raises the requirements for lawful basis and safeguards).

### 5.3 Legal services (UK)
Legal regulators take a "no ban, but firm accountability" stance, issuing guidance rather than new rules. The **SRA** has issued a **[warning notice on misuse of AI](https://www.sra.org.uk/solicitors/guidance/misuse-ai/)** and compliance tips. Firms and solicitors must have appropriate oversight and controls, and individuals remain responsible for their work and advice whether or not AI is used. The key risks that the SRA identifies include inaccurate or misleading outputs, confidentiality and data protection breaches, bias, lack of transparency, cybersecurity concerns and uncertain accountability. The **Bar Standards Board (BSB)** published [guidance](https://www.barstandardsboard.org.uk/static/5e1baa5c-614c-4105-afae9a9ccdf8d97b/c0d1ed62-fcad-4a68-8ab810de5fa9b116/Artificial-Intelligence-Guidance-May-2026.pdf) in May 2026 covering transparency, supervision and risk management in barristers' use of AI, following high-profile cases of AI-generated fictitious citations put before courts.

Underlying professional obligations (confidentiality, competence, duty to the court) apply whatever tool is used, so there is no exemption for AI from professional liability. In practice, a legal service provider using AI for drafting, research or client-facing tools should do four things. It should verify all outputs before reliance. It should maintain confidentiality (no client data in public or consumer AI tools). It should disclose AI use to clients. It should also ensure that a named individual, such as the Compliance Officer for Legal Practice (COLP), owns AI risk governance.

### 5.4 Other sectors to flag briefly
- **Employment/HR**: AI in recruitment, monitoring, or performance evaluation is Annex III high-risk under the EU AI Act and is scrutinised by the ICO in the UK for automated-decision and profiling concerns.
- **Insurance**: Annex III specifically lists risk assessment and pricing for natural persons in life and health insurance, not every pricing or claims tool. In the UK, check the FCA Consumer Duty and applicable conduct rules.
- **Public sector / critical infrastructure**: separate, generally stricter timelines and obligations under the AI Act, such as the 2030 transitional deadline for AI already in use by public authorities. UK public bodies should also check the guidance in Section 3.4.

---

## 6. Practical steps

The chapter's main points come together in nine steps. They apply to every organisation, and the notes say where a step differs for a UK organisation with no EU connection.

1. **Inventory and classify** every AI system you develop, procure or deploy, including embedded AI in third-party software, against the EU AI Act tiers, with the rationale in writing (see the *AI Compliance* chapter, Section 6.2). Record for each system whether it has an EU connection (Section 1.1). A UK organisation with no EU connection should still classify, using the tiers as a benchmark, so that it is ready if that changes.
2. **Map to data protection**: identify personal-data processing and significant automated decisions. Screen each use for a DPIA, complete or refresh one where processing is likely to result in a high risk to people, and distinguish UK Articles 22A-22D from EU Article 22.
3. **Review AI-assisted decisions about people** for discrimination risk under the Equality Act 2010.
4. **Map to sector rules**: identify your sector regulator(s) and professional bodies (FCA, MHRA, ICO, SRA/BSB, Ofcom, etc.) and their current AI-specific guidance.
5. **Assign ownership**: a named senior individual accountable for AI risk (mirrors both AI Act governance expectations and UK regulators' accountability expectations, e.g. SMCR, COLP).
6. **Build/require documentation**: technical documentation, data governance records, human oversight design, and - for high-risk systems - conformity assessment evidence from your suppliers if you are a deployer rather than a developer.
7. **Track deadlines actively**: EU high-risk Annex III obligations are due **2 December 2027** (as of 2026), and Annex I product-embedded obligations are due **2 August 2028**. UK sector guidance (for example, the FCA's AI guidance for financial services) is expected through 2026-27.
8. **Monitor for change**: this area is changing quickly, so revisit classification and obligations at least quarterly.
9. **Take legal advice**: have a legal expert confirm which laws apply and review your approach.

---

## 7. References

Bar Standards Board. (2026, May). *Guidance on the use of artificial intelligence and other technologies*. https://www.barstandardsboard.org.uk/static/5e1baa5c-614c-4105-afae9a9ccdf8d97b/c0d1ed62-fcad-4a68-8ab810de5fa9b116/Artificial-Intelligence-Guidance-May-2026.pdf

Bird & Bird. (n.d.). *UK AI regulatory horizon tracker*. https://www.twobirds.com/en/capabilities/artificial-intelligence/ai-legal-services/ai-regulatory-horizon-tracker/uk

Council of Europe. (n.d.). *The framework convention on artificial intelligence*. https://www.coe.int/en/web/artificial-intelligence/the-framework-convention-on-artificial-intelligence

European Commission. (n.d.). *AI Act*. Shaping Europe's Digital Future. https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai

European Commission. (n.d.). *AI Act Article 43: Conformity assessment*. AI Act Service Desk. https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-43

European Commission Joint Research Centre. (n.d.). *Harmonised standards for the AI Act - Joint Research Centre policy brief*. https://ai-watch.ec.europa.eu/news/harmonised-standards-european-ai-act-2024-10-25_en

European Union. (2026). *Regulation (EU) 2026/1744 amending the Artificial Intelligence Act*. https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:L_202601744

Information Commissioner's Office. (n.d.). *What does the UK GDPR say about automated decision-making?* https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/automated-decision-making/what-does-the-uk-gdpr-say-about-adm/

Medicines and Healthcare products Regulatory Agency. (2026). *Regulating medical devices in the UK*. https://www.gov.uk/guidance/regulating-medical-devices-in-the-uk

European Commission. (n.d.). *Recital 27*. AI Act Service Desk. https://ai-act-service-desk.ec.europa.eu/en/ai-act/recital-27

European Commission. (n.d.). *Timeline for the implementation of the EU AI Act*. AI Act Service Desk. https://ai-act-service-desk.ec.europa.eu/en/ai-act/timeline/timeline-implementation-eu-ai-act

European Parliament. (n.d.). *EU AI Act: First regulation on artificial intelligence*. https://www.europarl.europa.eu/topics/en/article/20230601STO93804/eu-ai-act-first-regulation-on-artificial-intelligence

Financial Conduct Authority. (n.d.). *AI Lab*. https://www.fca.org.uk/firms/innovation/ai-lab

Financial Conduct Authority. (n.d.). *AI: Artificial intelligence in financial services*. https://www.fca.org.uk/firms/ai-financial-services

Future of Life Institute. (n.d.). *EU Artificial Intelligence Act*. https://artificialintelligenceact.eu/

Future of Life Institute. (n.d.). *EU Artificial Intelligence Act: AI Act explorer*. https://artificialintelligenceact.eu/ai-act-explorer/

Government Digital Service. (2025). *Guidance for organisations using the Algorithmic Transparency Recording Standard*. GOV.UK. https://www.gov.uk/government/publications/guidance-for-organisations-using-the-algorithmic-transparency-recording-standard

High-Level Expert Group on Artificial Intelligence. (2019, April). *Ethics guidelines for trustworthy AI*. European Commission. https://digital-strategy.ec.europa.eu/en/library/ethics-guidelines-trustworthy-ai

Information Commissioner's Office. (n.d.). *AI and data protection risk toolkit*. https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/ai-and-data-protection-risk-toolkit/

Information Commissioner's Office. (n.d.). *Our work on artificial intelligence*. https://ico.org.uk/about-the-ico/what-we-do/our-work-on-artificial-intelligence/

International Association of Privacy Professionals. (n.d.). *Global AI law and policy tracker*. https://iapp.org/resources/article/global-ai-legislation-tracker

International Association of Privacy Professionals. (n.d.). *Global privacy law and DPA directory*. https://iapp.org/resources/global-privacy-directory

International Association of Privacy Professionals. (n.d.). *US state AI governance legislation tracker*. https://iapp.org/resources/article/us-state-ai-governance-legislation-tracker

Medicines and Healthcare products Regulatory Agency. (n.d.). *AI Airlock: The regulatory sandbox for AIaMD*. GOV.UK. https://www.gov.uk/government/collections/ai-airlock-the-regulatory-sandbox-for-aiamd

*Regulations.AI*. (n.d.). https://regulations.ai/

OECD.AI. (n.d.). *OECD.AI Policy Navigator*. https://oecd.ai/en/dashboards/overview

OECD.AI. (2024, May 20). *Evolving with innovation: The 2024 OECD AI Principles update*. https://oecd.ai/en/wonk/evolving-with-innovation-the-2024-oecd-ai-principles-update

Organisation for Economic Co-operation and Development. (n.d.). *AI principles*. https://www.oecd.org/en/topics/ai-principles.html

Solicitors Regulation Authority. (n.d.). *Misuse of AI: Warning notice*. https://www.sra.org.uk/solicitors/guidance/misuse-ai/

UNESCO. (2021). *Recommendation on the ethics of artificial intelligence*. https://www.unesco.org/en/artificial-intelligence/recommendation-ethics
