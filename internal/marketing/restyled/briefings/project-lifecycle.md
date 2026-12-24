---
title: "AI Project Lifecycle"
section: briefing
order: 10
node: project
summary: "The delivery mechanism: a five-stage lifecycle, the activities and evidence at each stage, sign-off gates and the AI Project Readiness Assessment."
status: in-review
owner: Paul Clough
updated: 2026-11-18
---

# AI Project Lifecycle
### Practical activities and documents for delivering a safe, trustworthy AI solution through your existing delivery lifecycle

---

## 1. Purpose and scope

This chapter answers a practical question: how is one AI system delivered so that it meets the expectations of Responsible AI, which the ethics, compliance and governance chapters describe? It covers the **AI Project** box in the AI Adoption Framework, labelled "deliver the system with AI checks built in", which is where enterprise-level capability is applied to a specific system. The box is deliberately generic, because the right lifecycle is whatever your organisation already runs, whether that is agile sprints, stage-gate, waterfall or a formal government service standard. A project can also take different forms, from an exploratory pilot run by a data scientist to a production service built by engineering teams, and the checks that apply differ accordingly (Section 2.5).

The chapter first explains why AI checks belong inside that existing lifecycle. It then sets out a five-stage reference model with the activities and documents at each stage and how to manage the work across them. After that it turns to the sign-off gates, the AI Project Readiness Assessment that scores a single project, and the roles involved. The guides that follow take up particular parts of delivery in more depth: evaluation, trustworthiness, deploying AI you did not build, and choosing a model.

**Where to start.** First AI project? Read Sections 2.5, 3.8 and 3.11, then come back. Running live systems? Go to Sections 2.4, 3.4 and 4.

---

## 2. What is the AI project lifecycle? Core concepts

AI delivery combines ordinary software engineering with empirical testing of model behaviour. Conventional software projects also involve uncertainty and iteration; with AI, the team additionally has to establish what a model can reliably do on representative data. It runs experiments and evals (repeatable tests of system behaviour) against a baseline, changing one factor at a time where possible. Finding that an approach is not viable is a useful result. Relevant evals are repeated when the model, prompt, data or users change.

### 2.1 Extending the existing lifecycle - the central principle

The most important design decision in this chapter is **not to build a bespoke "AI lifecycle" alongside your organisation's existing delivery lifecycle.** Whatever process already takes work from idea to live, supported service, whether a government service standard, an agile delivery framework or a stage-gate model, should stay as it is. *Attach AI-specific checks to the checkpoints that already exist* instead of inventing a parallel set of gates. This applies to governance: the gates, approvals and assessments. The work done inside each stage is a different matter, and Section 2.4 explains why several working lifecycles run inside one delivery lifecycle.

This mirrors what happens where AI governance works in practice rather than only on paper: existing review bodies, impact assessments and change processes take on AI, and the *AI Governance* chapter, Section 3.4, sets out the same principle for governance structures. The Thoughtworks framing is worth keeping in mind: *for governance to be effective, it must be embedded into working practices - and should not unduly slow down AI projects.* A parallel AI-specific process almost always fails on the second half of that test, because it duplicates existing work and so slows projects down.

### 2.2 A generic reference lifecycle

For the checks to sit inside any existing lifecycle, the guidance needs a model general enough to map onto all of them. Organisations name their stages differently, but most follow a similar shape. **GOV.UK's Service Standard**, the UK government's definitive model for public digital services, uses Discovery, Alpha, Beta and Live, with iteration and eventual retirement built in. So that the guidance applies whether you follow that standard, a commercial agile framework or something else, this chapter uses a more generic five-stage model:

1. **Initiate & Plan**: define scope, ownership and initial risk position before build work starts.
2. **Design, Develop & Train**: the technical build, covering data preparation, model development and independent testing.
3. **Deploy**: the transition from a tested build to a live, supported service.
4. **Operate & Monitor**: the period the system is in use, usually the longest.
5. **Decommission**: retirement, when the system reaches end of life.

The labels matter less than the mapping. Whatever your stages are called, identify where each activity below already has a natural home in the existing process rather than adopting these five labels wholesale.

### 2.3 Where this sits relative to the standards already covered elsewhere in this guide

The standards covered in the *AI Compliance* chapter take the same continuous view of the lifecycle. **ISO/IEC 42001** structures its AI management system around a Plan-Do-Check-Act cycle applied continuously across the AI lifecycle, not as a one-off certification event. The **NIST AI RMF**'s four functions (Govern, Map, Measure, Manage) likewise apply at every lifecycle stage, not just at launch. Its "Map" function covers understanding context and risk *before* build work starts, which corresponds closely to Initiate & Plan.

---

### 2.4 Several working lifecycles inside one delivery lifecycle

Section 2.1 applies to governance: the gates, approvals and assessments should be the organisation's own, extended for AI. It does not follow that all the work inside a stage runs to one process. An AI system usually combines several kinds of work, each with its own working lifecycle, owner and rhythm, and the single sequence of stages and gates ties them together. Table 1 lists the ones that most often meet in one system.

*Table 1. Working lifecycles that meet in one AI system*

| Working lifecycle | Usual owner | Rhythm | What it hands on |
|---|---|---|---|
| **Data science and machine learning**: business and data understanding, data preparation, modelling, evaluation, in a loop | Data science | Cycles of experiments; ends when the evidence meets the acceptance criteria | A model version, its model card and its evaluation results, recorded in a model registry (a shared record of model versions and their status) |
| **Data engineering**: sourcing, pipelines, quality checks, lineage | Data engineering | Continuous, alongside modelling | Governed datasets and the pipelines that refresh them |
| **Software development**: the organisation's standard process for building quality software | Software team | Sprints and releases, under the usual quality practices | A tested application that calls the model through an agreed interface |
| **Model operations (MLOps)**: releasing model versions, monitoring, retraining | ML engineers, or the data science or platform team | Each model release and each retraining | A model in production, with monitoring and a recorded status |
| **Infrastructure and service operations** | IT operations or platform team | Continuous | Environments, infrastructure monitoring, incident and change handling |
| **Assurance and approval**: risk, security, architecture, data protection, change | Each specialist function | At the gates, and whenever a material change is made | Sign-offs and the evidence behind them |

Four points follow from the table. First, the software team needs no new process: a team that already builds quality software to a standard process should keep doing so, and the AI-specific work is the model loop and the operation of models. Second, the data science loop is iterative by nature. Methods such as CRISP-DM (a widely used outline of the stages of a data mining project) describe the modelling cycle. The Team Data Science Process (Microsoft, n.d.) adds team roles, a project structure and stages for deployment and customer acceptance, so it is closer to what a delivery team needs. Whichever is used, it runs inside the Design, Develop and Train stage, and its output is evidence for the gate. Third, the loops run at different speeds, so a model can change without the application changing, and the application can change without the model changing; this is why the hand-offs in Section 3.7 matter.

Fourth, the loop needs its own exits. Because an AI approach may simply not work, it helps to build in a small number of viability decisions, each with an independent review and a clear option to stop. The questions are: is there a viable AI approach (after exploratory analysis), is there a viable solution (after prototyping and optimisation), and is there a viable service (after the service has been built, tested and risk-reviewed)? A model card that is started at the first decision, extended at the second and completed at the third gives each review something concrete to read. The data follows the same progression: exploratory data first, then development data for building, held-out test data for evaluation, and validation data for monitoring once live. These viability decisions sit on the existing gates and add no new ones; they make the exit explicit and inexpensive to use.

The mix differs by system, and three shapes are common:

- **A model served to an application.** Data science builds and registers a model; the software team builds the application that calls it, under its normal process. Two release cadences have to be kept compatible, which needs an agreed interface and versioning.
- **A pilot built by a technical team and then turned into a product.** A pilot is evidence that something can work and not a product: it commonly lacks the security work, testing, monitoring and support that a live service needs. Treat the move to production as a decision with its own gate. Plan who will rebuild or harden what, since this usually involves teams that took no part in the pilot (see *Scaling AI: operating model, portfolio and cost*, on what pilots leave behind).
- **A system that is bought, embedded or assembled from a hosted model.** There may be no training at all. What is released is prompts, retrieval data and configuration, and the supplier's own release cycle sits outside the organisation's control. The organisation's part is configuration, evaluation, integration and operation.

Figure {{FIG:delivery-lifecycle-full}} (page {{FIGPAGE:delivery-lifecycle-full}}) in *Scaling AI: operating model, portfolio and cost* relates these working lifecycles, the groups that own them, the gates and the hand-offs to the five stages.

### 2.5 Types of AI project and aligning the lifecycles

An AI project is not always a production service. It may be an exploratory pilot run by a data scientist, a pilot that real users try, a service built and run by engineering and service teams, or a product bought from a supplier. The risk tier decides how much evidence a system needs. The type of project and its stage of production decide which of the working lifecycles in Table 1 are active and which checks are due. A data science pilot may use only the first lifecycle, while a production service brings in all six. The stages and gates in this chapter apply in full only when a system is being built to run as a live service.

This matters for responsible AI. A pilot is a lighter piece of work, but it is not exempt from responsible AI. Data is still used, the results still shape the decision to proceed, and a pilot that is left running tends to become a service by default. The first table shows which working lifecycles are normally active at each stage of production. The second sets out the minimum responsible AI work for an exploratory pilot and what is added at each later stage.

**Which working lifecycles are active, by stage of production**

| Working lifecycle | Exploratory pilot | Pilot with users | Production service |
|---|---|---|---|
| Data science and machine learning | Leads: experiments and evaluation on real tasks | Continues: the model is refined from user results | Continues: model updates and retraining |
| Data engineering | Light: approved extracts or sample data | Repeatable pipelines for the pilot data | Governed pipelines with quality checks and lineage |
| Software development | Not yet, or a prototype that will be discarded | Light: a simple interface or integration, not built to production standard | Leads the application build, under the standard process |
| Model operations (MLOps) | Not yet: experiments are tracked | Basic: versions are recorded and performance is watched | Full: registry, release, monitoring and rollback |
| Infrastructure and service operations | Not yet: a sandbox is used | Limited: a supported test environment | Full: environments, monitoring, and incident and change handling |
| Assurance and approval | The minimum checks below, with a light review | Review in proportion to the risk: data protection, security and a named risk owner | The full gates for the risk tier (Section 4) |

**Responsible AI work, by stage of production**

The exploratory pilot column is the minimum. The next two columns add to it and do not replace it. The items come from the activities in Section 3 and from the fast path in Section 3.8, scaled to the stage. They are a starting point to be scaled to the risk tier, and they are not legal advice.

| Area | Exploratory pilot (minimum) | Added for a pilot with users | Added for a production service |
|---|---|---|---|
| Ownership and limits | A named owner, a time box and stop criteria agreed at the start | A named business owner for the users, and a plan for how the users will hear about the pilot | An accountable owner, a service owner and a support team (Sections 3.1 and 3.7) |
| Record and risk | An entry in the AI inventory and a short note of the main risks | An initial impact assessment and a risk log with named owners | Updated impact assessments, a risk classification and the evidence pack |
| Data | Approved data only, with the data owner's approval. Personal or sensitive data only with a lawful basis and any additional conditions; a DPIA where processing is likely to be high risk | Updated DPIA screening and assessment where required, plus a retention rule for pilot data | Data governance, retention and deletion, and a review of data and purpose (Section 3.4) |
| People affected | No use that affects customers or decisions about people, and a person checks every output | Users told that the output is AI-generated, what its limits are and how to report a problem, with human review of outputs that matter | Human oversight designed in, fairness testing where people are affected, and a log of overrides (Sections 3.2 and 3.4) |
| Tools and security | A sandbox or approved tools, no production credentials, and a check of the supplier's terms on how data is used when a hosted model is called | Access permissions set, and a security review in proportion to the risk | Security and architecture review, security testing and accreditation (formal approval that the system's security is acceptable to run) (Sections 3.2 and 3.3) |
| Evaluation | Testing on real tasks against a baseline, with the results recorded | Evaluation on real tasks plus user feedback, with benefit measured against the baseline | Independent testing, fixed test sets re-run on every change, and live monitoring (Sections 3.2 and 3.4) |
| Hand-over | A list of what the pilot lacks, such as security, testing, monitoring and support | The list updated, with an owner for each item | The pilot-to-product hand-off completed and the go or no-go decision made (Section 3.3 and Table 3) |

**Aligning the lifecycles as they join.** Each lifecycle keeps its own method and rhythm, and the organisation aligns them at the gates and hand-offs. Five things need to match.

- **Names and gates.** One set of stage and gate names that every team recognises, mapped to the organisation's existing lifecycle (Section 2.2).
- **The interface and the versions.** An agreed interface between the model and the application, and a way of recording which model version runs with which application release.
- **Environments and data.** Which environments and data a pilot may use, and the path by which work is promoted from a sandbox to production, with the approval at each step.
- **The definition of done.** Apply the evaluation and evidence requirements in Section 3.6.
- **Evidence.** The output of each lifecycle goes into the same evidence pack for the gate (Section 4.1), so that no team keeps a separate record.

As use scales, record hand-offs through shared tooling and review the release schedules together. *Scaling AI: operating model, portfolio and cost* explains how the operating model develops; Table 3 below specifies the hand-offs, including the move from pilot to product.

## 3. Practical activities and documents by stage

What does building AI checks into a lifecycle look like in practice? The activities below, set out stage by stage, are drawn from common practice across UK government and industry AI delivery, generalised beyond any one organisation's committee names or job titles. Not every activity applies to every project, so scale the depth to the system's risk tier; the *AI Compliance* chapter and *AI Governance* cover risk classification. The depth also depends on the type of project and its stage of production (Section 2.5).

### 3.1 Initiate & Plan

The first stage settles who owns the system, what it is for and what could go wrong.

- **Define project ownership**: name an accountable owner (however your organisation titles this role: Senior Responsible Owner, Product Owner, Business Owner), a technical lead and, as the *AI Adoption and Change Management* chapter recommends, a change lead distinct from the technical lead.
- **Screen for impacts and required assessments.** Where personal data is processed, complete a DPIA if processing is likely to result in high risk to people's rights and freedoms. Consider wider effects on individuals and groups, and extend existing security, equality or fraud assessments with AI-specific questions rather than replacing them.
- **Customer and user expectations**: for systems you provide to others, record what your customers and users expect and need, and what they must do for the system to be used responsibly (ISO/IEC 42001, control A.10.4).
- **Define the AI use case** and add it to your AI inventory (see the *AI Compliance* chapter). This is also where the system is classified against your risk taxonomy (*AI Governance*) and, where relevant, the EU AI Act's risk tiers (*AI Regulation: EU & UK Focus*).
- **Initial risk identification**: capture both delivery-focused risks (data access, skill gaps, unclear requirements) and AI-specific risks (bias, explainability, security) in a risk log with named owners.
- **Business case and scope**, including a clear statement of what is out of scope and an initial approach to stakeholder communications.
- **Data access approval** from whoever owns the data, following your existing data governance process, with confirmation that the data this use case needs exists and is accessible.
- **Check enterprise readiness against this use case**: confirm that data and infrastructure readiness, team skills and resourcing, and the technology in place suffice for this project, rather than assuming enterprise-level readiness covers it. Feed any gaps back to the enterprise Readiness function (see the *AI Readiness* chapter) rather than only resolving them locally.
- **Vendor and procurement due diligence**: where a third-party AI tool or vendor is involved, cover data handling, security and sub-processing before commitment, and add the vendor to the AI inventory with a review date (see *Deploying and using AI you did not build*).

### 3.2 Design, Develop & Train

During the build, the aim is to produce a working system and also the evidence that it does what it should, with testing done by people other than those who built it. Within this stage the data science work runs as an iterative loop and not as a single step (Section 2.4); the gate asks for the evidence that the loop produced.

- **Data preparation**: source and clean the data and document its lineage. Budget more time here than feels intuitive, since data work reliably takes longer than expected.
- **System requirements and specification**: document what the system must do and the limits it must respect, including responsible AI requirements such as fairness, transparency, security and human oversight, so that design and testing have something to be checked against (ISO/IEC 42001, control A.6.2.2).
- **Model development, training and evaluation**, including a documented rationale for the choice of model or approach (see *Choosing an approach and a model* and *Evaluating AI systems: from tests to evals*).
- **Independent testing and validation**, carried out by a team or function separate from whoever built the model. Plan the full range of tests. These are unit and integration testing, model validation against a benchmark or held-out dataset, performance testing, security testing, bias and fairness testing, interpretability checks and user acceptance testing, together with adversarial testing such as red teaming and threat modelling (see *Securing AI systems: the language and the checks*).
- **Algorithmic or model assurance review** by an independent body, distinct from the delivery team, with the authority to challenge modelling choices. Many organisations, particularly in regulated or public-sector contexts, already have a body performing this function for analytical or statistical models generally. Where yours does, extend its remit to cover AI and machine learning models rather than creating an AI-specific equivalent, as the principle of extending the existing lifecycle in Section 2.1 requires.
- **Model documentation**: model cards or an equivalent document recording intended use, training data, known limitations and evaluation results (the *AI Ethics* chapter explains why such transparency documents matter).
- **Data documentation**: a data card, or an equivalent entry in the data catalogue, for each dataset used to train, ground or evaluate the system. It records the source, the owner, the lawful basis or licence, the sensitivity, known gaps and biases, and the permitted uses. It is the data counterpart of the model card and starts from the data section of the one-page profile used at gate G1.
- **Fairness testing** across relevant sub-populations and protected characteristics, with findings and mitigations documented and tracked to closure before go-live (see the *AI Ethics* chapter).
- **Security and architecture review**: update risk and security assessments as design decisions solidify, and hold a formal architecture or design review appropriate to your existing technology governance.
- **Update impact assessments** as data, scope or design choices evolve. Impact assessments should mature through the lifecycle, not remain a single point-in-time document.

### 3.3 Deploy

Going live is a decision about the organisation as much as the system, so this stage checks both before go-live.

- **Pre-live assurance checks**: a final independent review before go-live, distinct from the development-stage review in 3.2.
- **Performance and load testing**, and security testing (including penetration testing where appropriate to the system's risk level).
- **A go/no-go decision against pre-agreed criteria**, defined during Initiate & Plan and evaluated on evidence rather than intuition (see the *AI Adoption and Change Management* chapter, Section 5.2, on tracking impact).
- **Readiness and change-management assessment**, confirming that the organisation, not just the system, is ready: training delivered, support processes briefed and escalation routes tested.
- **Final risk controls in place** and impact assessments updated to reflect the live configuration, with a conformity or self-assessment completed where required (see the *AI Compliance* chapter and *AI Regulation: EU & UK Focus*).
- **Guidance for affected users**: clear communication about what is changing, issued at go-live and distinct from internal training for the support team.
- **Documentation others rely on**: technical documentation, instructions for use for deployers and users and, where required, public disclosures and a post-market monitoring plan (a plan for watching performance and incidents after release).

### 3.4 Operate & Monitor

The system spends most of its life in this stage, and its behaviour can drift as data and conditions change, so these checks must keep running after launch rather than end with the project.

- **Service and model monitoring** of technical performance (latency, error rates), model-specific metrics (drift, bias, accuracy over time) and business and user metrics, with defined alert thresholds.
- **Ongoing algorithmic assurance**: periodic re-review by the same independent function as in 3.2, not a one-off exercise. Its frequency depends on the system's risk tier and how quickly its operating environment changes.
- **Incident reporting and user feedback mechanisms**, feeding into both technical fixes and the risk log.
- **Benefits and value tracking** against the original business case, measuring sustained usage rather than usage in the launch week (see the *AI Adoption and Change Management* chapter).
- **Maintain security accreditation** and re-run security assessments on your normal cadence for live services.
- **Log of human overrides**: a maintained record of human overrides of AI-assisted decisions, with periodic integrity testing to confirm that review remains meaningful rather than a formality (see the *AI Governance* chapter, Section 3.5).
- **Data and purpose review**: delete or anonymise stale data on a defined cadence, and reassess the system's original purpose if its operating context changes (see the ICO's AI and Data Protection Risk Toolkit).
- **Secondary and unintended uses**: forecast what else the system could be used for, by whom, and who could be harmed downstream, and reduce the risk with access control, a use policy, technical limits and monitoring.
- **External communication plan**, setting out who tells customers, regulators, the public and affected people what, and when, including disclosure of AI use, material changes and incidents.
- **A control to deactivate or restrict the system**: a defined trigger and mechanism to switch it off, or limit it by region, function or user group, for regulatory or performance reasons, with the fallback process that takes over.

### 3.5 Decommission

Every system eventually reaches the end of its life, and retiring it is part of the lifecycle too, both for the people who rely on it and for the records the organisation keeps.

- **A documented decommissioning plan**, setting out what triggers retirement, how affected users and stakeholders are told, and what replaces the system, if anything.
- **Data archiving or deletion**, in line with your data retention policy and any legal retention requirements.
- **Documentation and inventory updates** that close out the system's entry in the AI inventory rather than leaving a stale record.
- **Lessons learned**, captured and fed back into the documents kept at enterprise level (Governance, Readiness) so the next project benefits from this one.

### 3.6 Managing the work across the stages

The stages above say what has to happen. This section turns to how an AI project is run from week to week. Most ordinary project and delivery management applies unchanged, whether the organisation works with an agile method, a stage-gate method or a mix of the two. Three things need particular attention, because they are where AI projects most often differ from other technology work.

**Plan for uncertainty.** An AI project is partly an experiment. Until the data has been examined and the first evaluations run, nobody knows whether the system will reach the quality the use case needs, and the answer can be no. Plans should reflect that. Start with a short, time-boxed discovery whose job is to answer the riskiest questions first: is the data available and fit for use, does a simple approach get close to the acceptance criteria, and do users want what is proposed? Give estimates as ranges rather than single dates until those questions are answered, and narrow them as evidence arrives. Agree stop criteria at the start, such as an evaluation score to be reached by a set date, so that stopping a project that will not work is a planned decision rather than a failure. A project that stops after discovery, having learned something cheaply, has done its job.

**Make the AI work visible in the plan.** Give data preparation, expert evaluation, impact assessments, security testing and gate documentation named owners in the team's existing delivery tools. Extend the **definition of done**: a change to the model, prompts or data is complete only when the relevant evaluations pass and the evidence is recorded. Link each gate's evidence to the work that produced it, and cross-reference AI risks in the project's existing risk log.

**Plan the move from project to service.** Many AI systems lose momentum when the project team hands over to the people who will run them, because nobody planned who would own and support the system once the project closed. Treat the handover as a deliverable, agreed well before go-live. Name the service owner and support team, write the runbook for common problems, and set out how incidents, changes and requests for the AI system will be handled through the organisation's existing service management processes, such as those based on ITIL (a widely used set of IT service management practices). Two additions to those processes matter for AI. Changes to the model, prompts, retrieval data or configuration should go through change control like any other change, and each should trigger the evaluations to be re-run. Incident categories should also cover AI-specific failures, such as wrong or harmful outputs at scale, a supplier's model change or a usage limit being breached. There should be a clear route from these incidents to the switch-off control described in Section 3.4. The monitoring set up in the Operate and Monitor stage then becomes part of the live service rather than a project activity that ends when the team moves on.

None of this needs a new method. It needs the AI-specific work to be planned, tracked and handed over like everything else, with the uncertainty acknowledged from the start.

---

### 3.7 Responsibilities and hand-offs

When several teams contribute to one system, the usual failure is not a missing control but a missing owner at the point where work passes from one team to another. It is worth agreeing, before build starts, who does what at each stage and who accepts each hand-off. The RACI in *Governance on a page* (a table showing who is responsible, accountable, consulted and informed) covers who owns each document; Table 2 adds who does the main work at each stage. The groups are generic, so merge or split them to match the organisation, and in a small one a single person may hold several.

*Table 2. Who does the main work, by stage (a starting point)*

| Group | Initiate and plan | Design, develop and train | Deploy | Operate and monitor | Decommission |
|---|---|---|---|---|---|
| **Delivery and project management** | Scope, plan, impact assessments, risk log, approvals | Run the work, remove blockers, keep the evidence log | Readiness and go or no-go decision | Incidents, reporting against objectives, benefits | Closure plan, lessons learned |
| **Data science** | Solution proposal, data collection, exploratory analysis | Datasets, model development and evaluation, model card, registry entry | Interface specification, monitoring metrics, retraining pipeline | Model updates, model performance checks | Retire the model, update the registry |
| **Software development** | Fit with existing systems | Build the application and the model interface under the standard process | Release through the normal route | Application support and change | Remove the application |
| **Quality and test** | Test approach, evaluation measures | Unit, model validation and acceptance tests; benchmarks | Pre-release checks | Test of each model or application change | - |
| **Architecture and security** | Architecture vision; security impact assessment | Design review; security assessment | Accreditation or approval | Security operations | Secure decommissioning |
| **Model and service operations** | Environment needs | Environments, low-level design | Load and performance tests; monitoring set-up | Run the model and the platform; infrastructure monitoring | Shut down infrastructure |
| **Assurance and risk** | Risk tier; review of the scoping document | Independent model review | Pre-live assurance check | Sampling; review of model updates | Residual risks closed |
| **Change and service** | Case for change | Training and communications; user trials | Readiness assessment | Support for staff; feedback loop | Explain the withdrawal |

The hand-offs are where the table is most useful, so it helps to name them and to say what passes and when it is accepted.

*Table 3. Hand-offs to define*

| Hand-off | What passes | Accepted when |
|---|---|---|
| Approved idea to build team | Scope, acceptance criteria, data access approval, started impact assessment | The data owner and accountable owner have signed |
| Model to application team | A registered model version, its model card, evaluation results and an interface specification (inputs, outputs, response time, behaviour on error) | The application team can call the model in a test environment and the agreed tests pass |
| Model to production | A change of the model's status in the registry, with the approvals and test report attached; monitoring metrics; retraining and rollback plan | The owner of the production model confirms it can run, monitor and roll back the version |
| Application release to service | The release, a runbook, AI-specific incident categories | The service team accepts the runbook and the support route |
| Pilot to product | A decision to proceed, a list of what must be rebuilt or hardened, and a named owner for each item | The production gate is passed |
| Model update in operation | The new version, re-run evaluations, a note on what changed | Re-approval in proportion to the change |
| Retirement | A plan that treats the model and the system separately | The model is marked retired in the registry and the system is shut down and archived |

Six of the seven hand-offs in Table 3 are marked on Figure {{FIG:delivery-lifecycle-full}} (page {{FIGPAGE:delivery-lifecycle-full}}), in the same order. Pilot to product is a decision at the production gate and has no lane of its own in Figure 16.

**Who runs the model in production?** This is a choice, and the right answer differs by organisation. Three arrangements are common. In the first, a machine learning engineering team, with the infrastructure provided by IT operations, owns models in production, including monitoring, retraining and rollback. In the second, the IT operations or service team runs the model like any other service and escalates to data science when its behaviour is wrong, which needs model-aware runbooks and skills. In the third, the team that built the system also runs it, which suits a small organisation. Where a model registry is in use, a change of a model version's status (for example from staging to production, or to archived) is a practical hand-off point. It is a recorded event that can carry the approvals as evidence. Whichever arrangement is chosen, three things need a named owner: the model's behaviour (quality and drift), the application, and the infrastructure. The incident route should also say who can roll a model back.

**Building the matrix with the teams.** Table 2 is a starting point and not a substitute for asking the people involved. A practical method is a working session built around the lifecycle. Set out the stages. Ask each team to add the tasks it normally carries out and the documents it produces at each one, and to note what it needs from other teams. Three things then become visible: overlaps (two teams doing the same task), gaps (a task nobody owns) and sequencing problems (a team that needs an input before another team produces it). Give each hand-off that emerges a named owner on both sides. Teams with an established process, such as a software team with its standard way of building and releasing, can record that process against the stages and leave it unchanged.

They are prompts for deciding and recording who does what, and the record should be reviewed when the team or the system changes.

### 3.8 A fast path for early pilots

Existing delivery paths can be too slow for first pilots, which leads teams to avoid them. Agree a lighter route with limits: a time box, a named owner, approved data only, no use that affects customers or decisions about people, stop criteria agreed at the start, and review by the AI working group. Section 2.5 sets out the minimum that applies even to an exploratory pilot. Legal duties still apply, for example a data protection impact assessment where processing personal data is likely to be high risk. A pilot that works then enters the normal delivery process, with the gates described in Section 4. If you already have live systems, use the fast path for new pilots only. This advice comes from Analytics8's experience of supporting early pilots and has not been tested in published evaluations, so treat it as a prompt for judgement.

### 3.9 Bought and enabled AI

For bought AI, replace model development with supplier assessment, configuration and evaluation on the organisation's own tasks and permissions. Gate evidence includes the supplier review, configuration record, pilot results and any required DPIA. An enabled feature may arrive through a supplier update rather than a project; treat activation as a change to the existing service and apply controls proportionate to its risk. *Deploying and using AI you did not build* gives the full method.

### 3.10 What success looks like

Success is shown with evidence and not asserted. Agree targets for the characteristics that matter most, and pass marks, before the build, and measure at three points: before release, during the pilot and rollout, and in live monitoring. Four things are worth measuring together.

| Measure | What it covers |
|---|---|
| **Use** | The share of eligible staff active each week or month, and how many return after a few weeks |
| **Quality** | Accuracy, citation correctness and hallucination rate, measured on the evaluation set |
| **Outcomes** | What the time saved was used for, measured against a baseline, plus net benefit and cost per outcome |
| **Risk** | Red-team results, data exposure incidents, bias and guardrail behaviour |

A pilot that works is not yet adoption. A pilot shows that the idea can work, but the benefit is realised only when the process, roles and habits around it change, and it can fade once attention moves elsewhere. Some months after rollout, the benefit owner should review each use against its baseline and decide whether to scale, change or stop it.

Use *Measuring the success of an AI system* to combine these measures into one decision record, and *Trustworthy AI* for the evidence pack. Update both after material changes. Unresolved critical risk blocks release or scale, whatever the other results show.

### 3.11 Common challenges at a glance

| Challenge | Practical step |
|---|---|
| Uncertainty about whether the system will reach the quality needed | Run a short, time-boxed discovery on the riskiest questions first, give estimates as ranges, and agree stop criteria at the start |
| AI work is missing from the plan | Record data preparation, evaluation sets and assessments as owned items in the delivery tools already in use |
| A poor handover from project to service | Treat it as a deliverable: name a service owner, write a runbook, add AI incident categories, and put changes to the model, prompts and data under change control |
| A pilot is treated as a product | Pilots often lack security, testing, monitoring and support. Make the move to production a gate, with a named owner for each item that must be rebuilt |
| Sign-off without evidence | Require a named document at each gate |
| Output varies between runs | Use fixed test sets, repeated runs and ranges (see *Evaluating AI systems: from tests to evals*) |
| Trade-offs between characteristics | No system maximises every one. Decide which matter most, record each trade-off, and have the accountable owner accept the residual position (see the *Trustworthy AI* chapter, Section 4) |

## 4. Sign-off gates: decision rights and evidence

The gates between stages are where the evidence from these activities decides whether a project moves on. Each gate raises two questions: what evidence it should require, and who should hold the decision.

### 4.1 Evidence as well as approval

A gate is meaningful only if it requires a **named evidence document**, not just a verbal sign-off, because a sign-off with nothing behind it leaves no record of what the decision was based on. For each major gate, define what gets submitted, who submits it, who signs it off, and what evidence shows the decision was properly informed. The table below gives typical evidence for each.

| Gate | Typical evidence |
|---|---|
| Data access and use | Lawful basis, DPIA screening and assessment where required, record of processing (RoPA) entry added or updated, plus other applicable impact assessments |
| Algorithmic/model assurance | Model validation report, independent review minutes |
| Security | Security impact assessment, accreditation record |
| Architecture/infrastructure | Design review record, architecture board minutes |
| Change management readiness | Readiness assessment, go/no-go report |
| Independent (2nd-line) assurance (in the three lines of defence model, the risk and compliance functions that oversee the teams doing the work) | Assurance sample report |
| Overall go-live | Consolidated evidence pack referencing all of the above |

### 4.2 Who decides at each gate: broad, then narrow, then broad

Across well-run AI delivery, decision rights at each gate tend to follow a **broad → narrow → broad** pattern, because the questions being asked change in kind. Early gates ask whether the project should happen at all, which is a strategic question, so they are owned broadly, by an executive sponsor and a governance group. Mid-project gates ask whether this specific model, built this specific way, meets the required standard. Those narrow to a single accountable technical owner, since a committee is usually the wrong instrument for a technical judgement.

The final gate widens again, but to an *operational* cluster (security, assurance, change management, delivery) rather than a strategic one, since going live is a multi-disciplinary readiness question. Designing gates this way, rather than applying uniform committee sign-off, tends to avoid both over-wide technical gates early and a single-owner gate right before go-live.

The gates in Figure {{FIG:delivery-lifecycle-full}} (page {{FIGPAGE:delivery-lifecycle-full}}) follow this pattern. G1, confirm scope and risk tier, is decided by a broad group. The input to G1 is the one-page profile for the use case (*Finding and shortlisting AI use cases*, Stage 6). G2, accept the model and design, is decided by one accountable technical owner. G3, approve release, is decided by an operational cluster. G4 is the periodic review that decides whether to continue, change or stop. *Scaling AI: operating model, portfolio and cost* assigns that review to a steering group. G1, G3 and G4 are the three accountability gates that a strategy sets for each use case (section 6 of *Writing the AI strategy document*): confirm scope and risk tier, approve release, and review periodically. G2 is the mid-project acceptance gate described in this section.


### 4.3 Promotion through environments

For a system that the organisation builds, the gates also mark the move from one environment to the next. The table shows a full path. It sets out, for each environment, what data and access are allowed, what evidence is needed to move up, who submits and approves it, and what blocks the move. Evals (*Evaluating AI systems: from tests to evals*) supply much of the evidence, and the pass marks are set before testing, in line with that chapter.

| Environment | Decision to enter or leave | Data and access allowed | Evidence needed to move up | Submitted by; approved by | Blocks promotion if |
|---|---|---|---|---|---|
| Sandbox or development | G1, confirm scope and risk tier | Synthetic, masked or approved non-sensitive data; approved tools only; no production credentials | One-page profile, risk tier, named owner, data card started, supplier terms checked | Product owner; the broad group | The owner is not named, the data is not approved for the use, or the supplier terms are unchecked |
| Test | G2, accept the model and design | Representative data under approved access; no real users | Offline eval results against pass marks, independent validation, fairness and security testing, model card and data card, traceability matrix | Delivery team; the technical owner, with an independent reviewer | A critical eval item fails, a high risk is open, or an exception has expired |
| Pre-production or limited release | G3, approve release | A production-like set-up; live data only as permitted; a small group of real users, or shadow mode (the system runs alongside the current process and its outputs are not acted on) | Eval run on the release candidate (final model, prompt, retrieval data and settings), load and security tests, readiness assessment, updated impact assessments, monitoring and rollback in place, go/no-go evidence pack | Delivery team; the operational cluster, with the business owner accepting residual risk | The release candidate was not the version evaluated, monitoring or rollback is missing, or the evidence pack is incomplete |
| Production | G4, periodic review | Live use within the approved scope | Monitoring results, eval re-runs, incident log, log of human overrides, benefits tracking | System owner; the steering group | Drift beyond the alert thresholds, an open severity 1 or 2 incident, or an overdue review |

The path scales with the risk tier. A low-risk internal assistant may use two environments, one approver and a short evidence list. A system that influences decisions about people uses the full path, with independent validation.

A change to the model, prompt, retrieval data, tools or permissions goes back through the path from the test environment, with an eval re-run that is proportionate to the risk. An urgent fix may go live first if the system owner approves it and the full evidence is submitted within [five working days]. Record each such case, so that it is visible in the next review.

---

## 5. Scoring a project: the AI Project Readiness Assessment

The Analytics8 **AI Project Readiness Assessment** is the project-level companion to the enterprise AI Readiness Assessment (see the *AI Readiness* chapter). Where the enterprise assessment asks whether the *organisation* is ready for AI, this one asks whether a *single initiative* can reach production and stay there safely.

The assessment is built directly on this chapter. **Its five pillars are the five lifecycle stages** in Section 2.2: Initiate & Plan; Design, Develop & Train; Deploy; Operate & Monitor; and Decommission. **Its 32 questions** are drawn from the activities in Section 3, and each is paired with the gate evidence expected (the documents in Section 4.1), so scoring a question means pointing to a named document rather than offering an opinion.

It also deliberately mirrors the enterprise assessment, so that the two can be read together. **It uses the same five maturity levels** (Ad hoc, Emerging, Developing, Advanced, Optimised) and the same weighted geometric mean, so one very weak stage pulls the overall level down harder than a plain average would. It applies no knock-out rule: every stage counts on the same basis. **It links each gap to the same twelve failure modes** as the enterprise assessment (see *Why AI adoption succeeds and fails*), so organisational and project-level risk are described consistently. A gap found on a project can then be traced to the enterprise capability behind it.

One limit is worth stating plainly: **it is not a data protection compliance tool.** Several questions overlap with data protection (impact assessments, fairness testing, meaningful human review) because they are also delivery risks, but it does not replace a DPIA. For that, use the ICO's AI and Data Protection Risk Toolkit alongside it.

Use the assessment at each gate, scoring stages not yet reached as a forecast against plan or as not applicable, and feed its findings back into enterprise Readiness and Governance (Section 7, item 10). For an exploratory pilot, score the stages reached so far and treat the rest as a forecast of what the move to production will need.

---

## 6. Roles typically involved

The activities and gates above need people to carry them out and sign them off. Job titles vary from one organisation to another, but the same functions recur across AI delivery, and several of them are deliberately kept separate so that no one checks their own work.

- **Delivery/Project Management**: owns the plan, the risk log and coordination across the roles below.
- **Data Science**: builds and evaluates the model, and produces model documentation.
- **Quality and Test**: carries out independent testing and validation, distinct from Data Science.
- **Security Architecture**: assesses and signs off security risk at each relevant gate.
- **Architecture**: reviews technical design against organisational standards.
- **Algorithmic/Model Assurance**: an independent review function for modelling choices (see 3.2).
- **Risk Management**: maintains the risk log and escalates breaches of risk appetite.
- **2nd-line Assurance**: independent, risk-based assurance activity across the whole lifecycle, not just at go-live.
- **Change Management**: owns adoption and readiness, distinct from technical delivery (see the *AI Adoption and Change Management* chapter).
- **Service Delivery/Operations**: runs the live service and owns ongoing monitoring once deployed.

---

## 7. Practical checklist


1. **Map your existing delivery lifecycle before designing anything new** - identify where each activity in Section 3 already has a natural home, rather than inventing new stages.
2. **Extend existing review bodies to cover AI**, rather than creating AI-specific equivalents - this applies to algorithmic/model review, security review, and architecture review alike.
3. **Define evidence, not just approval, at every gate** - use the Section 4.1 structure as a starting template.
4. **Design gate ownership deliberately** - expect (and plan for) the broad→narrow→broad pattern in Section 4.2, rather than applying uniform committee sign-off throughout.
5. **Name a change lead separate from the technical lead** for every project, as the *AI Adoption and Change Management* chapter recommends.
6. **Let impact assessments mature through the lifecycle** - update them at each stage rather than treating the initial version as final.
7. **Keep the algorithmic assurance function active post-launch**, not just pre-launch - model drift and changing operating conditions mean Operate & Monitor needs the same independent scrutiny as Design, Develop & Train.
8. **Write the decommissioning plan early** - ideally at Initiate & Plan, not as an afterthought once a system is being retired.
9. **Score the project at each gate** using the AI Project Readiness Assessment (Section 5), and act on the gaps it shows before the next gate.
10. **Feed lessons learned back to the enterprise level** - this connects individual project delivery back to the Readiness and Governance boxes at the top of the framework.
11. **Plan for uncertainty and for the handover** - time-box discovery, agree stop criteria, track the AI-specific work in your existing delivery tools, and agree the service owner and support route before go-live (Section 3.6).

---

## 8. References

Government Digital Service. (n.d.). *Service standard*. GOV.UK. https://www.gov.uk/service-manual/service-standard

Information Commissioner's Office. (n.d.). *AI and data protection risk toolkit*. https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/ai-and-data-protection-risk-toolkit/

Microsoft. (n.d.). *Azure-TDSP-ProjectTemplate* (archived repository). GitHub. https://github.com/Azure/Azure-TDSP-ProjectTemplate

Schuett, J. (2023). Three lines of defense against risks from AI. *AI & Society*. https://doi.org/10.1007/s00146-023-01811-0
