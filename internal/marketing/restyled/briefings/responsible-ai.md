---
title: "Responsible AI"
section: briefing
order: 9
node: responsible-ai
summary: "The umbrella concept that brings ethics, compliance and governance together as one organisational state."
status: in-review
owner: Paul Clough
updated: 2026-11-18
---

# Responsible AI
### The umbrella concept that brings together ethics, compliance, and governance

---

**Where to start.** If you are new to Responsible AI, start with Section 2 (the plain definition) and the individual-level material in Section 5. If you already run a Responsible AI programme, use Section 6 (maturity) to see where it stands.

## 1. Purpose and scope

Whatever its starting point, an organisation has to ask whether it uses AI responsibly, and that is the question this part of the guide takes up. **Responsible AI** is a result: what an organisation has when three coequal pillars work together. **AI ethics** is the ethical pillar, covered in the *AI Ethics* chapter; **AI compliance** is the lawful pillar, covered in the *AI Compliance* chapter; and **AI governance**, which has four parts (structure and accountability, then a cycle of AI risk, controls and assurance), is covered in the *AI Governance* chapter. Responsible AI leads to **Trustworthy AI**, a property of each system and the subject of the *Trustworthy AI* chapter, and to value and impact once the system is in use.

This chapter takes the organisational view. It explains where the term came from, how major AI developers have run it, how responsibility works at enterprise, project and individual level, and how to judge the maturity of a programme. It leaves the content of the ethical pillar to the *AI Ethics* chapter, which follows.

**A note on terminology:** "Responsible AI", "Trustworthy AI" and "Ethical AI" are used inconsistently, so it helps to fix their meaning at the outset. This guide uses "Responsible AI" for the organisational practice and "Trustworthy AI" for the resulting property of a system, as the EU High-Level Expert Group on AI (HLEG) does (Section 2.2).

---

## 2. What is Responsible AI? Origins and definition

**Responsible AI** means designing, building, buying and using AI in a way that respects people, meets legal duties and remains under control. It is usually pursued through principles such as fairness and avoiding harmful bias, transparency and explainability, privacy and security, reliability and safety, human oversight, and accountability (see the [OECD AI principles](https://www.oecd.org/en/topics/ai-principles.html) and Floridi & Cowls, 2019). The framework turns the principles into practice through the three pillars: ethics decides what the principles mean for each use, compliance makes sure that legal duties are met and can be shown, and governance assigns the owners, controls and checks.

Responsible AI is a **result** and not an activity. The activities are strategy, readiness, literacy, change management, the three pillars and the AI project, each with an owner and a process. Responsible AI is what an organisation has when those activities work together, which is why the framework draws it as an outline around the pillars, the project and the individual. Each pillar adds to existing governance, risk and compliance work and does not replace it.

Most usage also implies doing so *deliberately and by design*, not as an afterthought added to a finished system.

### 2.1 Where the term came from

The term grew out of a decade of shared principles. Industry and civil-society groups published the first statements (the Partnership on AI in 2016, the Asilomar AI Principles in 2017), companies followed with their own principles from 2018, and intergovernmental bodies set common standards (the OECD in 2019, UNESCO in 2021). Corporate practice then moved from principles to operational standards, such as Microsoft's Responsible AI Standard (2022), and ISO/IEC 42001 (2023) made AI management systems certifiable, giving Responsible AI programmes a certifiable management system to build on. The *AI Ethics* chapter covers the declarations themselves.

### 2.2 The EU definition behind the three pillars

The clearest institutional definition comes from the EU High-Level Expert Group's 2019 Ethics Guidelines for Trustworthy AI: trustworthy AI must be lawful, ethical and robust, each necessary but not sufficient on its own. That three-part definition is the source of this guide's three pillars, and the *AI Compliance* chapter sets out the seven requirements that the guidelines build on it.

---

## 3. Where AI ethics fits

Ethics is the pillar concerned with whether a use of AI is *right*, not only whether it is lawful or under control. The *AI Ethics* chapter covers what that means in practice: the principles the major frameworks share, the recurring issues such as fairness and explicability, and the mechanisms that make ethics workable, including review boards, impact assessments and model cards (short documents on a model's intended use and limits).

---

## 4. How major AI developers have put Responsible AI into practice

Large AI developers moved from principles to enforceable internal process earlier than most, so their practice is instructive.

### 4.1 Microsoft's Responsible AI Standard

Microsoft's Responsible AI Standard is built around **six core principles**: fairness, reliability and safety, privacy and security, inclusiveness, transparency, and accountability. Its distinguishing feature is structure. Each principle breaks into specific **goals**; accountability, for example, breaks down into impact assessments, data governance and human oversight as its key enablers. Each goal breaks in turn into concrete **requirements** that engineering teams must satisfy, and each requirement maps to specific tools and practices, so a principle can be traced down to the work a team does. Microsoft also publishes **Transparency Notes** for its AI products, showing customers how a system is governed, mapped, measured, and managed.

### 4.2 Google's AI Principles

Google's AI Principles apply Responsible AI governance across the **entire model lifecycle**, from development and deployment through post-launch monitoring and remediation, with risk identification informed by research, expert input, and pre- and post-launch testing. The principles call for being simultaneously "bold" (rapid innovation and deployment) and "responsible" (safeguarding safety, security, and privacy), a framing in which responsible practice enables innovation.

### 4.3 The common pattern

Microsoft, Google and most other corporate frameworks share a structure. They start from broad **principles**, typically 5-7 of them and closely resembling the EU HLEG's seven requirements, and turn these into **operational goals** or objectives, then into **concrete requirements** that teams must satisfy, and finally into **tools and documentation**, such as impact assessments, transparency notes and model cards, which form the evidence. That structure is the governance logic of the *AI Compliance* chapter and the *AI Governance* chapter, built by individual companies before standards such as ISO 42001 formalised it.

---

## 5. Responsibility at three levels: enterprise, project and individual

Responsible AI is easy to picture as something the organisation simply has, but in practice different people exercise it in different ways. The same three pillars appear differently at three levels, each operating within the one above and all within the boundary set by external regulation. The AI Readiness Assessment measures the enterprise level and the AI Project Readiness Assessment the project level. Neither scores the individual level, which is built through AI literacy, a clear acceptable-use policy and the organisation's culture.

| Level | Ethics | Compliance | Governance |
|---|---|---|---|
| **Enterprise** | AI principles; an ethics review process with authority to require changes | A reference standard; risk-tier classification; AI use policy; a live system inventory | An accountable executive and committee; risk appetite (how much risk the organisation will accept); three lines of defence (operational management, risk and compliance oversight, and independent audit) |
| **Project** | Ethical impact assessment; stakeholder engagement; fairness testing | DPIA (data protection impact assessment, a check on risks to people's personal data) and impact assessments; vendor due diligence; model documentation; conformity or self-assessment (checking a system against legal requirements) | A named accountable owner; risk log; independent review; evidenced sign-off gates; decommissioning plan |
| **Individual** | Asking whether AI is the right tool and who could be harmed; noticing what a tool is not built for; disclosing AI assistance | Following the acceptable-use policy; deciding what goes into a prompt; reporting unexpected access or exposure | Owning outcomes; verifying before relying; acting as genuine human oversight |

### 5.1 The individual level: personal accountability

No policy can cover every prompt, output or decision, which is why Responsible AI is ultimately personal, for builders, configurers and approvers as much as for everyday users. Four ideas recur in what that means in practice:

- **Accountability does not transfer to the tool.** Whoever builds or approves a system, or sends, publishes or acts on its output, is accountable for it. "The AI said so" is not an answer.
- **Verify before you rely.** Treat AI output as a draft from a fast, well-read colleague: check the citation, run the code, sanity-check the number. Give unfamiliar subjects more scepticism, not less.
- **Decide what goes into a prompt.** With generative tools, the most direct personal control is what you put into each prompt, within the acceptable-use policy.
- **Provide genuine oversight.** A human in the loop counts only with the time, authority and information to override (see the *AI Governance* chapter). Disclose when AI helped produce your work, and know whom to tell when something looks wrong.

---

## 6. Maturity models for organisational Responsible AI

Knowing where responsibility sits still leaves the question of how far an organisation's practice has come, which is what maturity models measure. Rather than introduce a separate model, this chapter reads the five levels of the Analytics8 AI Readiness Assessment (see the *AI Readiness* chapter) from a Responsible AI perspective:

1. **Ad hoc**: principles are informal or not yet written down. There is no consistent process, and issues are addressed only as they arise.
2. **Emerging**: early elements, such as a draft policy or a named owner, exist but are informal and inconsistently applied, and action tends to follow an incident or external pressure.
3. **Developing**: governance structures are defined and processes documented, but application varies between teams. This is broadly where standards such as ISO 42001 expect a certifiable organisation to be heading.
4. **Advanced**: practice is consistently applied, measured and integrated into standard development workflows rather than treated as a separate compliance gate.
5. **Optimised**: practice is embedded and actively improved. The organisation shapes external standards and shares its practice, and Responsible AI is competitive differentiation rather than pure risk mitigation.

Most organisations begin at the first levels, and that is a normal starting point.

In the readiness assessment itself, this perspective corresponds to the Governance, Risk & Responsible AI pillar, and Data Foundation and Governance also gate the overall readiness level.

---

## 7. Practical checklist

The checklist below is a set of prompts for judgement. Working through it improves the chances of a successful Responsible AI programme but does not guarantee one.

1. **Adopt an explicit three-pillar structure** (ethics / compliance / governance) rather than treating "Responsible AI" as a vague aspiration - assign clear ownership to each pillar.
2. **Turn principles into requirements** - use the checklist in the *AI Ethics* chapter for principles, the ethics review process and transparency documents, then break each principle into goals and requirements as Microsoft and Google do (Section 4).
3. **Assess your maturity honestly** against the five-level model in Section 6, and treat "Developing" as the realistic near-term target rather than aiming straight for "Advanced."
4. **Make individual accountability explicit** - state that whoever sends, publishes or acts on an output is accountable for it, backed by the acceptable-use policy and role-based literacy (Section 5.1).
5. **Cross-reference existing records instead of duplicating them** - Responsible AI should draw on the same AI inventory, risk register and documentation used for compliance and governance, not create a fourth parallel structure.

---

## 8. References

Crampton, N. (2022, June 21). *Microsoft's framework for building AI systems responsibly*. Microsoft On the Issues. https://blogs.microsoft.com/on-the-issues/2022/06/21/microsofts-framework-for-building-ai-systems-responsibly/

Floridi, L., & Cowls, J. (2019). [A unified framework of five principles for AI in society](https://hdsr.mitpress.mit.edu/pub/l0jsh9d1/release/7). *Harvard Data Science Review, 1*(1).

Future of Life Institute. (2017). *Asilomar AI principles*. https://futureoflife.org/open-letter/ai-principles/

Google. (n.d.). *AI principles*. https://ai.google/principles/

High-Level Expert Group on Artificial Intelligence. (2019). *Ethics guidelines for trustworthy AI*. European Commission. https://digital-strategy.ec.europa.eu/en/library/ethics-guidelines-trustworthy-ai

Microsoft. (n.d.). *Responsible AI principles and approach*. https://www.microsoft.com/en-us/ai/principles-and-approach

OECD. (n.d.). [*OECD AI principles*](https://www.oecd.org/en/topics/ai-principles.html).
