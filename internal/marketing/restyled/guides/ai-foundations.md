---
title: "AI Foundations"
section: guide
order: 1
summary: "What AI is, what counts as AI, how AI systems are built and described, and the vocabulary that governance depends on."
status: in-review
owner: Paul Clough
updated: 2026-11-24
---

# AI Foundations
### What AI is, what counts as AI, and a shared vocabulary for governing it

*Adapted from* Defining and Navigating AI *(Paul Clough, Analytics8) and the A8 AI Navigator (CC BY 4.0).*

---

**Where to start.** If AI is new to you, read sections 1 to 4, which cover what AI is, the system test, the AI stack and the types of AI. If you already work with AI, go to "Agents and agentic AI" in section 4, then to section 5 (*What makes AI hard to govern*) and section 8 (the A8 AI Navigator).

## Why foundations matter for governance

Much of the confusion about AI comes from mixing up three questions: what a system does, how it is built, and who is accountable for it. Governance, procurement and regulation all have to make decisions about specific systems, and the first decision is usually the same: is this AI, and if so, what kind? Those decisions need a shared vocabulary, because the risks, controls and obligations described in later chapters depend on the kind of system involved. This chapter sets out that vocabulary. The *Glossary of AI terms* appendix gives a short plain-English meaning for each key term. Readers who already know this vocabulary can use the signpost above to go straight to the material that is new to them.

## 1. What is AI?

In this guide, AI means machine-based systems that infer how to produce predictions, content, recommendations or decisions from inputs. Many learn patterns from data; others use logic and knowledge-based methods. Learning is therefore not a requirement for every AI system. The formal definitions below establish the scope used in the rest of the book.

There is no single agreed definition of AI, partly because people mean different things by it. AI can be viewed as a **field** (what researchers study and build), a **technology** (the methods it encompasses), a **system** (a kind of artefact) or a **capability** (what it can do relative to humans). Each view answers a different question. This guide takes the **system** view, which is the one regulators use. A system is a tangible artefact, and it stays recognisable as the techniques behind AI advance.

For the definition itself, the guide uses that of the Organisation for Economic Co-operation and Development (OECD), which the EU AI Act adopts. The [OECD AI Principles](https://www.oecd.org/en/topics/ai-principles.html) (as amended in 2024) define an AI system as:

> A machine-based system that, for explicit or implicit objectives, infers, from the input it receives, how to generate outputs such as predictions, content, recommendations, or decisions that can influence physical or virtual environments. Different AI systems vary in their levels of autonomy and adaptiveness after deployment.

[Article 3(1)](https://artificialintelligenceact.eu/article/3/) of the EU AI Act (Regulation (EU) 2024/1689) uses near-identical wording, with the addition that a system "may exhibit adaptiveness after deployment".

For a short definition to start from, [New Scientist](https://www.newscientist.com/article/2206076-artificial-intelligence-ai/) offers a capability view: "Computer software that mimics aspects of human intelligence." The key idea is that the software mimics, or simulates, human abilities such as learning from experience, processing language, images and speech, solving problems and making inferences, without necessarily being intelligent in the way people are. Large language models show this: they appear intelligent, yet can fail at very simple tasks or produce plausible but false output, known as hallucination. This is a useful starting point for explaining AI to others, but it is too loose to decide whether a particular product counts, which is the purpose of the system test in section 2.

The same definition aligns closely with UK Government guidance, including the AI Playbook. Its strength is that it can be applied: it lists properties that can be observed and tested, and it avoids any mention of human intelligence or cognition, which are hard to define. That is the right emphasis for governance, because whether a system resembles human thought makes no difference to whether it can deny someone a loan or recommend content to them.

Other definitions have their uses. ISO/IEC 22989 treats AI as a field, describing it as a technical and scientific field devoted to engineered systems. The UK National AI Strategy defines it by capability: "Machines that perform tasks normally requiring human intelligence, especially when the machines learn from data how to do those tasks". Definitions like these help explain what AI is, but they do not settle whether a given product counts.

Even the boundary of what counts keeps moving, a pattern known as **the AI Effect**: once a task becomes familiar, as chess and spell-checking did, people stop calling it AI. The OECD itself notes that "there is no clear red line but a continuum of features characterising what we think of as artificial intelligence and where the 'magic' happens." Anyone working with a different definition from this guide's should therefore say which one they are using.

## 2. What counts as AI? The system test

A definition is only useful if it can settle real cases. Broken into its features, the OECD definition becomes a practical test:

| Feature | What it means | Required? |
|---|---|---|
| Machine-based | Runs on hardware and software | Yes |
| Varying autonomy | Some independence from human intervention | Yes |
| Adaptiveness after deployment | Behaviour can change in use as new data arrives | No ("may") |
| Explicit or implicit objectives | Goals encoded directly or emerging from training | Yes |
| **Inference from inputs** | Derives outputs using AI techniques (machine learning, or logic and knowledge-based approaches) | Yes: the key distinguishing condition |
| Output types | Predictions, content, recommendations or decisions | Yes |
| Influence on environment | Outputs can affect physical or virtual environments | Yes |

No single feature decides the question; the combination does. What matters is not the output's form but **how it was derived**. Inference can use a learned model or a logic and knowledge-based model constructed by people. A simple credit scorecard that executes fixed calculations is not automatically AI, but neither is a system excluded merely because people wrote its rules. Borderline cases need to be assessed against the applicable definition and guidance.

The line is not always clear cut. The Commission's guidelines place some mathematical optimisation and basic data processing outside the definition, for example, yet optimisation underlies most machine learning. Grey areas like this are why the Commission issued [guidelines on the definition](https://ai-act-service-desk.ec.europa.eu/sites/default/files/2025-08/commission_guidelines_on_the_definition_of_an_artificial_intelligence_system_established_by_regulation_eu_20241689_ai_actenglish_nf2skcqfrtjdfggjavcodopcwz4_112455.PDF) (C(2025) 5053, July 2025), and why the OECD published an [explanatory memorandum](https://www.oecd.org/publications/explanatory-memorandum-on-the-updated-oecd-definition-of-an-ai-system-623da898-en.htm) on its updated definition (2024). It is better to treat whether something is AI as a spectrum with a regulatory decision point on it than as a switch. In practice most systems fall clearly on one side, with a band of borderline cases between:

| Typically not AI | Borderline | Typically AI |
|---|---|---|
| Calculators, routine SQL queries, chatbots that only follow fixed scripts | Credit scorecards, route planners, mathematical optimisation and learning thermostats: classification depends on implementation and context | Spam filters, image classifiers, recommenders, forecasting with learned models, LLM chatbots, knowledge-based expert systems |

## 3. The AI stack: model, system, application

Deciding whether something is AI is only half the question; it also matters where in a product the AI is found. An AI product has three layers, and asking which one contains the AI quickly shows whether a claim holds up:

1. **AI model:** the core component that performs inference, either a trained machine-learning model or a logic and knowledge-based model. This is where the inference happens.
2. **AI system:** the deployable system built around one or more models, with data pipelines, APIs, safety filters and interfaces. This is what the EU AI Act defines and regulates.
3. **AI application or product:** the product that end users use, which may combine several AI systems with non-AI components. The Act regulates it through its risk tiers.

The [OECD](https://oecd.ai/en/wonk/definition) makes the same point about where inference happens: a system infers how to generate outputs when it processes its input through one or more models. "The model is what does the inferring - without it, the system is just executing pre-specified logic."

**General-purpose AI models**, such as large language models and other foundation models (large models trained on broad data and adapted to many tasks), form a separate level again. Many systems are built on them, and they are regulated separately.

### Spotting AI-washing

Many products are marketed as "AI-powered", and the three layers give a way to test the claim: ask whether a model does genuine inference at layer 1. Four situations are common:

- **Built on AI models:** the model is the core capability (a spam filter, a recommender).
- **AI-assisted:** AI supports a mainly conventional system (a search engine using embeddings to improve ranking).
- **Built using AI:** developers used AI tools to write the code, but no AI model runs in the product.
- **AI as pure marketing:** rule-based or statistical methods relabelled as AI, such as chatbots that match keywords, sold as conversational AI.

## 4. Types of AI

Once a system counts as AI, the next question is what kind, because the type shapes both the risks and the controls. AI can be classified in several complementary ways.

The diagram below shows how the main types relate as of 2026. Predictive and generative AI are the two long-standing families, and each has classical and deep learning methods. Foundation models are the recent shift, because one model can now serve both. AI systems and agents are built on top of them.

![The current era of AI: the goal of AI sits above predictive AI and generative AI, which both feed foundation models, on which AI systems and AI agents are built](/images/modern-ai.svg)

**By approach.** *Predictive* (analytical) AI makes predictions, classifications and decisions; *generative* AI creates text, images, audio, video or code; and *agentic* AI takes sequences of actions, uses tools and pursues goals over several steps. All three coexist, and all have long histories. Agentic AI is best understood as a level of **autonomy** rather than a separate technology, since it is almost always driven by a generative model, and it makes oversight, security and accountability more important.

**By breadth.** Most systems as of 2026 are *narrow* AI, built for a specific task. *General-purpose* AI, or foundation models, can perform many tasks through prompting or fine-tuning (further training on a smaller, specific data set) without being rebuilt. *Artificial general intelligence* would match human ability across tasks, and as of 2026 no system is generally agreed to do so. *Artificial super intelligence*, a system that would surpass human intelligence in every respect, is hypothetical, and many argue it is unreachable.

**Foundation models** are the major shift in AI. A single large model can carry out both predictive and generative tasks, and as of 2026 such models underlie the assistants and agents in use.

**AI is broader than generative AI.** Generative AI attracts most of the attention, but optimisation, simulation and non-generative machine learning often work better, because they avoid non-determinism (different outputs for the same input), inaccuracy and escalating cost. Many problems are best solved without AI at all, and composite approaches are common.

**AI, machine learning and data science.** Machine learning is a subset of AI. Data science overlaps with AI but is not a subset of it, although data scientists often build AI. AI has also always been multi-disciplinary: it began in computer science but has drawn throughout on fields such as computational linguistics, economics, social science, ethics and law.

**AI and automation overlap.** Automation means carrying out work with reduced human intervention; it may use fixed rules, AI or both. An AI model can operate inside a predefined workflow, and some AI systems produce deterministic outputs. Neither automation nor non-determinism alone determines whether a system is AI.

### Forms of AI in use

How AI reaches an organisation matters as much as what type it is, because each route carries different risks. There are three. **Assistants** are tools that people use directly, such as Microsoft Copilot, ChatGPT and Claude. They are usually an organisation's first contact with AI, and when people talk about the AI that they use, they mostly mean an assistant. **Embedded AI** is a feature inside software that the organisation already owns, and **built solutions** are systems that the organisation, or a partner, develops. The names follow *Finding and shortlisting AI use cases*.

| Form | Typical goal | Who owns it | Main risks | Governance emphasis |
|---|---|---|---|---|
| Adopt an assistant | Individual productivity | IT and the business, under acceptable-use rules | Data leaving the organisation, oversharing, unchecked outputs | Approved tools, data tiers, literacy |
| Enable a feature | Add capability to an existing system | System owner and supplier | Supplier terms, switched-on defaults, hidden cost | Supplier assurance, configuration, data residency |
| Build a solution | Support a specific process or product | A named product owner and build team | Data quality, security, reliability, drift (accuracy falling as data changes) | Full lifecycle, testing, monitoring |

Each form has its own chapters. For assistants and embedded features, see *Deploying and using AI you did not build* and *Microsoft Copilot: what to consider for one specific tool*; for built solutions, see the *AI Project Lifecycle* chapter. *Securing AI systems: the language and the checks*, *Evaluating AI systems: from tests to evals* and *Data and model sovereignty* apply to all three.

### Agents and agentic AI

Agents deserve a closer look, because they are where autonomy, and with it risk, rises fastest. An **agent** is an AI system that pursues a goal over several steps, chooses some of those steps itself, and uses tools to act, for example by searching, sending an email or updating a record. Agents differ in how much autonomy they have, and the most useful question to ask is who authors the plan of action: the person, for each request; a builder, in advance; or the system itself, at run time. Seen this way, autonomy falls into five levels:

| Level | What the AI does | Who authors the plan |
|---|---|---|
| 1. Suggest | Offers options or answers | The person, per request |
| 2. Draft and ask | Prepares work and asks before going further | The person, per request |
| 3. Act with approval | Takes steps once a person approves each one | A builder in advance, or the system within limits |
| 4. Act within limits | Acts alone inside set boundaries (tools, data, spend) | A builder in advance |
| 5. Act autonomously | Decides the steps and acts, with review after the fact | The system, at run time |

Published scales of agent autonomy differ in their levels. One example defines five levels by the part that the person plays, from operator to observer (Feng et al., 2025). The scale above is a general one rather than a standard or a recognised maturity model, so treat it as a way of asking questions about a system.

Oversight is often described in three matching terms. With a **human in the loop**, a person approves each action before it happens, as at level 3. With a **human on the loop**, the system acts within its limits while a person monitors it and can step in, as at level 4. With a **human out of the loop**, people review what the system did only afterwards, as at level 5. The level should follow the risk: irreversible, costly or external actions call for a human in the loop, and lower-risk actions can move further out as evidence of reliability builds. The *AI Governance* chapter sets out who approves each risk tier.

A short test shows how agentic a system is. Does it pursue a goal over several steps, and does it choose its own steps? Does it use tools, and does it act on external systems? Does it keep memory between steps or sessions? And how much human approval is there along the way? The more the answers lean towards yes, and the less approval there is, the more oversight, security and accountability the system needs.

Just as products are sometimes falsely labelled as AI, they can be falsely labelled as agents. A fixed workflow that calls a language model still uses AI, but it is not an agent under this chapter's definition if the model cannot choose the steps. A single-turn assistant is not necessarily an agent either. Check who determines the plan, not what the label says. The controls that agents need are covered in *Securing AI systems: the language and the checks* and the *AI Governance* chapter.

## 5. What makes AI hard to govern

Taken together, the features described in this chapter explain why AI needs governance attention that is distinct from other technology, a theme that the *AI Governance* chapter takes up. Eight characteristics stand out:

- **Opacity:** some models cannot readily be explained, which matters most where decisions affect people.
- **Probabilistic outputs:** the same input can produce different outputs, and errors are expected rather than exceptional.
- **Experimental development:** behaviour is found by testing rather than fully specified, so AI work proceeds by experiments and evals (repeatable, scored tests of a system), as the *AI Project Lifecycle* chapter explains.
- **Data dependency:** the quality, bias and provenance of the data shape the system's behaviour.
- **Autonomy and speed:** systems can act at scale without a person in the loop.
- **Adaptiveness:** behaviour can drift after deployment.
- **Dual use and unintended use:** a system built for one purpose can be applied to another.
- **Wider impact:** security vulnerabilities that are specific to AI, and societal and environmental effects.

### Is AI different enough to need its own governance, or its own strategy?

Organisations often ask whether AI needs a separate strategy and separate governance, or whether it should fold into the data and technology practices that they already have. There is a case each way.

| | Why AI is distinct | Why it extends what exists | Outcome |
|---|---|---|---|
| **Failure modes** | Hallucination, inconsistent outputs and drift that has nothing to do with data quality | Most AI risk still traces back to data quality, lineage, bias and privacy | Existing risk process, with AI failure modes added to the risk register |
| **Lifecycle** | Training, evaluation, red-teaming (deliberate attempts to break a system) and drift monitoring have no place in a data pipeline | The build process is still a delivery lifecycle, with extra gates | One lifecycle, with AI checkpoints inserted |
| **Regulation** | Purpose-built AI rules, such as the EU AI Act | Data protection, sector rules and general law already apply (the UK relies on existing regulators) | Meet both from one compliance file |
| **Ethics** | Automated judgement at scale, explainability and human oversight go beyond data ethics | Fairness, transparency and accountability are not new principles | One ethics process with an AI impact assessment |
| **Structure and cost** | Dedicated roles keep AI from being overlooked within a data function | Parallel boards and documents make ownership unclear and create gaps | One governance council and accountability chain, with AI roles added |

Authoritative sources support both halves. The NIST AI Risk Management Framework says that the risks of AI systems are "in many ways unique" and "not comprehensively addressed by current risk frameworks". The same document says that it can be used alongside frameworks for "broader enterprise risks", because many AI risks, such as privacy, security and environmental impact, overlap with those of other software. ISO/IEC 42001 is built on the same harmonised structure as ISO 27001 and ISO 9001, so it can share their document control, audit and management review. In the UK, the government chose not to create an AI regulator or a single AI statute. It asked existing regulators to apply common principles in their own sectors (check the current position, as it is moving).

For most organisations the answer is a specialised extension, not a separate discipline: **one governance chain with the same accountable owners, plus AI-specific controls, roles and lifecycle checkpoints.** The disagreement is mostly about how much new structure is justified. Strategy follows the same logic: keep **one strategy and one data foundation**, with AI as a distinct chapter or a short companion roadmap, so that AI work stays connected to the data it depends on. See the *AI Governance* chapter (which advises extending existing structures) and *Writing the AI strategy document*.

## 6. What AI needs

Building an AI system and operating one need different things, and the difference matters for planning, procurement and governance. To **build** a system, an organisation needs data, computational infrastructure, algorithms and architectures, machine-learning libraries and frameworks, and human expertise, and domain experts are consistently among the most underestimated of these. To **operate** it, the organisation needs live data, infrastructure, human oversight, governance frameworks, and ethical principles to guide how the system is monitored, updated and, where necessary, withdrawn. The same distinction underlies the "build or use" scoping in the AI Readiness Assessment (see *Deploying and using AI you did not build*).

### Where AI fits in the enterprise data hierarchy

Most organisations already have a hierarchy of data functions, and AI is easier to place once that hierarchy is clear. Data acquisition collects the data. Data engineering moves and stores it. Governance keeps it trusted. Reporting and business intelligence (BI) turn it into measures, and data science builds models on top. AI applications, such as assistants, agents and prediction tools, sit above all five layers and rely on each of them. AI can also help inside each layer, for example by speeding up pipeline code or by checking data quality. The figure shows both relationships.

![Where AI fits in the enterprise data hierarchy: what AI needs from each layer and what it does for each layer](/images/ai-data-hierarchy.svg)

The hierarchy describes layers of capability. It does not describe the questions that analytics answers, and those questions rise in complexity. The first is what happened (descriptive), the second is why it happened (diagnostic), the third is what is likely to happen (predictive), and the fourth is what to do about it (prescriptive). AI agents add a further step, because they can act on the answer as well as report it.

Each step up asks more of the layers beneath. An assistant that summarises a report needs reliable reporting data. A model that predicts demand needs well-governed history. An agent that acts on its own needs both, plus clear limits on what it may do. AI that predicts or acts therefore needs stronger data foundations than AI that summarises, and the weakest layer limits what the AI above it can do reliably. The *AI Readiness* chapter explains how to assess those foundations.

## 7. Common misconceptions

There are many [popular misconceptions](https://bipartisanpolicy.org/explainer/ai-facts-and-myths/) about AI that can cause poor decisions. Here are some ways that AI is misunderstood:


- **#1 AI is a new phenomenon** - AI has a long history dating back to the 1950s with underlying technologies going back even further. AI is not new, but modern AI is an advancement unlike any before it.  

- **#2 AI is clearly defined and understood** - AI has gone through various stages of evolution and can be viewed from different perspectives. Subjectiveness, AI Washing and the AI Effect also make defining AI challenging. The notion of AI is contested. 

- **#3 AI revolves around Gen AI** - although ChatGPT was arguably a pivotal moment in AI history, there is more to AI than generative AI. Many other AI techniques exist, and many systems use a combination of generative AI and other methods. 

- **#4 AI is neutral and unbiased** - AI systems can perpetuate (and even amplify) biases and views from the training data to the outputs. As the saying goes, Rubbish In Rubbish Out. AI systems are not objective and do not perform some kind of magic on input data. 

- **#5 More training data, better outputs** - although there may be some truth in this, in the case of LLMs they seem to be finding scaling limits. In many instances, better outputs are coming from smaller amounts of higher quality data and fine-tuning.   

- **#6 AI is all hype and will go away** - claims of AGI are often overstated, but there are some real tangible use cases where the AI we have now is delivering real value. AI is here to stay and is constantly evolving; it’s important to cut through the hype.  

- **#7 AI offers equal access to all users** - there is a digital divide and users from certain countries do not all have the same experience. Also, people with access to different models will also have different experiences, especially as cost becomes a barrier.  

- **#8 AI poses little risk** - there are numerous security vulnerabilities exposed in AI systems that are not found in other technologies. The dual-use dilemma also highlights that systems created for one purpose can be used for another with unintended consequences. AI systems can have serious societal and environmental impacts.  

- **#9 AI will take all our jobs** - looking over history at other General Purpose Technologies then AI will certainly redefine people’s jobs. Yes, AI can automate certain tasks, and some jobs may go; but history has also taught us that new technologies can generate new types of jobs. 

- **#10 AI always saves people time** - although AI can automate many tasks and save time, people need to be taught how to use the tools effectively. Often checking the output of AI for personal productivity can require a lot of effort and impact on time savings. Personal productivity gain does not equal enterprise productivity gain. 

- **#11 AI excels at all tasks** - although modern models are highly capable and can be used for a range of tasks, selecting the right model for the right problem takes judgement. Also, not all problems require an AI solution, and a simpler method is often the better choice.  


## 8. The A8 AI Navigator

The vocabulary so far is enough to decide whether something is AI and what kind it is. Describing and evaluating a particular system in depth needs a more structured tool, and that is the purpose of the **A8 AI Navigator**. It uses **layers** to describe what a system *is* and **lenses** to decide how to *evaluate* it.

**Layers** describe one system, from what it does down to how it is built:

| Layer | Question | Examples |
|---|---|---|
| Capabilities | What does it do? | Summarise, classify, generate, predict, recommend |
| Deployment context | Where and how does it run? | Cloud, edge, on-device; embedded, internal or public-facing; real-time or batch |
| Paradigm | What fundamental approach? | Generative, predictive/analytical, symbolic/rule-based |
| Learning approach | How did it acquire its knowledge? | Supervised, unsupervised, reinforcement, self-supervised |
| Training data | What did it learn from? | Source, modality, scale, domain, quality |
| Algorithm / architecture | What specific technique? | Transformer (the design behind most language models), CNN (convolutional neural network, often used for images), decision tree, regression |

Two dimensions cut across the layers: **scope** (narrow, general-purpose, or hypothetically general) and **autonomy** (human-driven, assisted, supervised, semi-autonomous, autonomous).

Where layers describe a system, **lenses** are perspectives for evaluating it, each suited to a different audience and mapped to the AI lifecycle (define, data, build, evaluate, deploy, operate):

| Lens | Question | Where it appears in this guide |
|---|---|---|
| Business value | Why is the AI used? | *AI Strategy* |
| Ethics and responsible AI | How should it behave, and towards whom? | *AI Ethics*; *Responsible AI* |
| Risk and regulation | What must happen, and what could go wrong? | *AI Regulation: EU & UK Focus*; *AI Compliance* |
| Human oversight | Where does the human fit in, and is that right? | *AI Governance*, Section 3.5; the individual level |
| Explainability and trust | Can we understand why it produced this output? | *AI Ethics*; lifecycle testing |
| Societal impact | What are the wider consequences? | *AI Ethics* |
| Security | How could it be attacked or manipulated? | *Securing AI systems: the language and the checks* |
| Governance | Who is accountable and what structures apply? | *AI Governance* |
| Assurance | Is there evidence that it behaves as claimed? | Lifecycle gates and assurance (*AI Project Lifecycle*) |
| Systemic / behavioural | Why does it behave as it does, and where should we intervene? | Ongoing monitoring |

**Using it.** Start with the business need, read down the layers to the implementation, then apply the lenses that fit the role and the risk. A spam filter, for instance, mainly calls for the business value and risk and regulation lenses, whereas a system for medical imaging calls for ethics, human oversight and explainability. Governance matters more the higher up the stack you go: the choice of algorithm is largely technical, while the deployment pattern, especially autonomous operation, raises questions of ethics, oversight, risk and explainability all at once.

Open the Navigator: [A8 AI Navigator](https://pdclough-a8.github.io/ai-navigator/).

To see how the models behind most generative AI tools work, from tokens to next-word prediction, try A8's interactive [How a transformer works](https://pdclough-a8.github.io/interactive-transformer-explainer/).

### Four ways of looking at AI

This chapter has used four separate tools. They are not a hierarchy, none is built from another, and each answers a different question, so any one can be used on its own.

| Tool | The question it answers |
|---|---|
| Perspectives (section 1) | Why definitions of AI differ |
| The AI stack (section 3) | What a system is made of: model, system or product |
| The technical layers (this section) | How to describe one system, from what it does down to how it is built |
| The lenses (this section) | How to evaluate a system, and for whom |

## 9. Key takeaways

- There is no single agreed definition. This guide uses the OECD / EU AI Act definition; say so when you use another.
- Be specific about the type of AI ("supervised machine learning for fraud detection", not just "AI").
- Use the system test for decisions, and expect borderline cases.
- Ask which layer contains the AI before accepting an "AI-powered" claim.
- Use layers to describe a system, and lenses to decide how to govern it.

## References

Defence Science and Technology Laboratory. (2025, September). *AI, data science and machine learning: A Dstl biscuit book*. GOV.UK. https://www.gov.uk/guidance/ai-data-science-and-machine-learning-a-dstl-biscuit-book

Department for Science, Innovation and Technology. (2024, February). *Introduction to AI assurance*. https://www.gov.uk/government/publications/introduction-to-ai-assurance

European Commission. (2025, July). *Guidelines on the definition of an artificial intelligence system established by Regulation (EU) 2024/1689* (C(2025) 5053). https://ai-act-service-desk.ec.europa.eu/sites/default/files/2025-08/commission_guidelines_on_the_definition_of_an_artificial_intelligence_system_established_by_regulation_eu_20241689_ai_actenglish_nf2skcqfrtjdfggjavcodopcwz4_112455.PDF

European Union. (2024). *Regulation (EU) 2024/1689 of the European Parliament and of the Council laying down harmonised rules on artificial intelligence (Artificial Intelligence Act): Article 3, Definitions*. https://artificialintelligenceact.eu/article/3/

Feng, K. J. K., McDonald, D. W., & Zhang, A. X. (2025). *Levels of autonomy for AI agents*. arXiv. https://arxiv.org/abs/2506.12469

International Organization for Standardization. (2022). *ISO/IEC 22989:2022 Information technology - Artificial intelligence - Artificial intelligence concepts and terminology*. https://standards.iso.org/ittf/PubliclyAvailableStandards/

Microsoft. (n.d.). *AI for beginners*. https://microsoft.github.io/AI-For-Beginners/

National Audit Office. (2024, March). *Use of artificial intelligence in government* (HC 612). https://www.nao.org.uk/wp-content/uploads/2024/03/use-of-artificial-intelligence-in-government.pdf

Organisation for Economic Co-operation and Development. (n.d.). *What is AI? Can you make a clear distinction between AI and non-AI systems?* OECD.AI. https://oecd.ai/en/wonk/definition

Organisation for Economic Co-operation and Development. (2024). *Explanatory memorandum on the updated OECD definition of an AI system*. https://www.oecd.org/publications/explanatory-memorandum-on-the-updated-oecd-definition-of-an-ai-system-623da898-en.htm

Organisation for Economic Co-operation and Development. (2024). *Recommendation of the Council on Artificial Intelligence* (OECD AI Principles, as amended in 2024). https://www.oecd.org/en/topics/ai-principles.html

UK Government. (2025, February). *AI playbook for the UK government*. GOV.UK. https://www.gov.uk/government/publications/ai-playbook-for-the-uk-government/artificial-intelligence-playbook-for-the-uk-government-html
