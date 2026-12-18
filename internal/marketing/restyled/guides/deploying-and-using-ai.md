---
title: "Deploying and using AI you did not build"
section: guide
order: 2
summary: "Roles, the decision to deploy, model types and deployment options, vendor and open-source terms, deployer duties, and governing use once AI is live."
status: in-review
owner: Paul Clough
updated: 2026-11-18
---

# Deploying and using AI you did not build
### Governing the selection, deployment and use of third-party AI

---

**Where to start.** If AI is already live in your organisation, use the five steps in Section 2 to review what you have, not to decide whether to start. If people already use AI informally, begin with the approved-tools list in Section 6, "Govern use once live".

## Why a separate path

Most organisations do not build their own models. They buy software with AI inside, call a foundation model through an application programming interface (API), switch on an assistant such as Microsoft 365 Copilot, or adopt an open-weight model (one whose trained parameters are published so that others can run it). The framework still applies in full, but its emphasis shifts. Because you do not control how the model was built, governance should concentrate on **selecting well, configuring and deploying safely, and using responsibly**. The stages are still those of the *AI Project Lifecycle* chapter, but, as the *Trustworthy AI* chapter notes, the supplier holds much of the evidence, so the deployer has to ask for it rather than produce it.

If your organisation mostly uses assistants, this chapter and *Microsoft Copilot: what to consider for one specific tool* are the place to start.

## 1. Know your role

The first question is what your role is for each AI system, because obligations depend on it, and one organisation often holds several. The EU AI Act and ISO/IEC 42001 each define a set of roles.

| Source | Roles |
|---|---|
| **EU AI Act** | **Provider** (develops a system or model, or has one developed, and places it on the market under its own name); **deployer** (uses a system under its own authority, other than personal non-professional use); **importer** and **distributor** (bring a system into, or make it available on, the EU market); together with providers they are **operators** |
| **ISO/IEC 42001 (clause 4.1)** | Organisations determine their roles, which can include AI provider, producer (developer, operator, tester, deployer, assessor, procurer, governance), customer (including users), partner (integrators, data providers), subject (people affected) and authority (regulators) |

Roles are not fixed. **A deployer can become a provider** under Article 25 of the EU AI Act, for example by rebranding or substantially modifying a high-risk system (see the *AI Regulation: EU & UK Focus* chapter, Section 4.6). So fine-tuning or building a service around a third-party model and offering the result as your own product needs a role check.

**Your role also decides the scope of your assessment.** The AI Readiness Assessment lets you choose whether you build AI, only use AI tools, or both, and questions that apply only to building are then marked not applicable. Decide this up front, and record it.

## 2. Decide whether and where to deploy

Before choosing a product, check that AI is the right tool for the task and decide on what terms to use it. Five steps, worked through in order, help you make that decision deliberately rather than by default:

1. **Define the use case and objectives**, including what success looks like and what is out of scope.
2. **Ask whether AI is the right tool.** A rule, a process change or human judgement may work with less risk (see "Common misconceptions" in *AI Foundations*).
3. **Check the context:** data availability and permissions, performance requirements, ethical considerations, regulatory exposure and **workforce readiness** (skills, trust, change capacity). The AI Readiness Assessment and the AI Project Readiness Assessment help here.
4. **Classify the risk** against your risk taxonomy and, where relevant, the EU AI Act tiers.
5. **Assess impact on the selected model, not just the use case.** The impact assessment must reflect the specific system, its known limitations and how you will configure it, so update it when the model, version or configuration changes.

## 3. Model types and deployment options

Even when you buy rather than build, you still make choices about the model, and each one changes what governance has to cover, as the table shows. *Choosing an approach and a model* explains how to make the choices themselves.

| Choice | Options | What changes for governance |
|---|---|---|
| **Approach** | Predictive, generative, agentic | Predictive: test sets, bias, drift. Generative: hallucination, output evaluation, content and IP risk, prompt injection. Agentic: limits on actions and access, audit trail, a kill switch (a way to stop the agent at once) |
| **Source** | Proprietary (via API or SaaS) or open-source / open-weight | Proprietary: less transparency, dependence on the vendor's updates and terms. Open-weight: more control and inspectability, but you carry hosting, security and patching, and must check licence terms |
| **Size** | Small or large models | Cost, latency, data exposure and explainability trade-offs; smaller models can be easier to host and test |
| **Where it runs** | Vendor cloud (SaaS or API), your cloud tenant, on-premise, edge or on-device | Data flows, residency and transfers, who can access prompts and outputs, security responsibilities, dependency on a third party |
| **How you adapt it** | Use as-is; configure with prompts; retrieval-augmented generation (RAG, which gives the model passages looked up from approved sources); fine-tune (train an existing model further on your own data); build | The more you adapt, the more evaluation and accountability move to you. RAG can reveal content that a user technically has access to but would never have found, so over-permissive file permissions become a real exposure. Fine-tuning or retrieving personal data needs a lawful basis in its own right |

These choices are not made once. Vendors update and retire models, and behaviour can change without any change on your side, so **re-evaluate when the model changes**.

## 4. Vendor and open-source terms

With bought AI, much of what you need to know sits in the contract and the vendor's documentation, and your leverage to get it is greatest before you sign. Ask these questions in procurement, not after signature, and record each answer and who accepted any residual risk.

- **Data use:** is your data used to train the vendor's models? Can you opt out, and is the opt-out retroactive? Who can see prompts and outputs, and how long are they retained?
- **Location and transfers:** where is data processed, who are the sub-processors (other suppliers that handle the data for the vendor), and what transfer mechanisms (the legal routes that allow data to move to another country) apply?
- **Assurance:** what certifications does the vendor hold (for example ISO/IEC 42001, ISO/IEC 27001)? Can you see testing and bias results, not just a statement that testing happened?
- **Documentation:** is there a model card or equivalent covering intended use, known limitations and performance across groups? Do you receive the instructions for use that your own obligations depend on?
- **Intellectual property:** who is liable for infringement claims over outputs, and does the vendor offer indemnities? For open-weight models, do the licence terms allow your commercial use, and do they carry acceptable-use restrictions?
- **Change control:** how are you told about model updates, deprecations and material changes?
- **Incidents and support:** what is the incident notification commitment, and how would you find out something had gone wrong?
- **Audit and exit:** what audit rights do you have, and what happens to your data and your workflows if you leave?
- **Liability:** what do the liability caps and exclusions cover when AI output causes harm?

The answers show where responsibility can sit, but someone still has to hold it. **Allocate responsibilities across the chain** by recording who tests, monitors, handles incidents, informs users and can switch the system off, across you, suppliers, partners and customers (ISO/IEC 42001, control A.10.2). If you provide AI to customers, record their expectations and the instructions and limits you give them (A.10.4).

None of this transfers accountability to the vendor. "Buy" does not exempt you from governance: you remain accountable for how your organisation uses AI and for the people affected.

## 5. Deployer duties

That accountability is set out in law where the EU AI Act applies. Under Article 26, deployers of high-risk AI systems must follow the provider's instructions and assign human oversight to people with the competence, training and authority for it. They must also ensure that input data is relevant to the intended purpose, and monitor operation and report risks and serious incidents. In addition, they must keep the system's logs for an appropriate period and inform workers and their representatives before using the system at work. Some must also carry out a **fundamental rights impact assessment** (Article 27).

Other duties reach beyond high-risk systems, so a deployer of lower-risk AI is not free of obligations. **Transparency duties** (Article 50) apply to systems that interact with people or generate synthetic content, among others, and **AI literacy** (Article 4) applies to everyone using AI in an organisation. A data protection impact assessment (DPIA) is likely to be needed where personal data is processed. Scope and timing change, so check them in the *AI Regulation: EU & UK Focus* chapter and primary sources.

## 6. Govern use once live

Buying AI does not end the work at go-live. Once live, bought AI needs the same monitoring and controls as a system built in-house, with particular attention to how people use it.

- **Monitor** performance, reliability, safety and drift; schedule maintenance and re-evaluation; run periodic assessments such as audits, red teaming and security testing.
- **Plan for unintended uses, external communication and switch-off**, as Section 3.4 of the *AI Project Lifecycle* chapter sets out. ISO/IEC 42001 (A.9.4) expects use to match intended use and documentation, and ISO/IEC 42001 (A.8) covers information for interested parties. Agentic systems need a tested kill switch.
- **Document incidents, issues and risks**, and feed lessons back to the enterprise level.
- **Govern individual use.** Maintain an approved-tools list and an acceptable-use policy, address unapproved use, and support people to verify outputs and decide what to paste in (see the individual level in the *Responsible AI* chapter, Section 5.1).

## Checklist for deployers

This checklist improves the chances of successful adoption but does not guarantee it; each item prompts judgement.

1. Record your role for each system (provider, deployer, importer, distributor, user) and recheck it if you modify or rebrand.
2. Define the use case, and test whether AI is the right tool.
3. Assess readiness, including workforce readiness, and scope the assessment to build, use or both.
4. Classify risk and complete an impact assessment on the selected model.
5. Choose approach, source, size, hosting and adaptation deliberately, and record why.
6. Use the vendor and open-source questions in procurement.
7. Put human oversight, logging, monitoring and incident reporting in place.
8. Forecast unintended uses, plan external communication, and define a deactivation control.
9. Re-evaluate when the model, version or configuration changes.
10. Train users and publish an acceptable-use policy.

*Check the current text of the EU AI Act and your sector rules, and take legal advice before relying on this guide.*
