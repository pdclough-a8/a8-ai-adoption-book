---
title: "Regulation at a glance for UK organisations"
section: guide
order: 3
summary: "What applies to a UK-based organisation using or building AI, what applies only if you have an EU connection, and what is a benchmark rather than a legal duty."
status: in-review
owner: Paul Clough
updated: 2026-11-18
---

# Regulation at a glance for UK organisations
### What applies to you, what only applies with an EU connection, and what is a benchmark

---

> **Legal content.** This chapter summarises law and guidance as at December 2026, for general information. It is not legal advice and it does not decide whether a law applies to your organisation. Check the primary sources and take legal advice before you rely on it (see the notice at the front of the book).

**Where to start.** New to AI? Start with the quick-reference table, then read Section 5, Practical steps.

## The short answer

UK organisations meet a mix of EU law, UK law and voluntary standards, and it is not always clear which bind them. This guide sorts the regimes in the *AI Regulation: EU & UK Focus* chapter for such an organisation. The short answer is that, for one that uses or builds AI, **no AI-specific statute applies as of 2026.** Existing law and regulators govern AI instead. The **EU AI Act** applies only with an EU connection, though many UK organisations use it as a benchmark. Standards such as ISO/IEC 42001 and the NIST AI Risk Management Framework (AI RMF) are voluntary, although customers, insurers and procurement teams ask for them and may require them by contract.

This guide also covers the EU, so some statements describe duties that apply only in certain circumstances; the sections below say which. For most organisations, three questions settle what applies: whether they have an EU connection, whether they are in a regulated sector, and whether they are a public body.

![Which AI rules apply to a UK organisation](/images/uk-rules-decision-tree.png)

## Quick reference: what applies to me?

**Key:** <span class="lbl applies">Applies</span> = a legal duty. <span class="lbl scope">If in scope</span> = a legal duty if you are in that sector or meet the condition. <span class="lbl bench">Benchmark</span> = good practice, not a legal duty for you. <span class="lbl vol">Voluntary</span> = your choice. <span class="lbl na">Not applicable</span> = does not bind you. "EU connection" means any of the three tests in Section 2. **Abbreviations:** ICO = Information Commissioner's Office, the UK data protection regulator. PRA = Prudential Regulation Authority, the regulator of banks and insurers. CMA = Competition and Markets Authority. DPIA = data protection impact assessment, a written assessment of the privacy risks of using personal data. ATRS = Algorithmic Transparency Recording Standard, the UK government standard for publishing records of algorithmic tools. Article 4 of the EU AI Act covers AI literacy, and Article 50 covers transparency duties for chatbots and synthetic content.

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

## 1. What applies to every UK organisation

A UK organisation that uses or builds AI is already subject to existing law, with or without an EU connection. Section numbers in the last column refer to the *AI Regulation: EU & UK Focus* chapter.

| Area | What applies | More detail |
|---|---|---|
| **Data protection** | UK GDPR, the Data Protection Act 2018 and the Data (Use and Access) Act 2025, regulated by the Information Commissioner's Office (ICO). This includes lawful basis, data protection impact assessments (DPIAs), rules on automated decision-making and international transfers | Section 6; ICO toolkit |
| **Equality and discrimination** | The Equality Act 2010 applies to AI-assisted decisions in employment, credit, housing, insurance and services. Liability stays with the organisation using the system | Section 6 |
| **Consumer protection and product liability** | Rules on unfair or misleading practices apply to claims about AI and to AI-driven dealings with consumers. Product liability law (the Consumer Protection Act 1987) applies to defective products | Section 6 |
| **Intellectual property and confidentiality** | Copyright, confidentiality and contract law bear on training data, outputs and what you may put into AI tools | Section 6 |
| **Sector regulators and professional rules** | Regulators such as the FCA and PRA, MHRA, Ofcom, the CMA and professional bodies such as the SRA and BSB apply their existing rules to AI | Section 7 |
| **Online safety** | The Online Safety Act 2023 applies to services in scope, regulated by Ofcom | Section 5 |
| **Public sector** | Public bodies follow government guidance, such as the AI Playbook for the UK Government and the GOV.UK Service Standard. Central government departments and arm's length bodies are expected to record algorithmic tools under the Algorithmic Transparency Recording Standard (ATRS); confirm whether it applies to you | *Crosswalk: AI Playbook for the UK Government*; *Standards, frameworks and guidance* |

**How UK regulators approach AI.** The UK takes a sector-led, principles-based approach, in which existing regulators apply cross-cutting principles within their own remits. The government's 2023 white paper set out five such principles: safety, security and robustness; appropriate transparency and explainability; fairness; accountability and governance; and contestability and redress. They line up with the principles in the *AI Ethics* chapter. Because legislation may change, check the *AI Regulation: EU & UK Focus* chapter.

## 2. What applies only if you have an EU connection

Because the EU AI Act can apply outside the EU's borders, being based in the UK does not by itself put a system outside it. The three questions below are a first screen only. They suggest whether the Act may apply to a system, and a legal adviser should confirm the answer. Ask them of each system:

1. Do you **place the system on the EU market**, for example by selling or supplying it to customers in the EU?
2. Does the system's **output affect people in the EU**, or is it **used in the EU**?
3. Do you have **EU subsidiaries, offices or staff** who use or deploy it?

If any answer is yes, the **EU AI Act** is likely to apply, with obligations that depend on whether you are the provider, deployer, importer or distributor (see *Deploying and using AI you did not build*). For a system that the Act covers, that brings:

- the **risk tiers** and the duties that go with each, including conformity assessment for high-risk systems;
- **Article 4 (AI literacy):** as amended in July 2026, a duty to take measures to support the development of AI literacy among staff and others operating or using AI on your behalf, without guaranteeing a specific individual level;
- **transparency duties** (Article 50) for chatbots and synthetic content;
- obligations for **general-purpose AI models**;
- potentially **EU GDPR** and the EU's revised **Product Liability Directive**, each subject to its own scope and commencement rules, not automatically because the AI Act applies.

If all three answers are no, the Act does not bind you. That answer can change, however, because an EU connection can arise without anyone noticing, through a customer, supplier, platform or cross-border team, so revisit the questions when AI use changes. The Act's dates have also changed, so see the *AI Regulation: EU & UK Focus* chapter, Section 4.2, and take legal advice.

## 3. What is a benchmark or voluntary for a UK organisation

Some frameworks do not bind a UK organisation by law but are still worth using, and the last column of the table says why.

| Item | Status for a UK organisation | Why use it |
|---|---|---|
| EU AI Act risk tiers | A benchmark, unless the Act applies to you | The most detailed public classification of AI risk, useful for your inventory |
| EU AI Act Article 4 literacy | Best practice, unless the Act applies to you | Staff who understand AI use it more safely, and customers may ask |
| ISO/IEC 42001 | Voluntary, but certifiable | Evidence of good governance that customers, insurers and procurement request |
| NIST AI RMF | Voluntary | A recognised risk methodology |
| OECD AI Principles, UNESCO frameworks | Soft law | Shared language and common principles |

## 4. Reading the rest of this guide as a UK organisation

Much of this guide is written with EU law in view, so a UK-only organisation should read some of its wording differently.

| Where the guide says... | For a UK-only organisation, read it as... |
|---|---|
| "The EU AI Act requires..." | A legal duty only if you have an EU connection (Section 2); otherwise a benchmark |
| "Article 4 AI literacy obligation" | A legal duty with an EU connection; best practice otherwise |
| "Classify against the EU risk tiers" | Recommended as a benchmark; a legal requirement only with an EU connection |
| "UK GDPR", "DPIA", "ICO" | Applies to you, wherever you operate in the UK |
| "Sector regulators" | Applies to you if you are in that sector |

## 5. Practical steps

Putting this together, a UK organisation can work through six steps.

1. Record, for each AI system, whether it has an EU connection (Section 2).
2. Complete a DPIA wherever processing personal data is likely to result in a high risk to people, which is often the case with AI. Whether a DPIA is needed depends on the processing, so screen each use; the duty applies to any UK organisation whose processing meets the test.
3. Check your sector regulator's and professional body's current guidance.
4. Review AI-assisted decisions about people for discrimination risk.
5. Adopt the EU tiers and Article 4 as benchmarks if you do not have an EU connection, so you are ready if that changes.
6. Have a legal expert confirm which laws apply and review your approach.
