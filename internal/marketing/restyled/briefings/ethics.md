---
title: "AI Ethics"
section: briefing
order: 5
node: ethics
summary: "The ethical pillar of Responsible AI: principles, a working taxonomy of ethical issues, and practical bias testing."
status: in-review
owner: Paul Clough
updated: 2026-11-18
---

# AI Ethics
### The ethical pillar of Responsible AI, in depth

---

**Where to start.** If you are new to AI ethics, start with the five prompts in Section 2, then read Sections 3.2 and 3.3 (the history in Section 3.1 is background). Small or new programmes can begin with a named reviewer and a one-page questionnaire based on the Section 2 prompts (Section 4.1), and established programmes should go to Sections 4 and 6.

## 1. Purpose and scope

The *Responsible AI* chapter set out ethics as one of three pillars; this chapter asks what that pillar contains. It explains how ethics differs from law and governance, traces the major declarations to their common core, names the issues that recur across them, and shows how organisations put ethics into practice, with health as a sector example. The *AI Compliance* chapter, which follows, takes up the lawful pillar.

---

## 2. What is AI ethics? Core concepts

**AI ethics** is the branch of applied ethics concerned with the moral questions raised by designing, building, and using AI systems. It concerns what an organisation *should* do, not merely what it is *legally required* to do or *has controls in place* to manage, and so asks a different question from the other pillars:

- Compliance asks: *is this lawful?*
- Governance asks: *who decides, and is it under control?*
- **Ethics asks: *is this right?***

An AI system can comply with every applicable law, be rigorously governed, and still raise serious ethical concerns, because the law has not yet addressed a harm or because reasonable people disagree about a value trade-off that no regulation resolves. Ethics is where the organisation must make that judgement directly.

In practice the question can be broken into five prompts to put to any system, each of which calls for a decision and not only a discussion. **Fairness:** who could be disadvantaged, and how would we test that? **Transparency:** can the behaviour be explained, and who is accountable for it? **Autonomy, dignity and privacy:** does it respect people's rights and choices, and can a person challenge the outcome? **Distribution:** who benefits, and who bears the risk? **Wider consequences:** does it replace work, intensify work or create new risks, including unintended uses?

---

## 3. Major frameworks and declarations - and their convergence

Unlike regulation and compliance, AI ethics has produced many overlapping declarations since the mid-2010s. The field can look fragmented, yet academic analysis, set out in Section 3.2, shows that they converge far more than their number suggests.

### 3.1 The major declarations, in rough chronological order

Six declarations recur through the rest of this chapter.

The **Asilomar AI Principles (2017)** are 23 principles agreed by more than 100 AI researchers and thinkers at a Future of Life Institute conference, organised into research issues, ethics and values, and longer-term issues. They were one of the most-cited early efforts.

**The Montreal Declaration for a Responsible Development of AI (2018)** was developed through an unusually broad public consultation of citizens, experts, policymakers, industry and civil society. It sets out ten principles across themes including well-being, autonomy, privacy, solidarity (shared benefit), democratic participation, equity (fair treatment), diversity, prudence (caution about risk), responsibility and, early for the field, environmental sustainability.

**AI4People / Floridi and Cowls' "Unified Framework of Five Principles" (2018-2019)** is an influential academic synthesis of the leading sets of AI ethics principles then in circulation, which between them had already produced 47 distinct principles across six major sets. Section 3.2 sets out the five principles into which it distilled them.

**IEEE Ethically Aligned Design (First Edition, 2019)** is a foundational vision document from the IEEE Global Initiative on Ethics of Autonomous and Intelligent Systems. It set out general principles for embedding human well-being, transparency and accountability into system design, which were later codified into the certifiable **IEEE 7000 series** of engineering standards (see Section 4.2).

**The EU HLEG's Ethics Guidelines for Trustworthy AI (2019)**, covered in depth in the *AI Compliance* chapter, are the framework with the most direct legal consequence, since they fed into the EU AI Act's Recital 27. They explicitly drew on the AI4People synthesis above.

**UNESCO's Recommendation on the Ethics of Artificial Intelligence (2021)** was the first global standard-setting instrument on AI ethics, adopted by all 193 UNESCO member states. It is built around **four core values** (human rights and dignity; environmental and ecosystem flourishing; ensuring diversity and inclusiveness; living in peaceful, just, and interconnected societies) and ten underlying principles.

### 3.2 Why these all converge on roughly the same handful of ideas

Floridi and Cowls' analysis is the clearest evidence that the convergence is real. Comparing the leading sets of principles, they argued that four bioethical principles capture most of what the AI-specific declarations independently reached. The four are **beneficence** (do good), **non-maleficence** (do no harm, a logically distinct requirement from beneficence rather than its inverse), **autonomy** (respect people's capacity to make their own informed decisions), and **justice** (fair distribution of benefits and burdens). They added **explicability** as the one new principle AI specifically requires, combining intelligibility (how does it work?) and accountability (who is responsible for how it works?). A later overview by Huang et al. (2023) collected 146 guidelines issued between 2015 and 2021 and found the same pattern, with convergence on transparency, fairness and justice, responsibility, non-maleficence and privacy. It also noted that no single guideline has been adopted across organisations and sectors, and that smaller businesses find it hardest to turn principles into practice.

The debt to **bioethics** (the ethics of medicine and biological research) is no accident. Bioethics is the field most practised at handling the new kinds of agents, patients and environments that technology creates, which is the central challenge of AI ethics. The synthesis shaped the EU HLEG's guidelines, which in turn shaped the EU AI Act.

### 3.3 A working taxonomy of AI-specific ethical issues

The issues below recur across these frameworks, and each works as a question to ask of any AI system.

**Bias and fairness** is not a single concept but a family of competing technical definitions, such as demographic parity, equalised odds and individual fairness, which can be mutually incompatible. Demographic parity asks for equal rates of favourable outcomes across groups, equalised odds for equal error rates across groups, and individual fairness for similar people to be treated similarly. An ethical review therefore has to make an explicit, justified choice about which fairness definition matters most for a given use case, rather than assuming that "unbiased" is a single achievable state. Two concrete practices come directly from regulatory guidance on data protection, the ICO's AI and Data Protection Risk Toolkit. The first is to assess and document deliberately *which* protected-characteristic data will be collected specifically for bias analysis, since testing for bias usually requires knowing the characteristic being tested for. The second is to maintain a documented, regularly updated index of data sources or features that should never be used to make decisions about individuals because of the risk of direct or indirect discrimination, reviewed periodically rather than set once and forgotten.

**Overfitting** is a technical failure mode, but it belongs in an ethics review too. A model trained on too narrow or unrepresentative a dataset learns patterns specific to that data rather than to the general population, and so produces systematically worse outcomes for anyone not well represented in training. This is a direct, measurable route to unfair outcomes for underrepresented groups, and it shows why "the model performs well on average" is not the same claim as "the model is fair."

**Transparency and explicability** ask whether the system's behaviour can be explained, and who answers for it (Section 3.2). **Autonomy and human dignity** concern whether AI systems support rather than undermine people's capacity for informed, self-directed decision-making.

**Privacy** overlaps heavily with the data protection law covered in the *AI Regulation: EU & UK Focus* chapter, but it is ethically broader, because some uses of data can be lawful and still feel like a violation of dignity to the people affected. **Justice and distributive fairness** ask who benefits from an AI system, who bears its costs and risks, and whether those two groups overlap.

**Sustainability and environmental impact** is material given the energy and resource intensity of large-scale AI training and inference. The Montreal Declaration was early in treating it as core rather than peripheral, and UNESCO's Recommendation elevated it to one of four core values.

**Labour and economic disruption** is addressed explicitly in the WHO's health-specific guidance (Section 5) and in UNESCO's Recommendation, and it is a recurring theme in the adoption data discussed in the *AI Maturity and Adoption* chapter. *Human-centred AI adoption* sets out the evidence on how AI changes the quality of work. Finally, **dual use and misuse potential** asks whether a system built for a beneficial purpose can be readily repurposed for harm, and what obligations that creates for developers.

### 3.4 Ethical issues at three levels

The same issues can be grouped by who or what they affect. Huang et al.'s overview of AI ethics (2023, open access) does this. The grouping is a useful second checklist because it shows the societal and environmental issues that are easy to overlook when the focus is on one system and its users.

| Level | Issues |
|---|---|
| **Individual** | Safety; privacy and data protection; freedom and autonomy; human dignity |
| **Societal** | Fairness and justice; responsibility and accountability; transparency; surveillance and datafication (everything turned into data); controllability of AI; democracy and civil rights; job replacement; human relationships |
| **Environmental** | Natural resources; energy; environmental pollution; sustainability |

The same paper maps where in an AI system's lifecycle each issue is most likely to arise, which helps to put the checks at the right stage:

| Lifecycle stage | Issues most likely to arise |
|---|---|
| Business analysis | Transparency, fairness, responsibility and accountability, democracy and civil rights, sustainability |
| Data engineering | Privacy, transparency, fairness, democracy and civil rights |
| Model building | Transparency, safety, fairness |
| Deployment | Privacy, safety |
| Operation and monitoring | Privacy, fairness, democracy and civil rights |

Use these tables alongside the taxonomy above. Ask the questions at each level for any system, and record which level an issue falls on, since the people who bear a societal or environmental cost are often not the system's users.

### 3.5 Learning from real incidents

Real incidents show how the issues above turn into harm, and reading a few from your own sector is a low-cost way to prepare a review. Several public collections exist, and they differ in how they are built:

| Collection | What it is |
|---|---|
| [AI Incident Database](https://incidentdatabase.ai/) | Run by the Responsible AI Collaborative. Anyone can submit a report of a harm or near harm, and the database can be browsed and downloaded. |
| [MIT AI Incident Tracker](https://airisk.mit.edu/ai-incident-tracker) | From the MIT AI Risk Initiative. Classifies real-world harms by risk domain, harm type and severity, under a CC BY 4.0 licence. |
| [MIT AI Risk Repository](https://airisk.mit.edu/) | A companion database of more than 1,700 risks drawn from 65 frameworks, useful for checking a risk register for gaps. |
| [OECD AI Incidents and Hazards Monitor](https://oecd.ai/en/incidents) | An automated monitor of news reports, still in beta, with AI-generated labels. Use it to spot trends and check the original reports. |
| [AIAAIC Repository](https://www.aiaaic.org/aiaaic-repository) | A searchable collection of AI, algorithmic and automation incidents. |

For recent harms, including those from generative and agentic AI, start with the [MIT AI Incident Tracker](https://airisk.mit.edu/ai-incident-tracker) and the [AI Risk Repository](https://airisk.mit.edu/), because academic overviews such as Huang et al. were written before these systems were widespread. These collections draw mostly on media reports and voluntary submissions, so they show the incidents that were noticed and reported, not how often incidents happen. Use them for examples and for prompting questions, not for rates. They also feed the organisation's own incident log, which is covered in the templates.

---

## 4. Putting ethics into practice

Ethics is often the hardest pillar to put into practice. Law produces binding text and governance produces controls, but ethics produces judgement calls that need a structured process if they are to be applied consistently. Individuals building or using AI make ethical choices daily (see the *Responsible AI* chapter, Section 5.1), but the organisation also needs mechanisms of its own.

### 4.1 Ethics review boards and impact assessments

Small or new programmes can start with a named reviewer and a one-page questionnaire based on the Section 2 prompts.

Three mechanisms give ethical judgement that structure. The first is an **AI ethics review board**, a standing or per-project body that reviews higher-stakes AI use cases against the organisation's stated ethical principles, separately from legal and compliance sign-off. Effective boards draw on multidisciplinary expertise, not only engineers, and have real authority to block or require changes to a project rather than merely advise.

The second is the **algorithmic or AI impact assessment**, a structured document assessing a system's likely effects on individuals and groups. It is broader in scope than the data protection impact assessments (DPIAs) covered in the *AI Regulation: EU & UK Focus* chapter. It can consider harms with no direct legal trigger, such as a system that is lawful and privacy-compliant but still disproportionately disadvantages a group in ways the law does not recognise.

The third is the pair of **model cards and datasheets for datasets**: standardised, published documentation of a model's or dataset's intended use, limitations and known biases. They were proposed for models by Mitchell et al. (2019) and for datasets by Gebru et al. (2021), and have been widely adopted as transparency tools.

### 4.2 Engineering-level methodologies: value-based design

These mechanisms work at the organisational level, but ethics has also produced methodologies that work at the *engineering* level.

**IEEE 7000-2021 ("Model Process for Addressing Ethical Concerns During System Design")** is a process standard rather than a set of principles. It defines how to identify stakeholder values, translate them into concrete technical requirements for the system, and iteratively validate that the system's behaviour matches the ethical principles it was designed to embody. It has also been published jointly as ISO/IEC/IEEE 24748-7000:2022. Its companion, **IEEE 7001-2021**, defines measurable, testable levels of transparency, so that a system's transparency can be objectively assessed and scored rather than merely asserted. Both IEEE standards are optional and mainly for specialist teams.

**Value Sensitive Design** and similar participatory methodologies systematically elicit values and requirements from a diverse group of stakeholders, not just the technical team, at the design stage, rather than treating ethics as a checklist applied after the system is built.

This work complements ISO/IEC 42001 and the NIST AI Risk Management Framework (AI RMF), which address organisational management and risk (see the *AI Compliance* chapter), whereas the IEEE 7000 series translates ethical values into a system's technical requirements.

### 4.3 Stakeholder engagement as a distinct ethical practice

Nearly every framework in Section 3, from the Montreal Declaration's public consultation to Value Sensitive Design's participatory methods, says that technical or legal teams cannot determine ethical AI development in isolation. Affected communities and end users need a route to influence a system's design, not merely hear of it afterwards.

### 4.4 Common challenges at a glance

The table summarises the difficulties that recur when ethics is put into practice, with a practical step for each.

| Challenge | Practical step |
|---|---|
| Ethics is folded into legal sign-off | Give it its own review, with the authority to require changes |
| "Fair" has competing definitions that cannot all be met | Choose one for each use case and document it |
| Bias testing needs sensitive data, which data minimisation discourages | Decide deliberately which data to collect, and record why |
| Ethics is applied only after the build | Bring it in at the design stage, when changes are cheapest |
| Wider harms are missed | Check consequences for individuals, for society and for the environment, and learn from public collections of real incidents (Section 3.5) |

---

## 5. A sector illustration: AI ethics in health

Health shows how the principles in Section 3 adapt to a high-stakes setting, and it connects to the discussion of medical devices in the *AI Regulation: EU & UK Focus* chapter, Section 7.2.

The **World Health Organization's "Ethics and governance of artificial intelligence for health"** (June 2021), the result of two years of consultation among 20 international experts, set out **six consensus principles** as the basis for AI regulation and governance in health:

1. **Protecting human autonomy**: people stay in control of care decisions, with valid consent.
2. **Promoting human well-being, safety, and the public interest**: regulatory-grade safety, accuracy and efficacy, with ongoing quality control.
3. **Ensuring transparency, explainability, and intelligibility**: enough published information for public debate before deployment.
4. **Fostering responsibility and accountability**: routes to redress for people harmed by algorithmic decisions.
5. **Ensuring inclusiveness and equity**: equitable access, with attention to systems trained on high-income-country data performing poorly elsewhere.
6. **Promoting AI that is responsive and sustainable**: reassessment in use, lower environmental impact, and attention to the health workforce.

These principles map closely onto the taxonomy in Section 3.3. Autonomy, transparency, accountability, justice and equity, and sustainability all reappear, adapted to health's stakes of patient safety, clinical accountability and health equity across income levels. This suggests that in any sector the core principles stay largely the same, while the key stakeholders and the most acute harms change.

---

## 6. Practical checklist

The checklist below is a set of prompts for judgement. Working through it improves the chances of ethical AI adoption but does not guarantee it.

1. **Separate ethics from compliance and governance formally** - give ethics its own review process asking "is this right," not merely folding it into a legal sign-off (Section 4.1).
2. **Adopt an explicit five-or-more-principle framework** - the Floridi/Cowls synthesis is a well-evidenced, broadly convergent starting point if you don't already have one. Its principles are beneficence (do good), non-maleficence (avoid harm), autonomy (respect choice), justice (fair sharing of benefits and burdens) and explicability (explainable and accountable).
3. **Pick a fairness definition deliberately** - for any system involving classification or decision-making about people, explicitly choose and document which technical fairness definition applies, rather than assuming "unbiased" is self-evident. Document which protected-characteristic data you collect for bias testing, and keep a reviewed list of features excluded from decisions (Section 3.3).
4. **Include value elicitation in design, not just review** - use IEEE 7000 or Value Sensitive Design-style methodologies to identify stakeholder values during system design, rather than relying entirely on a post-hoc ethics board.
5. **Publish transparency documents** - model cards, datasheets for datasets, or your own equivalent, using IEEE 7001's testable transparency levels as a reference point if you want measurable rather than asserted transparency.
6. **Include the people a system actually affects**, not just internal technical and legal teams, in reviewing higher-stakes use cases.
7. **Treat sustainability and labour impact as core issues** - following the Montreal Declaration's and UNESCO's lead, rather than as afterthoughts to bias and privacy.
8. **Adapt an existing framework for specific sectors** - use the WHO's health framework (or an equivalent sector-specific adaptation) as a template for how to translate general principles into domain-specific ones.

---

To go further, A8 offers two interactive courses: [Data Ethics](https://pdclough-a8.github.io/data-ethics/), on the ethics of working with data, and [AI Ethics and Responsible AI](https://pdclough-a8.github.io/ai-ethics/), on the principles in this chapter.

## 7. References

AI4People. (2018). *An ethical framework for a good AI society*. https://ai4people.org/PDF/AI4People_Ethical_Framework_For_A_Good_AI_Society.pdf

AIAAIC. (n.d.). *AIAAIC repository*. https://www.aiaaic.org/aiaaic-repository


European Commission. (2019). *Ethics guidelines for trustworthy AI*. https://digital-strategy.ec.europa.eu/en/library/ethics-guidelines-trustworthy-ai

Floridi, L., & Cowls, J. (2019). A unified framework of five principles for AI in society. *Harvard Data Science Review, 1*(1). https://hdsr.mitpress.mit.edu/pub/l0jsh9d1/release/7

Future of Life Institute. (2017). *Asilomar AI principles*. https://futureoflife.org/open-letter/ai-principles/

Gebru, T., Morgenstern, J., Vecchione, B., Vaughan, J. W., Wallach, H., Daumé III, H., & Crawford, K. (2021). Datasheets for datasets. *Communications of the ACM, 64*(12), 86-92. https://doi.org/10.1145/3458723

Huang, C., Zhang, Z., Mao, B., & Yao, X. (2023). An overview of artificial intelligence ethics. *IEEE Transactions on Artificial Intelligence, 4*(4), 799-819. https://doi.org/10.1109/TAI.2022.3194503

IEEE Standards Association. (2021, September 15). *IEEE launches new standard to address ethical concerns during systems design*. https://standards.ieee.org/news/ieee-7000/

Information Commissioner's Office. (n.d.). *AI and data protection risk toolkit*. https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/ai-and-data-protection-risk-toolkit/

MIT AI Risk Initiative. (n.d.). *AI incident tracker* and *AI risk repository*. https://airisk.mit.edu/

Mitchell, M., Wu, S., Zaldivar, A., Barnes, P., Vasserman, L., Hutchinson, B., Spitzer, E., Raji, I. D., & Gebru, T. (2019). Model cards for model reporting. In *Proceedings of the Conference on Fairness, Accountability, and Transparency* (pp. 220-229). ACM. https://doi.org/10.1145/3287560.3287596

Montréal Declaration for Responsible AI. (n.d.). *The declaration*. https://montrealdeclaration-responsibleai.com/the-declaration/

OECD. (n.d.). *AI incidents and hazards monitor*. https://oecd.ai/en/incidents

Responsible AI Collaborative. (n.d.). *AI incident database*. https://incidentdatabase.ai/

World Health Organization. (2021, June 28). *WHO issues first global report on AI in health and six guiding principles for its design and use*. https://www.who.int/news/item/28-06-2021-who-issues-first-global-report-on-ai-in-health-and-six-guiding-principles-for-its-design-and-use
