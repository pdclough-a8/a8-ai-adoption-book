---
title: "Glossary of AI terms"
section: resource
origin: a8
order: 13
summary: "Plain-language meanings of 75 key terms that people often hear when AI is discussed, with a pointer to the chapter that covers each, and links to other glossaries and vocabularies."
status: in-review
owner: Paul Clough
updated: 2026-11-18
---

# Glossary of AI terms
### Plain-language meanings, and where to find fuller vocabularies

This glossary explains key terms that people often hear when AI is discussed, including some that the chapters do not otherwise use. Each entry is a working description written for readers outside the field. It is not a formal definition, and the wording varies between sources. Legal terms, such as provider, deployer and high-risk AI system, are explained where the chapters on regulation use them. The meaning that counts is the one in the law itself, so check the source and take legal advice where it matters. Terms are listed alphabetically, and the ten marked "start here" are the best place to begin if AI is new to you.

## Other vocabularies

Several organisations publish their own glossaries, and they are worth using alongside this one. They differ in purpose and wording, so use the one that matches your need: a legal definition, a technical standard or a plain-English explanation. As of 2026 these are the ones we use most. Licence terms differ, so follow the link rather than copying their text.

| Source | Issued by | What it offers |
|---|---|---|
| [ISO/IEC 22989](https://www.iso.org/standard/74296.html) | ISO / IEC | AI concepts and terminology. The most widely recognised international vocabulary. Free to read from ISO's [Publicly Available Standards](https://standards.iso.org/ittf/PubliclyAvailableStandards/). |
| [EU AI Act, Article 3](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-3) | European Union | The legal definitions, including AI system, provider, deployer and general-purpose AI model. Use these for legal questions. |
| [NIST: The Language of Trustworthy AI](https://airc.nist.gov/AI_RMF_Knowledge_Base/Glossary) | NIST (US) | A glossary of trustworthy-AI terms (NIST AI 100-3) that deliberately shows the different meanings a term can have. |
| [Artificial intelligence glossary](https://analysisfunction.civilservice.gov.uk/ai-hub/ai-glossary/) | UK Civil Service Analysis Function | A plain-English glossary written for UK government analysts. |
| [Artificial intelligence (AI) glossary](https://post.parliament.uk/artificial-intelligence-ai-glossary/) | UK Parliament, POST | Short definitions of foundation models, large language models and related terms for a general reader. |
| [Glossary of terms on AI](https://oecd.ai/en/dashboards/policy-initiatives/glossary-of-terms-on-ai) | OECD.AI Policy Navigator | More than 100 terms, each with its sources, developed by Ukraine's Ministry of Digital Transformation. |
| [NIST Computer Security Resource Center glossary](https://csrc.nist.gov/glossary) | NIST (US) | Cybersecurity and privacy terms, useful alongside *Securing AI systems*. |

## Terms

| Term | Meaning | Where it is covered |
|---|---|---|
| **Agent (start here)** | An AI system that works towards a goal by choosing and taking steps itself, often by calling tools or other systems, instead of only answering a single prompt. For example, a tool that reads a customer email, looks up the order and drafts a reply. | *AI Foundations* |
| **Agentic AI** | AI built from one or more agents that plan and act with limited human direction. Because the system can act, it needs firmer limits on what it may do. | *AI Foundations* |
| **AI assurance** | Checking, with evidence, that an AI system does what it claims and meets its requirements. Testing, audit and independent review are all forms of it. | *Evaluating AI systems: from tests to evals* |
| **AI gateway** | A control point between applications and AI models that applies shared rules, such as who may use which model, logging, cost limits and content filters. | *Securing AI systems* |
| **AI literacy** | The knowledge and skills that people need to use, oversee and question AI in their own role. Article 4 of the EU AI Act sets a duty to provide it. | *AI Literacy* |
| **AI system (start here)** | A machine-based system that works out from its inputs how to produce outputs such as predictions, content, recommendations or decisions. The EU AI Act, ISO and others word this differently. | *AI Foundations* |
| **Algorithm** | A defined set of steps for solving a problem. In everyday use it is often applied loosely to any automated decision rule or model. | *AI Foundations* |
| **API** | Application programming interface: a defined way for one piece of software to ask another to do something. It is the usual way an application calls a hosted AI model. | *Choosing an approach and a model* |
| **Artificial intelligence (AI) (start here)** | Computer systems that do tasks that normally need human intelligence, such as understanding language, recognising images or making predictions. There is no single agreed boundary, so say which definition you use. | *AI Foundations* |
| **Benchmark** | A standard set of tasks used to compare models. Results show how a model performs on those tasks, which may differ from your own use. | *Evaluating AI systems: from tests to evals* |
| **Bias (start here)** | A systematic skew in the data, the model or the way a system is used, which leads to unfair or inaccurate results for some people or cases. | *AI Ethics* |
| **Champion-challenger** | A way of testing a new model (the challenger) against the one in use (the champion) on the same work, and replacing the champion only if the challenger does better. | *Evaluating AI systems: from tests to evals* |
| **Chatbot** | Software that holds a conversation with a user. Most chatbots now use a large language model. | *AI Foundations* |
| **Computer vision** | AI that analyses images or video, for example to read documents, inspect products or recognise objects. | *AI Foundations* |
| **Context window** | The amount of text, measured in tokens, that a model can take into account in one request. It includes the prompt and the answer. | *Choosing an approach and a model* |
| **Copilot** | An AI assistant built into a tool that people already use. Also the name of a family of Microsoft products. | *Microsoft Copilot* |
| **Data lineage** | A record of where data came from, how it was changed and where it is used. | *AI Project Lifecycle* |
| **Data poisoning** | Deliberately altering training data, or the material a system retrieves, so that the model behaves in a way the attacker wants. | *Securing AI systems* |
| **Data science** | The practice of using statistics, programming and knowledge of the subject to find patterns in data and to build models from it. | *AI Foundations* |
| **Deep learning** | Machine learning that uses neural networks with many layers. It underlies most current generative AI. | *AI Foundations* |
| **Deployer and provider** | In the EU AI Act, a provider develops an AI system or model, or has one developed, and puts it on the market under its own name. A deployer uses an AI system under its own authority for professional purposes. Check the definitions in Article 3. | *Deploying and using AI you did not build* |
| **Drift** | A change over time in the data, or in how inputs relate to outcomes, that makes a model less accurate than it was when it was tested. For example, a fraud model that gets worse as customer behaviour changes. | *Evaluating AI systems: from tests to evals* |
| **Embedding** | A way of turning text or an image into a list of numbers so that a computer can compare meaning. Items about similar things get similar numbers, which is how search by meaning works. Used in RAG. | *Choosing an approach and a model* |
| **Eval** | A repeatable test of an AI system against defined tasks and criteria, scored so that the result shows whether the system is good enough to release or to keep running. For example, 200 real support questions with agreed correct answers, scored each time the system changes. | *Evaluating AI systems: from tests to evals* |
| **Explainability** | The extent to which people can understand why a system produced a given output. | *AI Ethics* |
| **Fine-tuning** | Training an existing model further on a smaller, specific set of data to adapt how it behaves. | *Choosing an approach and a model* |
| **Foundation model** | A large model trained on broad data that can be adapted to many tasks. Large language models are the best-known kind. | *AI Foundations* |
| **Generative AI (start here)** | AI that creates new content, such as text, images, code or audio, in response to a prompt. | *AI Foundations* |
| **Grounding** | Giving a model trusted source material along with the request, so that its answer is based on that material and not only on what the model learned in training. RAG is one way to do this. | *Choosing an approach and a model* |
| **Guardrail** | A technical or procedural control that limits what an AI system may take in, do or produce. For example, a filter that stops personal data being sent to a model, or a rule that a person must approve each payment. | *Securing AI systems* |
| **Hallucination (start here)** | Output that reads fluently and plausibly but is false or not supported by any source. | *Evaluating AI systems: from tests to evals* |
| **Human in the loop** | A person reviews or approves the AI's output or action before it takes effect. A related pattern, human on the loop, has a person monitor and step in when needed. | *AI Governance* |
| **Human oversight** | The ability of people to monitor an AI system, understand its output, question it and, where needed, override or stop it. The EU AI Act requires it for high-risk systems. | *Deploying and using AI you did not build* |
| **Jailbreak** | A prompt written to make a model ignore its safety instructions. | *Securing AI systems* |
| **Knock-out gate (readiness assessment)** | A rule that caps the overall readiness level at Emerging when a named pillar scores very low, however well the other pillars score. | *Using the readiness assessment in practice* |
| **Large language model (LLM) (start here)** | A model trained on very large amounts of text to predict and generate language. Most chatbots and many generative AI tools are built on one. | *AI Foundations* |
| **LLM-as-judge** | Using one language model to score another model's output against stated criteria. It is quick and cheap, but its scores need checking against human judgement. | *Evaluating AI systems: from tests to evals* |
| **Machine learning (start here)** | An approach in which a system learns patterns from data instead of following rules written by a person. | *AI Foundations* |
| **MLOps and LLMOps** | Practices for deploying, monitoring and updating machine learning models (MLOps) or large language model applications (LLMOps) in production. | *Evaluating AI systems: from tests to evals* |
| **Model (start here)** | The trained component of an AI system that turns inputs into outputs. | *AI Foundations* |
| **Model card** | A short document that describes a model: its intended use, training data, measured performance and known limits. | *Deploying and using AI you did not build* |
| **Model Context Protocol (MCP)** | An open standard for connecting AI applications to tools and data sources in a common way. | *Securing AI systems* |
| **Model registry** | A controlled catalogue of model versions, with the owner, evaluation results and approval status of each. | *AI Project Lifecycle* |
| **Model risk** | The chance that a model's errors, or its misuse, lead to poor decisions or harm. The causes include flawed design, poor data and use outside its intended purpose. | *AI Compliance* |
| **Multimodal** | Able to take in or produce more than one type of content, such as text, images and audio. | *AI Foundations* |
| **Neural network** | A model made of layers of connected simple units whose connection strengths are learned from data. | *AI Foundations* |
| **Open-weight and open-source** | An open-weight model has its trained parameters published, so that others can run it. Open-source usually also covers the code and training information, under a licence that meets an open-source definition. The terms are used loosely, so check the licence. | *Choosing an approach and a model* |
| **Operating model** | How an organisation runs something day to day: who does the work and who decides, how work moves from an idea to a live service, what supports it, and how it is measured and reviewed. | *Scaling AI: operating model, portfolio and cost* |
| **Orchestration** | Software that controls the order of a larger AI task: which model to call, which tool or data source to use, and what to do with each result. | *Securing AI systems* |
| **Parameters (weights)** | The adjustable numbers inside a model. Training sets them, and together they decide how the model turns an input into an output. Model size is often quoted as a count of parameters. | *AI Foundations* |
| **Personally identifiable information (PII)** | Information that can identify a living person, on its own or combined with other data. UK and EU data protection law calls this personal data. | *AI Compliance* |
| **Pilot and proof of concept** | A pilot is a limited trial of an AI system with real users, to test its value and risk before wider release. A proof of concept is a smaller, earlier test of whether an idea can work technically. | *AI Project Lifecycle* |
| **Precision and recall** | Two measures for a system that makes yes-or-no calls. Precision is the share of its positive calls that were right. Recall is the share of all true positives that it found. | *Measuring the success of an AI system* |
| **Predictive AI** | A model that forecasts or classifies from data, for example customer churn or fraud, as opposed to one that generates content. | *AI Foundations* |
| **Prompt (start here)** | The input given to a model, including any instructions and supplied material. | *AI Foundations* |
| **Prompt engineering** | Designing and refining prompts and the instructions around them to get reliable output. | *Choosing an approach and a model* |
| **Prompt injection** | An attack in which text in the input, or in retrieved content, carries instructions that override the ones the system's owner intended. | *Securing AI systems* |
| **Reasoning model** | A language model that works through intermediate steps before it answers. It often does better on multi-step problems, at a higher cost and with a longer delay. | *Choosing an approach and a model* |
| **Red teaming** | A structured attempt to make a system fail or misbehave, carried out to find weaknesses before others do. | *Securing AI systems* |
| **Register (AI system register)** | A list of the AI systems in use or planned, with an owner, purpose and risk tier for each. | *Templates* |
| **Reinforcement learning from human feedback (RLHF)** | A training step in which people rank a model's answers and the model is adjusted towards the answers they prefer. | *Securing AI systems* |
| **Responsible AI** | The state an organisation reaches when ethics, compliance and governance work together, so that AI is designed, bought and used in a way that respects people, meets legal duties and stays under control. | *Responsible AI* |
| **Retrieval-augmented generation (RAG)** | A design in which the system looks up relevant passages from approved sources and gives them to the model with the question, so that the answer draws on them. | *Choosing an approach and a model* |
| **Shadow AI** | Use of AI tools by staff without the knowledge or approval of the organisation. | *Securing AI systems* |
| **Small language model** | A language model with far fewer parameters than the largest ones. It is cheap enough to run on modest hardware and is often used for a narrow task. | *Choosing an approach and a model* |
| **Synthetic data** | Data generated artificially to resemble real data, used for testing or training. It can carry its own biases and privacy risks. | *Evaluating AI systems: from tests to evals* |
| **System prompt** | Standing instructions that a system's builder gives the model before the user's input. They set its role, tone and limits. | *Securing AI systems* |
| **Temperature** | A setting that controls how varied a model's output is. A low value gives more predictable answers and a high value gives more varied ones. | *Choosing an approach and a model* |
| **Token** | A unit of text, such as a word or part of a word, that a model reads and writes. Usage, cost and length limits are usually measured in tokens. | *Choosing an approach and a model* |
| **Tool calling** | A model's ability to ask the software around it to run a defined function, such as a search or a database lookup, and then use the result. | *AI Foundations* |
| **Training and inference** | Training is the process in which a model learns from data. Inference is running the trained model to produce an output, which is the use phase. | *AI Foundations* |
| **Transformer** | The design behind most current language models. Instead of reading words strictly one after another, it weighs how every word in a passage relates to every other, using a step called attention. The resource *Transformers Explained* walks through it. | *Transformers Explained* |
| **Trustworthy AI** | A property of an individual AI system: it can be shown, with evidence, to be reliable, safe, secure, accountable, explainable, private and fair enough for its use. | *Trustworthy AI* |
| **Use case** | A specific task or problem to which AI is applied, described by its users, inputs, outputs and expected value. | *Finding and shortlisting AI use cases* |
| **Vector database** | A database that stores embeddings and finds items with similar meaning. It is often used to support RAG. | *Choosing an approach and a model* |

---

*This glossary is a plain-language aid and does not replace the definitions in standards or law. Terms and their usage change quickly, so review it at least annually.*
