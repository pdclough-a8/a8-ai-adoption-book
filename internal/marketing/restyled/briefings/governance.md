---
title: "AI Governance"
section: briefing
order: 7
node: governance
summary: "Who decides, who is accountable and is it working: governance structures, three lines of defence, the risk taxonomy and meaningful human review."
status: in-review
owner: Paul Clough
updated: 2026-11-18
---

# AI Governance
### Structures, roles and risk management for organisations developing or deploying AI

---

**Where to start.** The smallest workable governance is one named owner, one inventory, one AI policy and one low, medium or high rule; see the working-group paragraph in Section 3.2. The ISO/IEC 42001 clause material in Section 3.1 is for organisations working towards that standard.

## 1. Purpose and scope

AI compliance, covered in the *AI Compliance* chapter, is the work of gathering *evidence* that an organisation follows the rules. This chapter covers the structures, roles and risk-management processes that direct how AI is developed and deployed in the first place, which together make up **AI governance**. Both differ from the *legal* requirements set out in the *AI Regulation: EU & UK Focus* chapter. In the three-pillar model (*Responsible AI*, Section 2.2), governance puts **robustness** into practice: it turns principles into practice through four parts: structure and accountability, then a cycle of AI risk, controls and assurance.

The chapter first separates governance from risk management, then sets out the structures and roles from the board to named owners. It then covers risk management in depth and its link to the EU AI Act's own risk management requirement, and names the ISO standards for governance and risk beyond ISO/IEC 42001.

**Caveat:** AI governance practice is younger and less standardised than AI law, so expect more variation between organisations than the regulation chapters suggest.

---

## 2. What is AI governance? Core concepts

**AI governance** is the set of policies, structures, and oversight mechanisms an organisation uses to direct how AI systems are designed, developed, procured, deployed, and retired, and to hold people accountable for those decisions. It is broader than risk management: it covers who decides, who is accountable, what is escalated to whom, and how AI connects to existing decision-making structures (the board, the executive committee, risk committees).

### 2.1 Governance vs. risk management - a precise distinction

The terms are often used interchangeably but answer different questions:
- **AI governance** answers: *who is allowed to decide what, who is accountable, and how is oversight structured?*
- **AI risk management** answers: *what could go wrong with this specific AI system, how likely and severe is it, and what do we do about it?*

Risk management is the operational process inside governance: governance needs it for information, and it needs governance to supply someone empowered to act on its findings.

### 2.2 Data governance and AI governance

**Data governance** is the set of roles, rules and processes that decide who owns data, how its quality is kept up, who may use it and for what, and how long it is kept. An organisation needs it whether or not it uses AI, because reporting, analytics, operations and AI all depend on the same data. It is a foundation for all use of data, not an AI task, and it is usually led by a head of data or a data owner and not by the AI team.

AI governance builds on this foundation and does not replace it. An AI system inherits the quality, access rules and privacy controls of the data it uses, so weak data governance limits what AI can do reliably and makes its risks harder to see. The *AI Readiness* chapter assesses this as the Data Foundation pillar. Data governance does not have to be complete before the first AI pilot: a low-risk pilot on well-understood data can run while the foundations are strengthened. However, the scale of AI use should not run ahead of them, because pilots that rely on data with no owner, no inventory or uncertain quality often stall when the organisation tries to scale them.

The practical starting points are a named owner for each important data set, an inventory of what data exists and where it is held, basic quality checks, access rules and retention rules. Batchelder (2024) gives a practical approach to building a data governance programme and is a useful resource for organisations that do not yet have one.

AI also raises questions that IT governance and data governance often cannot catch. *AI Foundations* (Section 5) explains the technical reasons, among them probabilistic outputs and drift after deployment, which mean oversight must continue after launch. Two organisational differences matter as much. The first is **third-party and foundation-model dependency**: most organisations do not build their own models, so governance must cover AI embedded in vendor products and foundation-model APIs, not just internal systems. The second is **diffuse accountability**. One AI system can span data science, IT, legal, a business unit and an external vendor, so the question of who owns it is often unclear without deliberate governance.

### 2.3 The four parts of AI governance in the framework

In the framework, AI governance has four parts. **Structure and accountability** names who is responsible and sets the AI policy. Three parts then work as a cycle. **AI risk** asks what could go wrong with a system and how much risk is acceptable. **Controls** are the policies, processes, safeguards and human oversight that reduce that risk. **Assurance** is independent checking that the controls work, through monitoring, internal audit and management review, and what it finds returns to the assessment of risk. Enterprise security is included within controls. Each part extends governance, risk and compliance work that the organisation already does, and is not a separate structure.

The standards divide governance and risk differently (National Institute of Standards and Technology, 2023; International Organization for Standardization, 2023), so the four parts follow the logic of ISO/IEC 42001 and draw on the NIST function for accountability structures and periodic review.

| Standard | How it treats governance and risk |
|---|---|
| NIST AI RMF | Govern is a cross-cutting function alongside Map, Measure and Manage, which together make up risk management |
| ISO/IEC 42001 | Risk assessment sits within a management system that moves from leadership to planning, operation and performance evaluation |

The table summarises what is typically involved in each part. The later sections describe each activity in more detail.

| Part | Typical activities | Typical output |
|---|---|---|
| **Structure and accountability** | Set up the AI working group and name the accountable executive; approve the AI policy; write down decision rights and the escalation path | Terms of reference, AI policy and decision rights |
| **AI risk** | Agree a risk appetite; give each inventory entry a risk level; write a risk assessment before approving a medium-risk or high-risk system; reassess at set points and on a schedule | Risk appetite statement, risk register and assessments |
| **Controls** | Open a front door for ideas with a one-page form; build the AI inventory; turn the AI policy into rules staff can follow; require meaningful human review; secure each system and give agents their own identity and limits | Idea form, inventory, staff-facing rules, human review procedure and security review |
| **Assurance** | System owners confirm each quarter that controls operate; risk or compliance staff sample the evidence; internal audit or an external reviewer checks the whole arrangement at least annually; the board receives reports twice a year | Quarterly confirmations, audit and board reports |

---

## 3. Governance structures and roles

Structures come first, because risk management needs someone empowered to act on its findings (Section 2.1), and the structures start with the board.

### 3.1 Board and executive-level oversight

The World Economic Forum's board-level AI guidance ("Empowering AI Leadership: An Oversight Toolkit for Boards of Directors," developed with over 100 companies across six countries) frames AI oversight as a distinct board responsibility, alongside financial and cyber risk. It sets out ten governance principles and around 75 recommended actions covering fairness, transparency, and bias measurement, among others. Board oversight typically involves:
- Ensuring the organisation has *some* AI inventory and risk classification process, even if the technical detail is delegated
- Setting the organisation's AI risk appetite (how much AI-related risk it will accept in pursuit of AI's benefits)
- Receiving periodic reporting on AI incidents, audit findings, and regulatory developments
- For high-stakes deployments (autonomous or agentic AI, meaning systems that plan and act with limited human direction, and safety-critical uses), engaging directly rather than delegating entirely. The WEF's 2026 agentic AI guidance argues that boards must include deliberate "pause points" requiring human authorisation for high-stakes autonomous actions, rather than assume that legacy oversight will catch problems in time.

*For organisations working to ISO/IEC 42001; others can skip to Section 3.2.*

**Scope and context for the AI management system.** Everything else in the management system, from risk criteria to objectives and controls, depends on its scope, so the scope is worth documenting first. That means recording (1) the AI systems and activities in scope; (2) the organisation's roles in relation to them (for example provider, deployer or user); (3) the external and internal issues that affect it (legal requirements, regulator expectations, culture, competition); and (4) the needs and expectations of interested parties such as customers, staff, regulators and affected people. ISO/IEC 42001 (clauses 4.1 to 4.3) expects this scope to be documented.

**An AI policy set by top management.** Top management should own the AI policy. It is separate from both the AI principles, which state values, and the acceptable-use policy, which says what staff may do with which tools. ISO/IEC 42001 (clause 5.2 and control A.2.2) expects the AI policy to suit the organisation's purpose, frame AI objectives, commit to meeting applicable requirements and to continual improvement, and be documented, communicated internally and available to interested parties where appropriate. The policy should refer to other policies (A.2.3) and be reviewed at planned intervals (A.2.4).

### 3.2 Governance committee structures

Most working AI governance functions have some version of three elements. The first is an **AI working group**, sometimes called a steering or governance committee: a cross-functional body, drawing on legal and compliance, data protection, information security, engineering and data science, and the relevant business units. It meets regularly to review the AI inventory, approve high-risk use cases and escalate issues.

The second is a **named accountable executive**. This is sometimes a Chief AI Officer and sometimes an existing role, such as the CTO, Chief Data Officer or Chief Risk Officer, taking on AI as an explicit remit. The EU AI Act requires no specific "AI Officer", but it does require *someone* to be accountable for the literacy, risk management and documentation obligations it imposes. Sector regulators expect the same, for example the Senior Managers and Certification Regime (SMCR) in UK financial services and the Compliance Officer for Legal Practice (COLP) in law firms. SMCR makes named senior people personally accountable, and a COLP is the person responsible for a law firm's compliance with its regulator's rules.

The third is a set of **escalation paths**: a defined route for flagged risks, such as bias findings, security concerns and incidents, to reach senior management or the board for high-risk systems, rather than being resolved silently at working level.

In practice an **AI working group** is often the first step, because it can be set up before a formal committee is needed. It has terms of reference, benefits from an executive sponsor, and gives each member a remit and a deliverable, since otherwise it becomes a discussion forum. As it matures it keeps the inventory, approves medium-risk and high-risk uses, and decides whether each use continues, changes or stops. It receives reports on incidents, which are normally handled by an existing team, such as IT service or security, and not by a new one.

For a one-page view of roles, the accountability chain, a RACI (a table of who is responsible, accountable, consulted and informed) for key documents, decision thresholds and the escalation route, see *Governance on a page*.

### 3.3 The "three lines" model applied to AI

To divide these responsibilities, many organisations adapt to AI the classic "three lines of defence" model from internal audit and risk practice:

1. **First line**: the teams building or deploying AI, who manage risk day-to-day as part of their normal work.
2. **Second line**: a central AI governance or risk function setting policy and standards, and providing oversight and challenge.
3. **Third line**: internal audit, providing independent assurance that the first two lines work.

The three lines divide responsibilities; they are not successive stages of the "risk → controls → assurance" cycle. First-line teams assess risks and operate controls, second-line functions support and challenge them, and internal audit independently assesses both. Schuett (2023, GovAI) applies this model to AI and discusses where functions such as red teams (teams that deliberately try to make systems fail) and model review belong.

### 3.4 Extend existing structures rather than building a parallel AI governance function

**The three lines should extend your existing risk, audit, and assurance functions, not form a new AI-specific structure alongside them.** Extending to AI/ML the remit of a body that reviews analytical or algorithmic models is far more durable than creating a parallel "AI review board" that duplicates its work. Likewise, update the risk appetite statement for the enterprise to cover AI, rather than draft a separate one. The same applies to impact assessments, bodies for architecture and security review, and change management. See the *AI Project Lifecycle* chapter for how this plays out at a project's delivery gates.

### 3.5 Meaningful human review - a precise standard

"Human oversight" is among the most-cited but least-defined governance mechanisms: easy to assert, hard to verify. The ICO's AI and Data Protection Risk Toolkit gives a testable, three-part definition worth adopting wholesale. A human review is only *meaningful* if (1) the reviewer **actively checks** the recommendation rather than routinely applying it, (2) the reviewer has the **actual authority and competence to go against** it, not a nominal ability, and (3) the reviewer **weighs up and interprets** the output alongside other relevant factors, rather than simply receiving it.

A reviewer who routinely accepts AI decisions without these checks provides only tokenistic review. The process may still count as solely automated. In the UK, Articles 22A-22D apply from 5 February 2026, with safeguards for significant automated decisions and further restrictions for special category data; EU GDPR Article 22 has a different test. Sampling outputs for quality assurance does not provide meaningful human involvement in every unchecked decision. See *AI Regulation: EU & UK Focus*, Section 3.2.

Two implications follow. First, reviewers need training on how to challenge and interpret AI outputs, not just access to override them (see the role-specific tier in the *AI Literacy* chapter, Section 3.1). Second, the process needs periodic *integrity testing*, which checks whether a reviewer would catch and correct a deliberately poor recommendation, because a process never tested against a bad output is an assumption, not a control.

Whoever reviews, sends or acts on an AI output remains personally accountable for it; neither the tool nor the review process transfers that responsibility, and the same holds for anyone building or approving the system. Governance can give reviewers authority, time and training, but it cannot give them judgement (see the *Responsible AI* chapter, Section 5.1).

### 3.6 Measuring whether governance works

Governance is better judged by what it achieves than by what it produces. Useful measures include the time from idea to decision, the number of uses approved, changed or stopped, and incidents found before harm. Counting meetings or documents shows activity and says little about control. A protected channel for raising concerns, and the right of anyone responsible for a system to pause it if they believe it is causing harm, support these measures.

---

## 4. AI risk management in depth

### 4.1 Types of AI risk - a working taxonomy

Once the structures are in place, the next question is what risks they manage. AI risk is broader than the "will it break" question of traditional IT risk management, and a reasonably complete taxonomy includes:
- **Performance/accuracy risk**: the system does not reliably do what it claims to do.
- **Bias and fairness risk**: the system produces discriminatory or inequitable outcomes.
- **Safety risk**: physical or psychological harm from system failure or misuse.
- **Security risk**: adversarial attacks specific to AI (data poisoning, model exfiltration, prompt injection), on top of conventional cybersecurity risk. Data poisoning corrupts the data a model learns from, model exfiltration steals a model or its data, and prompt injection hides instructions in input to override the system's rules.
- **Privacy risk**: the system processes personal data unlawfully, excessively, or insecurely.
- **Explainability/transparency risk**: decisions cannot be explained to the people affected by them, or to regulators.
- **Third-party/concentration risk**: over-reliance on a small number of external AI or model providers, creating systemic exposure if one fails.
- **Reputational and societal risk**: harm to public trust, even where no law is technically broken.
- **Legal/regulatory risk**: non-compliance with binding law (the domain of the *AI Regulation: EU & UK Focus* chapter) or contractual AI-use obligations.

### 4.2 The risk management lifecycle

Risk management runs across the whole AI lifecycle, not just at a pre-launch gate:
- **Pre-deployment**: risk identification and assessment, bias/fairness testing, security review, DPIA where required.
- **At deployment**: conformity assessment or internal sign-off proportionate to risk level, registration in relevant inventories/databases.
- **Post-deployment**: ongoing monitoring for drift and emerging risks, incident logging, periodic re-assessment, and defined triggers for re-evaluation when a system is materially changed.

Three further practices check that the lifecycle is working, rather than assuming it is.

**Measure the management system itself.** Monitor whether governance is working and report to leadership. Useful measures include the share of inventoried systems with a current risk assessment, overdue reviews, incidents and near misses, training completion, audit findings closed, and progress against AI objectives (ISO/IEC 42001, clause 9.1). Objectives should be measurable, monitored and communicated (clause 6.2).

**A route for raising concerns.** Let anyone, inside or outside the organisation, raise a concern about an AI system, with a named recipient, a response time, and protection from retaliation (ISO/IEC 42001, control A.3.3). It only works if people know that it exists and see it acted on.

**Hold a management review.** Leadership should periodically review the AI management system, audit findings, incidents, and changes in context and regulation, and decide on actions. Record the corrective action for a failed control or audit nonconformity and check that it worked. ISO/IEC 42001 (clauses 9.3, 10.1 and 10.2) includes this, although the cycle works with or without certification.

### 4.3 The legal basis: EU AI Act Article 9

Under the EU AI Act, risk management is not purely best practice. Article 9 makes a "risk management system" binding for high-risk AI systems, to be established, implemented, documented and maintained across the system's lifecycle. Here the voluntary practices in this chapter meet binding law: an internal risk management framework can serve as the evidence base for Article 9, which applies only to systems that are high-risk under the Act and in scope for your role.

### 4.4 Risk appetite and risk registers

Established AI risk management uses two tools from enterprise risk. The first is a **risk appetite statement**, agreed at board or executive level, that says explicitly how much AI-related risk the organisation will accept in a given context. This means that risk decisions are not made ad hoc by whoever is closest to a given AI project. The second is an **AI risk register**, a regularly updated log of identified risks per system with their likelihood and severity, mitigation status and owner. The register is the operational counterpart to the AI inventory described in the *AI Compliance* chapter (Section 6.2).

### 4.5 Practical risk tools

The register and the taxonomy rely on four practical tools in wide use:

- **A likelihood and severity matrix.** For each identified risk, estimate how likely it is and how severe the harm would be, to individuals, groups, the organisation and society, and use the combination to rank risks and set the depth of control and review. Score severity from the point of view of the people harmed, not only the organisation.
- **A mitigation hierarchy.** Prefer controls higher in the order. Avoid the risk (do not build or deploy the use case, or choose a different approach); reduce it by design (data, model, scope and access choices); control it in operation (human review, limits, guardrails, monitoring); then prepare to respond (incident process, fallback, switch-off). Accepting residual risk is a recorded decision by a named owner, not a default, and the accountable owner should approve the risk treatment plan itself (ISO/IEC 42001, clause 6.1.3).
- **Stakeholder mapping.** Identify everyone who could be affected, who has influence, and who is absent from the room, including affected people who are not users. Use it to decide who to engage in impact assessments (see the *AI Ethics* chapter, Section 4.3).
- **Adversarial testing: red teaming and threat modelling.** Both probe how a system could misbehave or be attacked (threat modelling lists the ways it could be attacked or misused), and *Securing AI systems: the language and the checks*, the next chapter, explains them. They belong in periodic assessment after launch, not only before it.

### 4.6 Minimum controls by risk level

Matching the controls to the level of risk lets low-risk uses proceed quickly and keeps scrutiny for the uses that need it. The table gives example levels and minimum controls, which should be adapted locally. *Governance on a page* gives the matching decision thresholds.

| Risk level | Examples | Who decides | Minimum controls |
|---|---|---|---|
| Low | Internal tools with limited impact | System owner | Inventory entry and AI policy |
| Medium | Customer-facing systems or confidential data | AI working group | As above, plus a risk assessment, testing before release, human review, logging and a supplier check |
| High | Decisions affecting jobs, money, health or rights; autonomous agents; EU AI Act high-risk systems | Accountable executive | As above, plus an impact assessment, documented human review, monitoring and an incident plan with a switch-off |
| Unacceptable | Prohibited uses or unmanaged risk | Stop | Not permitted |

These levels are the organisation's own, set by its risk appetite, and they are not the same as a legal classification. A legal classification, such as high-risk under the EU AI Act, places a system in at least the high level and brings legal duties of its own. A system can still be high risk to the organisation without being high-risk in law.

### 4.7 Common challenges at a glance

| Challenge | Practical step |
|---|---|
| Ownership is unclear | Name one owner and one approver for each system, and publish the roles and the escalation path |
| An AI-only structure duplicates existing ones | Extend the existing risk, audit and review bodies, and update the existing risk appetite statement |
| Human oversight is nominal | Apply the three-part test of active checking, real authority and consideration of other evidence (Section 3.5), and test it each year |
| Concerns are not raised | Name a recipient, set a response time and protect people from retaliation |
| Assistants overshare information | Fix the underlying permissions, not the assistant (see *Securing AI systems*) |
| Agents act at scale without a person | Put the controls in place before release |

---

## 5. Key standards specific to AI governance and risk

Beyond ISO/IEC 42001 and the NIST AI Risk Management Framework (AI RMF), both covered in the *AI Compliance* chapter, two ISO standards address governance and risk:

- **ISO/IEC 38507:2022**: "Governance implications of the use of artificial intelligence by organizations." This governance standard (not a management-system standard like 42001) is aimed at the governing body itself, the board or equivalent, and addresses new opportunities, potential changes to risk appetite, and new governance policies as an organisation develops, purchases, or uses AI systems.
- **ISO/IEC 23894:2023**: "Guidance on risk management" for AI. This voluntary guidance (unlike ISO 42001, non-certifiable) gives lifecycle-based, practical advice on identifying, assessing, and mitigating AI-specific risk. It is designed for use alongside ISO 38507 for governance and ISO 42001 for the overall management system. The three are often bundled as an "AI risk and governance package."

**ISO 38507 covers what the board should think about; ISO 23894 covers how risk teams should run the process; ISO 42001 is the certifiable management system that ties both together with documentation and audit.**

---

## 6. Practical checklist

Adapt each item to the organisation's size, sector and structures.

1. **Establish accountable ownership** - a named executive and a cross-functional AI working group, not an informal or purely technical arrangement.
2. **Build (or extend) a risk taxonomy** covering performance, bias, safety, security, privacy, explainability, third-party, reputational, and legal risk - not just technical performance.
3. **Set up a risk register** linked to the AI inventory (see the *AI Compliance* chapter, Section 6.2), with named owners and mitigation status per risk.
4. **Set a risk appetite statement** at board/executive level, so risk trade-offs are not made ad hoc.
5. **Adopt the three-lines model** (or your organisation's existing equivalent) so first-line teams, second-line governance, and third-line audit each have a clear, distinct role.
5a. **Extend existing structures rather than building parallel AI-specific ones** - algorithmic review, risk appetite statements, impact assessments, and change management should extend what exists, not become new AI-only equivalents.
5b. **Apply the three-part meaningful-human-review test** (actively checks, has real authority to override, weighs up other factors) to every human-oversight control, and periodically test the review process against a deliberately poor recommendation to confirm it would be caught.
6. **Consider Article 9** if you provide a system that may be high-risk under the EU AI Act - if it applies, your internal risk management framework can be the evidence base for that requirement, not a separate exercise.
7. **Choose your standards mix** - ISO 38507 for board-level framing, ISO 23894 for the risk process itself, ISO 42001 if you want the certifiable management system (see the *AI Compliance* chapter, Sections 3 and 5).
8. **Review continuously** - risk management is a lifecycle activity; include monitoring and re-assessment triggers rather than treating sign-off as a one-time event.
9. **Measure governance by its outcomes** - the time from idea to decision, uses approved, changed or stopped, and incidents found before harm - and not by counting meetings or documents.

---

## 7. References

Batchelder, W. S. (2024). *Data governance handbook: A practical approach to building trust in data*. Packt Publishing. https://www.packtpub.com/en-us/product/data-governance-handbook-9781803242477

European Commission. (n.d.). *Article 9: Risk management system*. AI Act Service Desk. https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-9

Information Commissioner's Office. (n.d.). *AI and data protection risk toolkit*. https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/ai-and-data-protection-risk-toolkit/

International Organization for Standardization. (n.d.). *Artificial intelligence standards*. https://www.iso.org/sectors/it-technologies/ai

International Organization for Standardization. (2022). *ISO/IEC 38507:2022 Information technology - Governance of IT - Governance implications of the use of artificial intelligence by organizations*. https://www.iso.org/standard/56641.html

National Institute of Standards and Technology. (n.d.). *AI risk management framework*. https://www.nist.gov/itl/ai-risk-management-framework

Schuett, J. (2023). Three lines of defense against risks from AI. *AI & Society*. https://doi.org/10.1007/s00146-023-01811-0

World Economic Forum. (2020). *Empowering AI leadership: An oversight toolkit for boards of directors*. https://www3.weforum.org/docs/WEF_Empowering-AI-Leadership_Oversight-Toolkit.pdf

World Economic Forum. (2026, April). *Here's a playbook for boards on how to govern agentic AI*. https://www.weforum.org/stories/2026/04/board-playbook-governing-agentic-ai/
