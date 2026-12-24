---
title: "Crosswalk: AI Playbook for the UK Government"
section: guide
order: 9
summary: "A comparison of this framework with the UK government's AI Playbook: its ten principles, sections and named tools, where they align and where they differ."
status: in-review
owner: Paul Clough
updated: 2026-11-18
---

# Crosswalk: AI Playbook for the UK Government
### Where this framework aligns with the UK government's own guidance on AI, and where it differs

---

**Where to start.** This appendix is for UK public sector bodies and their suppliers; everyone else can skip it. Start with the ten principles table, then use the later tables to see what to take from the Playbook itself.

## What this is

This appendix compares the framework with the UK government's own guidance on AI. The **[AI Playbook for the UK Government](https://www.gov.uk/government/publications/ai-playbook-for-the-uk-government/artificial-intelligence-playbook-for-the-uk-government-html)** was published in February 2025 as an update to the earlier Generative AI Framework for HMG (His Majesty's Government). Although it was written for the UK public sector, the Playbook is widely used as a benchmark by suppliers to government and by other organisations. Like ISO/IEC 42001 and the NIST AI RMF, it is an existing, trusted source, which makes it a useful test of the framework.

**The purpose is comparison only.** This framework has not been altered to match the Playbook, so a government department, or its supplier, should take what it needs from the Playbook itself. Public bodies should follow the Playbook and any mandatory requirements that apply to them.

This crosswalk was prepared on 1 October 2026 against the HTML edition, which its publishers describe as a living document, so check the current version.

Each row in the tables below is given one of four statuses. **Aligned** means covered in this guide. **Partly** means covered, but differing in depth or scope. **Not covered** means that the item is in the Playbook but not here. **Public sector** means that the item is specific to government and not part of a general framework.

## The ten principles

The comparison starts with the Playbook's ten principles, each of which maps to one or more chapters of this guide.

| # | Playbook principle | In this guide | Status |
|---|---|---|---|
| 1 | You know what AI is and what its limitations are | *AI Foundations*: definitions, types, what makes AI hard to govern. Limitations are spread across chapters; there is no single list of generative AI limitations | Aligned |
| 2 | You use AI lawfully, ethically and responsibly | *AI Regulation: EU & UK Focus*, *AI Compliance*, *AI Ethics* and *Responsible AI* | Aligned |
| 3 | You know how to use AI securely | *Securing AI systems: the language and the checks*: AI-specific threats, security testing, red teaming and threat modelling; security checks in the *AI Project Lifecycle* chapter; security perspective in *AI Foundations*. No dedicated section on secure by design | Partly |
| 4 | You have meaningful human control at the right stages | *AI Governance*, Section 3.5 (meaningful human review); the individual level of responsibility | Aligned |
| 5 | You understand how to manage the full AI life cycle | *AI Project Lifecycle*: five stages from Initiate and Plan to Decommission, with sign-off gates | Aligned |
| 6 | You use the right tool for the job | *AI Foundations* (AI is not automation; not every problem needs AI); *Deploying and using AI you did not build*, Section 2 | Aligned |
| 7 | You are open and collaborative | Stakeholder engagement (*AI Ethics*); peer-champion networks (*AI Adoption and Change Management*). Public transparency registers and external communities of practice are not covered in depth | Partly |
| 8 | You work with commercial colleagues from the start | *Deploying and using AI you did not build*, Sections 2 and 4: vendor and open-source terms in procurement. Early involvement of procurement colleagues is implied, not stated | Partly |
| 9 | You have the skills and expertise needed | *AI Literacy* (tiered by role); AI Readiness Assessment (People and Culture pillar); multidisciplinary roles in the *AI Project Lifecycle* chapter | Aligned |
| 10 | You use these principles alongside your organisation's policies | The framework's central principle: every box augments an existing process, none runs in parallel | Aligned |

## The four sections of the Playbook

Beyond the principles, the Playbook is organised in four sections, running from understanding AI to using it safely and responsibly. Each is compared here topic by topic.

### Understanding AI

| Playbook topic | In this guide | Status |
|---|---|---|
| What is AI (OECD definition) | *AI Foundations* uses the same system-level definition | Aligned |
| Fields of AI (neural networks, machine learning, deep learning, speech, vision, language, generative, agentic) | *AI Foundations*: types of AI, and the relationship between AI, machine learning and data science. Speech recognition and computer vision are not described individually | Partly |
| Limitations (bias, data dependency, accuracy, explainability, cost; generative: hallucination, weak reasoning, context, domain gaps, real-time information) | Bias, explainability, data dependency and cost are covered in *AI Foundations*, the *AI Governance* chapter and the *AI Ethics* chapter; hallucination is covered in the *AI Literacy* chapter, the *AI Compliance* chapter and *Deploying and using AI you did not build*; there is no single consolidated list | Partly |

### Building AI solutions

| Playbook topic | In this guide | Status |
|---|---|---|
| Building a multidisciplinary team | Roles in the *AI Project Lifecycle* chapter (Section 6); *Governance on a page* | Aligned |
| Acquiring skills and talent (learner groups, training) | *AI Literacy*: four tiers by audience, including affected people. Government training courses are public sector | Aligned |
| Working collaboratively (communities of practice, industry, civil society) | Stakeholder engagement and peer champions. External communities of practice are not covered | Partly |
| Defining the goal: problem-led, not technology-led | *AI Strategy*; *AI Foundations*; the Initiate and Plan stage in the *AI Project Lifecycle* chapter | Aligned |
| User research for AI (appropriateness, metrics, evaluating outputs, usability, accessibility, unintended uses) | *Human-centred AI adoption*; related ideas in ADKAR diagnosis (*AI Adoption and Change Management*) and stakeholder engagement | Aligned |
| Identifying use cases, and use cases to avoid | *Finding and shortlisting AI use cases*; value and feasibility matrix (*AI Strategy*). Prohibited practices (*AI Regulation: EU & UK Focus*) and meaningful human review for high-impact decisions (*AI Governance*, Section 3.5) cover part of "use cases to avoid" | Partly |
| Creating the AI support structure (strategy and adoption plan, principles, governance board, communication, sourcing, training; optional use case register, monitoring, review, fallback) | The enterprise activities in the *Blueprint* (Appendix B): strategy, principles, committee, communication plan, AI inventory, monitoring, review, deactivation and fallback | Aligned |

### Buying AI

| Playbook topic | In this guide | Status |
|---|---|---|
| Business cases and spend controls (Treasury Green Book, thresholds) | The business case in *Scaling AI: operating model, portfolio and cost*. The Green Book and spend thresholds are public sector | Public sector |
| Procurement guidance, routes to market, Procurement Act 2023 | *Deploying and using AI you did not build*, vendor and open-source terms, and the supplier check in *Templates: draft AI management documents*. Public procurement frameworks are public sector | Partly |
| Specifying requirements (problem statement, data strategy, bias, supplier transparency, lock-in, integration, IPR (intellectual property rights), risk appetite) | *Deploying and using AI you did not build*, Sections 2 to 4; supplier check; exit and change control | Aligned |
| AI assurance (Introduction to AI Assurance, assurance techniques portfolio, AI Management Essentials) | Assurance in the *AI Project Lifecycle* chapter and *AI Governance*; ISO/IEC 42001 and NIST as assurance frameworks. The Introduction to AI assurance from the Department for Science, Innovation and Technology (DSIT) is listed in Appendix E. AI Management Essentials is named in the Playbook as forthcoming: check its current status | Partly |
| Aligning procurement and ethics (Data Ethics Framework, supplier checklist) | *AI Ethics* and supplier check. The Data Ethics Framework is listed in Appendix E but not discussed | Partly |

### Using AI safely and responsibly

| Playbook topic | In this guide | Status |
|---|---|---|
| Ethics: six themes (see below) | *AI Ethics* and *Responsible AI*, and the EU High-Level Expert Group's seven requirements (*AI Compliance*) | Aligned |
| Transparency, including labelling chatbot responses, and the Algorithmic Transparency Recording Standard (ATRS, the way UK public bodies publish details of their algorithmic tools) | Transparency in the *AI Ethics* chapter, the *AI Regulation: EU & UK Focus* chapter and *Deploying and using AI you did not build*; the ATRS is noted in *AI Regulation: EU & UK Focus* (Section 3.4) and listed in Appendix E | Partly |
| Legal considerations | *AI Regulation: EU & UK Focus*, Section 1 | Aligned |
| Data protection and privacy (early engagement with data protection officers, privacy by design, data minimisation) | *AI Regulation: EU & UK Focus*, Section 3.2; ICO toolkit; impact note template | Aligned |
| Security (secure by design, AI-specific threats, testing, content filtering, validation) | *Securing AI systems: the language and the checks*; no dedicated section on secure by design | Partly |
| Governance (assurance framework, review board, escalation, documented review processes) | *AI Governance*; the *Blueprint* (Appendix B); *Templates: draft AI management documents* (register, risk log, review note) | Aligned |

## The six ethical themes

Within its section on using AI safely and responsibly, the Playbook sets out six ethical themes. Most of them map to this guide's chapters on ethics and trustworthy AI.

| Playbook theme | In this guide | Status |
|---|---|---|
| Safety, security and robustness | Safe, and secure and resilient, among NIST's characteristics (*Trustworthy AI*); *Securing AI systems: the language and the checks* | Aligned |
| Transparency and explainability | Transparency and explainability in the *AI Ethics* chapter; meaningful review | Aligned |
| Fairness, bias and discrimination | Fairness testing across sub-populations (*AI Project Lifecycle*, Section 3.2); *AI Ethics*; Equality Act (*AI Regulation: EU & UK Focus*) | Aligned |
| Accountability and responsibility | Named accountable owner; individual accountability (*Responsible AI*, Section 5.1) | Aligned |
| Contestability and redress | UK GDPR human intervention and contest rights (*AI Regulation: EU & UK Focus*); affected-person literacy. Not treated as a principle in its own right in the *AI Ethics* chapter | Partly |
| Societal wellbeing and public good | Societal and environmental well-being, one of the EU High-Level Expert Group's seven requirements (*AI Compliance*); stakeholder engagement | Aligned |

The Playbook's themes closely match the five cross-cutting principles in the UK government's 2023 white paper, which regulators apply (see *AI Regulation: EU & UK Focus*, Section 3.1), plus societal wellbeing.

## Named tools and references

The Playbook also points readers to specific tools and references. The table notes who issues each one and where, if anywhere, it appears in this guide.

| Named in the Playbook | Issued by | In this guide |
|---|---|---|
| [Algorithmic Transparency Recording Standard](https://www.gov.uk/government/collections/algorithmic-transparency-recording-standard-hub) | UK Government | Public-sector requirement; noted in *AI Regulation: EU & UK Focus* (Section 3.4) and listed in Appendix E |
| [Data Ethics Framework](https://www.gov.uk/government/publications/data-ethics-framework) | UK Government | Listed in Appendix E |
| [Introduction to AI assurance](https://www.gov.uk/government/publications/introduction-to-ai-assurance) | DSIT | Listed in Appendix E |
| Service Standard, Technology Code of Practice | UK Government | The Service Standard is referenced as a delivery lifecycle in the *AI Project Lifecycle* chapter |
| Secure by Design, Cyber Security Standard, National Cyber Security Centre (NCSC) guidance | UK Government, NCSC | NCSC's AI security guidelines in *Securing AI systems: the language and the checks*; Secure by Design and the Cyber Security Standard not covered |
| AQuA Book (analytical quality assurance) | HM Treasury, now maintained by the Government Analysis Function | Not named in the Playbook, but widely used by government analysts. It sets out roles and checks for assuring analysis across its lifecycle, which applies to evaluating AI outputs and models: see *Evaluating AI systems: from tests to evals* and Appendix E |
| Green Book, Sourcing Playbook, Procurement Act 2023 | UK Government | Public-sector spend and procurement: not covered, by design |

## Where the guide goes further

The differences between the two run in both directions. The guide goes beyond the Playbook in the same ways that it goes beyond the standards: a scored readiness assessment, adoption and change management, literacy as a programme and the three levels of responsibility (see *AI Compliance*, Section 8.3). It also offers **crosswalks to ISO/IEC 42001 and the NIST AI RMF**, with a route for smaller organisations, and **draft templates** for the records that an AI management system keeps.

## Where the Playbook goes further

In the other direction, the Playbook goes further on **AI security**, where it covers secure-by-design practice; *Securing AI systems: the language and the checks* covers the AI-specific threats, such as prompt injection and data poisoning. The Playbook also says more about **use cases to avoid** and gives more detail on generative AI limitations. The rest is specific to government. It includes **public-sector procurement mechanics**, namely the Green Book, thresholds for spend control, framework agreements and the Procurement Act. It also includes **mandatory transparency recording** for central government (ATRS), **civil service learning** and a cross-government **community of practice**.

Anyone working in or for a government department should take these from the Playbook itself and follow them alongside this framework.

## Why a crosswalk matters

In government, decision-makers tend to give weight to work that shows how it relates to the documents they are required to follow. An adoption approach that does not reference the Playbook, or the quality assurance expected under the AQuA Book, may be set aside even if its content is sound. The same applies in other regulated sectors. A crosswalk that maps the framework to the sector's own guidance is a way to gain acceptance, and the scan in step 2 of the route is the point at which to identify which documents to map against.

## Notes on this comparison

Addressing any difference above in the framework would be a separate, deliberate step. The *AI Compliance* chapter (Section 8) compares the framework with ISO/IEC 42001 and the NIST AI RMF in the same way. Because the Playbook is a living document, read it directly rather than rely on this comparison alone, and check whether it has been updated since and whether DSIT's AI Management Essentials has been published.
