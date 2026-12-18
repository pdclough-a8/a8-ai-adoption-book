---
title: "Trustworthy AI"
section: briefing
order: 11
node: trustworthy
summary: "The outcome of the framework: what makes an individual AI system trustworthy, how the major frameworks describe it, and how to produce and evidence it through the project lifecycle."
status: in-review
owner: Paul Clough
updated: 2026-11-18
---

# Trustworthy AI
### The outcome the framework is built to produce, and how to evidence it

---

**Where to start.** If you only use bought tools, go to Section 6.2, "What evidence cannot show", Section 7, "Practical checklist", and the *Deploying and using AI you did not build* chapter.

## 1. Purpose and scope

This chapter covers **Trustworthy AI**, the last box in the AI Adoption Framework and the outcome the rest of the framework exists to produce. The earlier chapters, from strategy to the project lifecycle, all serve this outcome: systems that people can reasonably rely on. The chapter asks what makes a single AI system deserve trust and how the major frameworks describe it. It draws on the US National Institute of Standards and Technology (NIST), the EU High-Level Expert Group on AI (HLEG), the EU AI Act, the Organisation for Economic Co-operation and Development (OECD) AI Principles and ISO/IEC 42001. It then shows why trustworthiness is balanced rather than maximised, how it is built in through the stages of the *AI Project Lifecycle* chapter and evidenced at its gates, and why it has to be maintained after launch.

---

## 2. What is trustworthy AI? Core concepts

### 2.1 A property of a system, not an organisation

The *Responsible AI* chapter uses "Responsible AI" for the organisational practice (ethics, compliance and governance together) and "Trustworthy AI" for the resulting property of the system. This matches the EU HLEG and NIST, which both describe trustworthiness as a characteristic of an AI system.

The two are correlated but not identical, and the difference works in both directions. An organisation with excellent Responsible AI practice can still ship an untrustworthy system if the lifecycle was not followed for it. Equally, a system can be built carefully inside an organisation with weak enterprise capability, although that success is harder to repeat. This is why the framework places the **AI Project** box between Responsible AI and Trustworthy AI: trustworthiness is produced one system at a time.

### 2.2 Trust should rest on evidence

"Trustworthy" is a claim about what the system *deserves*, whereas "trusted" describes what people feel, and the two can diverge in either direction. People can over-trust a system that does not deserve it and stop checking its outputs. Or they can under-trust one that does, and refuse to use it, which wastes the investment (see the *AI Adoption and Change Management* chapter). Neither is the goal. The aim is **calibrated trust**, that is, trust that matches the evidence.

### 2.3 Three framings of the same idea

If trust has to rest on evidence, the next question is evidence of what. The book draws on three complementary framings of the answer, running from the organisational to the technical.

The broadest is **the EU HLEG's "lawful, ethical, robust"** (2019). It is the organisational-structure view, and the direct source of the three-pillar model of Responsible AI described in the *AI Compliance* chapter, Section 2.2. The HLEG then translated that view into **seven key requirements**, properties a system should show, which the table in Section 3.1 lists. To make them usable, it also published the **Assessment List for Trustworthy AI (ALTAI)** as a practical self-assessment against them.

The most technical framing is **NIST's seven characteristics** (AI 100-1). They are the closest to a technical specification and the most widely cited, which is why Section 3 uses them as its starting point.

---

## 3. The characteristics of a trustworthy system

NIST's AI Risk Management Framework describes trustworthy AI through seven characteristics. NIST is careful to say that they are *interacting and sometimes competing attributes to be balanced for the system's context*, not a checklist to satisfy independently, a point Section 4 returns to.

- **Valid and reliable**: the baseline condition. Does the system do, accurately and consistently, what it claims to do? Without this, the others matter little.
- **Safe**: the system does not endanger life, health, property or the environment, including through graceful failure and monitoring.
- **Secure and resilient**: it withstands adversarial attack (for example data poisoning, which corrupts the data a model learns from; model extraction, which copies a model through repeated queries; and prompt injection) and recovers from disruption.
- **Accountable and transparent**: documentation, provenance and available redress. NIST describes this characteristic as cross-cutting, because it relates to all the others.
- **Explainable and interpretable**: both how a decision was produced and what it means in context for the person affected.
- **Privacy-enhanced**: safeguarding autonomy, identity and dignity, for example through data minimisation and privacy-enhancing technologies (methods that let data be used while limiting what it reveals).
- **Fair, with harmful bias managed**: the system addresses systemic, statistical and human-cognitive sources of bias.

### 3.1 How the frameworks line up

A team working to more than one framework soon finds that they use different words for overlapping ideas. The table below lines them up as a working guide, not a legal mapping: matches are approximate, and some rows combine ideas that the sources treat separately.

| NIST characteristic | EU HLEG requirement | EU AI Act high-risk provision (Articles 8-15) | OECD AI Principle |
|---|---|---|---|
| Valid and reliable | Technical robustness and safety | Accuracy and robustness (Art. 15) | Robustness, security and safety |
| Safe | Technical robustness and safety | Risk management system (Art. 9) | Robustness, security and safety |
| Secure and resilient | Technical robustness and safety | Cybersecurity (Art. 15) | Robustness, security and safety |
| Accountable and transparent | Accountability; transparency | Technical documentation (Art. 11), record-keeping (Art. 12) | Accountability; transparency and explainability |
| Explainable and interpretable | Transparency | Transparency and instructions for use (Art. 13) | Transparency and explainability |
| Privacy-enhanced | Privacy and data governance | Data governance (Art. 10) | Human rights, democratic values and fairness (including privacy) |
| Fair, with harmful bias managed | Diversity, non-discrimination and fairness | Data governance, including bias checks (Art. 10) | Human rights, democratic values and fairness |
| (not a separate NIST characteristic) | Human agency and oversight | Human oversight (Art. 14) | Human rights, democratic values and fairness |
| (not a separate NIST characteristic) | Societal and environmental well-being | - | Inclusive growth, sustainable development and well-being |

Three points follow from the comparison. First, **human oversight** and **societal and environmental well-being** are explicit in the HLEG list but are not separate NIST characteristics, so a team working only from NIST should add them deliberately. Second, **ISO/IEC 42001** asks the organisation to set AI objectives and manage them through its management system. Its Annex C lists example objectives (accountability, fairness, privacy, robustness, safety, security, and transparency and explainability) that line up closely with the characteristics above. Third, the frameworks differ in force: EU AI Act obligations bind high-risk systems in scope, while the others are voluntary. The *AI Regulation: EU & UK Focus* chapter and *AI Compliance* cover scope and timing.

---

## 4. Trade-offs between the characteristics

It would be convenient if every characteristic could be pushed to its maximum, but no system manages that, and the frameworks say so. Improving one characteristic often costs something on another, and the common tensions are these:

- **Accuracy and interpretability**: the most accurate model may be the hardest to explain.
- **Accuracy and fairness**: removing a source of bias can reduce headline accuracy, and the competing technical definitions of fairness cannot all be satisfied together (see the *AI Ethics* chapter, Section 3.3).
- **Privacy and fairness testing**: testing for bias usually requires knowing the protected characteristic being tested for, which conflicts with data minimisation.
- **Transparency and security**: detailed disclosure of how a system works can help an attacker.
- **Safety and usefulness**: tighter safeguards can cause a system to refuse legitimate requests.

Nor can a strong score on one dimension make up for a weak one: a secure but unfair system, or an accurate but uninterpretable one, is not trustworthy. Because the balance has to be struck somewhere, trade-offs must be **made deliberately, by someone with the authority to make them, and recorded**, rather than arising by default from whatever the build team optimised. In practice that takes four steps:

1. Identify which characteristics matter most for this use case and the people affected, using the risk tier from the *AI Governance* chapter.
2. Set a target or threshold for each important characteristic, before build, so that testing has something to be checked against.
3. Record each trade-off, the options considered and the rationale, in the same place as the rest of the evidence.
4. Have the accountable owner accept the residual position, and revisit it when the system or its context changes.

---

## 5. Producing trustworthiness through the project lifecycle

Trustworthiness cannot be added by testing at the end, because by then the choices that shape it, about data, design and oversight, have already been made. Instead it is produced at each stage of the existing delivery lifecycle, augmented for AI as the *AI Project Lifecycle* chapter describes. The table shows where each characteristic is mainly built in.

| Lifecycle stage | What builds trustworthiness | Characteristics mainly addressed |
|---|---|---|
| **Initiate & Plan** | Named accountable owner; impact assessment; use case classified against the risk taxonomy; initial risk identification; stakeholder and user expectations recorded | Accountability, safety, privacy, fairness |
| **Design, Develop & Train** | Responsible AI requirements written into the system specification; data lineage and quality; independent testing and validation; fairness testing; security and architecture review; model documentation; red teaming and threat modelling | Validity and reliability, fairness, security, explainability, transparency |
| **Deploy** | Pre-live assurance; go/no-go against pre-agreed criteria; guidance for affected users; instructions for use for deployers | Transparency, safety, accountability |
| **Operate & Monitor** | Monitoring for drift, bias and accuracy; incident reporting; periodic independent re-review; log of human overrides; a control to restrict or switch the system off | Reliability, safety, fairness, human oversight |
| **Decommission** | Retirement plan; data deletion or archiving; lessons fed back to enterprise capability | Privacy, accountability |

Of all these, the **specification** is the most often missed step. Unless fairness, transparency, security and human oversight are written down as requirements, later tests have nothing to measure against and "trustworthy" becomes a matter of opinion.

---

## 6. Evidencing trustworthiness

### 6.1 The evidence pack

Building trustworthiness in is only half the task; the organisation also has to be able to show it. That happens at the sign-off gates in the *AI Project Lifecycle* chapter (Section 4), where each gate needs a named document and the go-live gate needs a **consolidated evidence pack** that refers to them. A trustworthy-AI evidence pack typically brings together:

- The impact assessment, and the risk classification with its rationale
- The system specification showing the trustworthiness requirements and thresholds
- Model documentation (a model card or equivalent): intended use, training data, known limitations, evaluation results
- Validation results, including fairness and bias testing across relevant sub-populations, with findings tracked to closure (for generative systems, the eval results and release thresholds described in *Evaluating AI systems: from tests to evals*)
- Security assessment and adversarial testing results
- The record of trade-off decisions and who accepted them
- Human oversight arrangements, including how the organisation stops meaningful review from becoming a formality (see the *AI Governance* chapter)
- The monitoring plan, alert thresholds and the deactivation trigger (the condition that switches the system off)

The pack is what lets an organisation pass the test set in the *AI Maturity and Adoption* chapter. Asked to prove that a system is reliable, explicable and fair, could the organisation produce the evidence, or would it have to assemble it under pressure?

The DeLone and McLean model described in *Measuring the success of an AI system* is one way to organise the validation and monitoring evidence that goes into the pack.

### 6.2 What evidence cannot show

Even a complete evidence pack reduces uncertainty rather than removing it, and it helps to be clear about why. Four limits apply:

- Testing shows behaviour on the cases tested, not on every case. Systems built on general-purpose models can behave unexpectedly on inputs that nobody anticipated.
- A system that was fair and reliable at launch can degrade as the data or the world changes.
- Some properties, such as explainability, are partly a judgement about what the audience needs, not only a technical measure.
- Where AI is bought rather than built, the supplier holds much of the evidence. The deployer must ask for it and judge it (see *Deploying and using AI you did not build*).

A trustworthiness claim should therefore be scoped (this system, this purpose, these conditions), dated and reviewed, so that nobody reads it as a guarantee it cannot give.

### 6.3 Maintaining trust after launch

Trustworthiness is maintained, not achieved once. The Operate & Monitor activities (monitoring, incident reporting, periodic assurance) exist precisely because evidence becomes out of date. A material change to the model, the data, the use or the user population triggers re-assessment, and a serious incident triggers restriction or withdrawal of the system while it is investigated. How an incident is handled also matters: one that is found, reported and fixed can strengthen justified trust, whereas one handled badly damages trust faster than the trust was built.

---

## 7. Practical checklist

This checklist improves your chances of building systems that people can reasonably rely on, but it does not guarantee that outcome; each item prompts judgement.

1. **Treat trustworthiness as a system property** - assess it system by system through the project lifecycle, rather than assuming that organisational maturity guarantees it.
2. **Choose and name your characteristics** - use NIST's seven as the base, and add human oversight and societal and environmental well-being if you work from them alone.
3. **Write trustworthiness requirements into the specification**, with thresholds, before build starts.
4. **Record trade-offs deliberately** - what was balanced against what, why, and who accepted it.
5. **Test across the characteristics, not just accuracy** - including fairness across sub-populations, security and adversarial testing, and interpretability checks, independently of the build team.
6. **Document the system** - with a model card or equivalent covering intended use, limitations and evaluation results, and provide instructions for use for deployers and users.
7. **Define the evidence pack for the go-live gate**, and decide who signs it off, at the start of the project.
8. **Protect meaningful human oversight** - design for it, and test that it works in practice.
9. **Monitor after launch** - for drift, bias and incidents, with alert thresholds, re-review triggers and a control to restrict or switch off the system.
10. **Scope and date every trust claim**, and re-assess when the system, its data or its context changes.
11. **For bought AI, ask the supplier for the evidence** - and judge it, rather than relying on the supplier's own assurance.

---

## 8. References

High-Level Expert Group on Artificial Intelligence. (2019). *Ethics guidelines for trustworthy AI*. European Commission. https://digital-strategy.ec.europa.eu/en/library/ethics-guidelines-trustworthy-ai

National Institute of Standards and Technology. (n.d.). *AI risks and trustworthiness*. https://airc.nist.gov/airmf-resources/airmf/3-sec-characteristics/

National Institute of Standards and Technology. (2023). *Artificial intelligence risk management framework (AI RMF 1.0)* (NIST AI 100-1). https://www.nist.gov/itl/ai-risk-management-framework

Organisation for Economic Co-operation and Development. (n.d.). *AI principles*. https://www.oecd.org/en/topics/ai-principles.html
