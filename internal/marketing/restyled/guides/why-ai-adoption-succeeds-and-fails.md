---
title: "Why AI adoption succeeds and fails"
section: guide
order: 11
summary: "Eight practices that credible sources link to lasting value from AI, twelve common patterns in failed or stalled initiatives, and the first step against each."
status: in-review
owner: Paul Clough
updated: 2026-11-18
---

# Why AI adoption succeeds and fails
### Where organisations stand in 2026

If adoption and maturity grew together, wide use of AI would bring wide value. The 2026 survey data shows that, for most organisations, it has not. McKinsey's 2026 State of AI survey (1,719 respondents across 97 countries, fielded May to June 2026) found that 88% of organisations use AI in at least one business function. Only 37% of respondents attribute any impact on earnings before interest and taxes (EBIT) to AI, and just 6% qualify as "AI high performers", attributing 5% or more of EBIT to AI with significant impact. Both figures are unchanged from the year before, despite continued growth in spending.

Size also makes a difference. Larger organisations, with over $1 billion in revenue, are pulling ahead on scaling: 54% report scaling AI across the enterprise, against a third of smaller organisations. The gap is wider still for agentic AI, where Gartner's 2026 survey of chief information officers puts production deployment at 17% of organisations, although over 60% plan to deploy within two years.

Stanford's reports give a wider view that points the same way. The 2026 AI Index reports organisational adoption of 88% and a rise in documented AI incidents to 362 from 233 the year before, and finds that responsible AI practice is not keeping pace with capability (Stanford HAI, 2026). The AI100 2026 report adds that the economic impact of AI is not yet visible in aggregate economic data or in company returns (Wooldridge et al., 2026). Appendix H explains how to use both reports as reference points and how to keep up with what changes.

**This is a gap between reported use and reported financial value, not a direct measure of maturity.** McKinsey's 6% high-performer group is defined by self-reported outcomes, not by this book's readiness scores. The findings support examining strategy, workflow redesign, leadership and governance, but they do not prove that this framework separates successful organisations from others. The rest of this chapter weighs the evidence on why, and its limits.

## Eight practices linked to success, twelve patterns of failure

> **A guide, not a final answer.** Wide use of AI has not brought wide value, as the 2026 survey data in this chapter show. This chapter asks why, drawing on two reviews of the published research and practitioner reports: one on what is linked to lasting value from AI, one on why initiatives stall. Most of the evidence is observational, so read the practices as prompts for your own judgement, not a scorecard. Working through them improves the chances of successful adoption but does not guarantee it.

---

**Where to start.** If you are new to AI, read "The short answer", the eight practices and the first failure modes, FM1 to FM4. If you already use AI in daily work, go to the workflow and change failure modes, FM9 and FM10. If you run live systems, go to FM5 to FM7, FM11 and FM12, which cover cost, evaluation, the route to production, value and agents.

## The short answer

- **Value at scale is real but uneven.** In 2025 BCG reported 5% of more than 1,250 firms achieving AI value at scale, and McKinsey reported about 6% of 1,993 respondents attributing 5% or more of earnings before interest and taxes (EBIT) to AI. In 2026 McKinsey (1,719 respondents) again found about 6% high performers, with 37% reporting any positive EBIT contribution. BCG's 2026 report (1,330 leaders) puts 7.5% as "future-built" and a further 41% as "scaling", so its top two groups rose from 40% to 48.5%. The consultancies define value differently, and every figure is self-reported.
- **The sources agree on the basics.** Research papers, consultancy surveys, a public audit and three large technology vendors name much the same eight practices, set out below.
- **Failure has recurring patterns.** Twelve of them appear again and again in reports of failed or stalled initiatives, and each has a practical first step. They are associations, not proven causes.
- **Success practices and failure patterns are two views of the same issues.** A gap in a practice often shows up as a failure pattern. Closing the gap is a reasonable way to reduce both risks, though no source tests whether it works.

## Eight practices linked to success

If wide use of AI has not brought wide value, what do the organisations that capture value do differently? The first review behind this chapter set out to answer that question. It compared ten sources that were deliberately chosen to give different viewpoints. These were research papers, consultancy surveys from McKinsey and BCG, the National Audit Office's audit of AI in government (2024), and guidance from three large technology vendors: Microsoft, AWS and Google. Despite their different methods and interests, they name much the same eight practices, each made by at least five of the ten. The final sections of the chapter explain how the reviews were done.

Because the sources differ in quality, the last column also grades the research behind the matching failure modes (FM1 to FM12, described later). It uses one rule: peer-reviewed studies score 3, preprints and surveys with a disclosed method score 2, and analyst and vendor claims score nothing. Strong is 8 or more points, Moderate is 4 to 7 and Emerging is fewer than 4. The grade says how much published research links the gap to failure, but not how likely failure is. Appendix G (card 1) lists the questions to ask of any new source.

| Practice | Sources (of 10) | What they say | Failure modes (FM) and evidence |
|---|---|---|---|
| **Start from the business problem and the value case** | 7 | Research, BCG, the audit and all three vendors say this. One expert study ranked business-case orientation first among early-stage factors. | FM1, wrong problem (Moderate) |
| **Senior leaders own it** | 7 | McKinsey: in 2026, high performers are twice as likely as others to say that their senior leaders demonstrate commitment to AI initiatives. BCG: nearly all leading firms report a deeply engaged leadership team, against 8% of laggards. The audit lists clear accountability as a lesson. | FM2, leadership failures (Strong) |
| **Get the data right** | 8 | The audit: 62% of government bodies named good-quality data as a barrier. BCG: more than half of leading firms use a single enterprise-wide data model, against about 4% of stagnating firms. DORA (Google's DevOps Research and Assessment programme): unified, accessible data amplifies AI's effect. | FM3, data not fit for use (Strong) |
| **Build skills and time to learn** | 7 | The audit: 70% of bodies reported difficulty recruiting or retaining AI skills. BCG: leading firms are six times as likely to protect time for structured learning. | FM4, skills gap (Strong) |
| **Build governance and responsible AI in early** | 7 | The audit: only 30% of bodies had risk and quality assurance that explicitly covered AI risks. Microsoft and AWS both say to embed it from the start. DORA: a clear, communicated AI policy amplifies AI's effect. | FM8, risk controls absent (Moderate); FM6, unreliable outputs, and FM12, unsafe agent actions (Emerging) |
| **Start small, learn from pilots, then scale** | 8 | The audit says to expect pilot failures and share the lessons. AWS and Microsoft recommend learning from pilots before scaling. BCG calls agents a next step, not a starting point. | FM5, cost escalation, and FM7, no route to production (Moderate) |
| **Measure the value** | 7 | BCG: more than 60% of leading firms rigorously track AI value, against 17% of stagnating firms. The audit says KPIs and baselines have not been set for the government strategy. | FM11, value not evidenced (Emerging) |
| **Redesign the work, not just add a tool** | 6 | McKinsey: high performers redesign workflows at nearly three times the rate of others, and in 2026 nearly three-quarters of them report fundamentally redesigning workflows. The audit expects large-scale benefit to need process and workforce change. DORA: AI alone has only a modest effect on organisational performance. | FM9, workflow misfit (Moderate); FM10, user resistance (Strong) |

The strength of the evidence varies across the eight. It is strongest for leadership, data, skills and user adoption, and thinnest for measurement, evaluation and agent safety, which are also the fastest-moving areas. In those thinner areas it makes sense to build the habit anyway, rather than wait for the research to settle. For example, keep an inventory, add a review step and test limits.

## Four themes across the twelve failure modes

Before taking the failure modes one at a time, it helps to see how they group. The twelve, set out one by one in the next section, group into four themes.

**Pilot to production** (FM5, FM7, FM9, FM11). A working pilot is not a working service. Three things have to happen to take it into production, and any one of them can stop it. First, someone has to *deploy it*: models need a dependable route into production, with deployment, monitoring, versioning and retraining on infrastructure that can carry the load. Second, the system has to be *integrated* with existing systems and ways of working, or it becomes one more step for its users. Third, it has to be *run as a service*, which means that someone must own it, fund it, support it, train its users and show that it is worth the cost.

That last step can be the largest. In the one hospital case reviewed, running the system as a service took far more effort than building the model, including about 8,000 hours of staff time. The lesson is to agree the owner, the funding and the operating needs before the pilot starts, not after it succeeds.

**Culture and organisational change** (FM2, FM9, FM10). No failure mode is called "culture", but three of them describe it: leaders who stay committed, work that is redesigned around the tool, and people who both use the tool and check what it produces. The hospital studies and the experiment with consultants, described under FM7, FM9 and FM10, suggest that change is part of delivery, not something that follows once the technology works.

**Start with the problem, then the data** (FM1, FM3). Two failure modes arise before anything is built. A badly framed problem and unusable data are both inexpensive to check early and costly to discover late, so the checks belong at the very start.

**Governance in proportion** (FM6, FM8, FM12). Evaluation, risk controls and agent safety have the thinnest evidence behind them, but that is a reason to start small rather than to wait: begin with a light version of each.

## Twelve common patterns of failure

The second review behind this chapter looked at the opposite question: why AI initiatives stall or fail. Twelve patterns recur in the sources it examined, and they are grouped below by the stage at which they tend to occur. Each entry gives what goes wrong, the evidence, what helps and a first step. The evidence is mostly interviews, expert rankings and surveys, so each pattern is a recurring association and a plausible risk to check early, not a proven cause. The first steps are reasonable risk reductions, not tested interventions. The evidence grade follows the rule above.

The patterns also link to the Analytics8 AI Readiness Assessment, in which each question is linked to the failure modes it signals, so your answers show which of these risks you are most exposed to. *Using the readiness assessment in practice* explains how to run it. The guide supplied with the assessment, *Why AI initiatives fail and what to do about it*, gives the full research and sources for each mode.

### Select: before anything is built

**FM1. Wrong problem or unrealistic expectations (Moderate).** Leaders misframe the problem or overestimate what AI can do, so the model optimises the wrong thing or tackles a problem that did not need AI. In a RAND interview study of 65 practitioners, the most common root cause named was that business leaders misunderstood how to set the project's goal. The views are mostly engineers', and the authors say that this may overstate the leaders' part.

*What helps:* the business owner and technical team agree the problem, the success measure and the feasibility before building. *First step:* require a one-page problem statement, with a success metric and a feasibility check, before any pilot is funded.

**FM2. Leadership and incentive failures (Strong).** Sponsorship is weak or moves on, and priorities change every few months, so initiatives are dropped before they deliver. An interview study of 25 experts calls top management support crucial, a systematic review found it in 8 of 13 studies, and RAND interviewees described leaders switching priorities every few weeks or months. This evidence mostly concerns perceived success factors, not a measured cause.

*What helps:* visible, sustained commitment from a named owner, and a team committed to one problem for at least a year. *First step:* name an accountable executive for each priority initiative, with a minimum 12-month commitment.

**FM3. Data not available or fit for the use case (Strong).** The data is missing, poor, unlabelled or locked in silos, and this is found late, after the investment. This is among the best-supported modes: in RAND's interviews, 30 of 50 industry interviewees described persistent data quality problems. A survey of Microsoft staff working on AI and machine learning ranked data availability and management as the top challenge for many respondents regardless of experience.

*What helps:* check availability and fitness of data for each use case before committing, and invest early in pipelines and ownership. *First step:* run a data-readiness check (availability, quality, access, sensitivity) for the top three use cases before funding them.

### Build and pilot

**FM4. Skills and expertise gap (Strong).** Nobody can judge what AI can and cannot do, or build and run it well. A systematic review of 13 studies found competencies among the most frequent factors (8 studies). A healthcare review found workforce education and training a barrier in 27 studies, though that review is specific to its sector.

*What helps:* build AI literacy among the people who make investment decisions, secure delivery expertise in-house or through partners, and hire for potential. *First step:* train the leaders who decide on AI investment, and confirm who provides technical expertise for each initiative.

**FM5. Budget too low or cost escalates at scale (Moderate).** Pilots are under-funded, or run costs, licences and support grow until the business case is no longer sound. A small interview study found that insufficient resources lead to premature termination. S&P Global's survey of more than 1,000 enterprises found that cost was becoming a concern.

*What helps:* estimate the full cost to scale (run, licence, support, change) before committing, and track it against actual spend. *First step:* add a cost-to-scale estimate to every pilot approval, and review licences and run costs quarterly.

**FM6. Unreliable outputs and weak evaluation (Emerging).** Outputs are not checked against quality criteria, so errors, invented content or silent degradation reach users. A survey of AI agents in production (306 respondents, 20 case studies) reports reliability as the top development challenge. A field experiment found that AI-supported recommendations rated more persuasive even when the analysis was wrong. Only one source counts directly, and it is a preprint, so this is a plausible, widely felt risk with thin direct evidence.

*What helps:* evaluation-driven development (building and changing a system by testing it against set quality checks), with test sets drawn from real use, review by domain experts and re-evaluation whenever the model changes. *First step:* define quality criteria and a test set with domain experts for each tool before rollout.

### Pilot to production, go-live and operate

**FM7. No route to production (Moderate).** Pilots work, but there is no infrastructure, ownership or operating model to take them live and keep them supported. RAND interviewees said that inadequate infrastructure for data and deployment increases the likelihood of failure. A study of 12 practitioner interviews found that dependable infrastructure is required for production. The organisational half (a production owner, funding after the pilot, an operating model) rests on one small interview study, and one study found that deployment issues were challenges but not failure factors. The hospital case is a success story written by its developers, so it shows what was needed, not what happens without it.

*What helps:* treat pilots as phased deployments, with a production owner, funding and operating requirements agreed before they start. *First step:* introduce a pilot-to-production gate, so no pilot starts without success criteria, a production owner and funding.

**FM8. Risk, regulatory and security controls absent (Moderate).** AI goes live without risk assessment, access controls or regulatory review, leading to late blocks, incidents or data leaking through unsanctioned tools. A healthcare review found liability and regulatory barriers in 37 articles. A breach-cost report found that 13% of organisations reporting a security incident involving an AI model or application, 97% of which lacked proper AI access controls. The healthcare finding is sector-specific, and the breach figure was read through secondary coverage.

*What helps:* governance first, with proportionate risk assessment, access controls and supplier due diligence built into delivery. *First step:* set up a proportionate step to assess AI risk, and an inventory of AI tools and the data they can reach.

**FM9. Workflow and context misfit (Moderate).** AI is added to unchanged workflows, or cannot reach the context users need, so it adds work instead of removing it. McKinsey's survey found high performers nearly three times as likely to have fundamentally redesigned individual workflows. In a field study of radiology departments in three hospitals, the tool gave an opinion on every case. Radiologists therefore spent extra time even on simple ones, and one called it "just another step for me to do".

*What helps:* redesign the workflow around AI and embed it in the tools people already use. *First step:* map the target workflow end to end before rollout, and decide what AI and people each do at every step.

**FM10. User resistance and miscalibrated trust (Strong).** Staff do not adopt the tool, resist it as a threat, or trust its outputs without checking. A systematic review describes resistance to change as a primary barrier, and a healthcare review found trust concerns in 25 studies. In the radiology study only one of three departments consistently used the AI results, though attitudes were positive, so the non-use came from opacity and time pressure, not hostility. In a randomised experiment with 758 consultants, on a task outside the AI's strengths those using AI were correct less often (60.0% and 70.6%) than those without it (84.5%). The authors read this as over-reliance. That finding rests on one experiment, one company and one task.

*What helps:* put most effort into people and process, with training, change management and clear rules for when outputs must be checked. *First step:* run a structured change plan with champions, and publish guidance on when a person must check AI outputs.

**FM12. Agentic actions unsafe or unreliable (Emerging).** Agents, which are AI systems that choose and carry out steps themselves, take unintended or irreversible actions, with broad access, no audit trail and no tested way to stop them. No source reviewed states this directly. A survey of agent security says that agents' internal states are implicit and that security needs auditing of complex execution. A production survey reports that organisations deliberately constrain agent autonomy. Treat this as a plausible risk to manage, not an evidenced one.

*What helps:* constrain autonomy and access, keep people in the loop, log what agents do and test the kill switch (a way to stop an agent at once). *First step:* take stock of agentic features in use, including those inside supplier tools, and set explicit human-approval boundaries.

### Scale

**FM11. Value not defined or evidenced (Emerging).** Nobody can show what AI delivered, so funding is withdrawn, or tools and licences run on without review. BCG's survey found that 74% of companies had not shown tangible value from AI. That measures how many have not shown value, not why.

*What helps:* measure outcome quality and business value against a baseline before scaling. *First step:* set a baseline and success metric for each initiative, and report against it before any scale-up decision.

## Where the sources differ

The sources agree on the broad picture, but they differ on several questions, and the disagreements are as useful to know as the agreement:

- **Technology or people first?** BCG says that most roadblocks are people, organisation and process, whereas vendor guidance is largely about platforms and architecture. One expert study suggests that both are right at different stages. Organisational factors rank highest early on, and technology becomes more prominent during implementation.
- **Is the value broad or narrow?** The McKinsey and BCG figures in the short answer point in different directions, but the surveys define value differently, so neither proves things have or have not improved.
- **Individual gains versus company results.** McKinsey (2026) reports that 80% of respondents say that AI has improved their own productivity, yet only 37% report any positive EBIT contribution. The gap between personal and enterprise benefit is one of the most consistent findings, and it may reflect measurement as much as results.
- **Redesign or improve?** The consultancies stress redesigning workflows, yet the audit found that 28 of 32 bodies with deployed AI aimed to improve existing services rather than redesign them.
- **Cutting costs or creating value?** Whether they redesign or improve, most of the sources are concerned with existing work, but commentary on companies seen as succeeding with AI stresses new value instead. Marr (2026) profiles five of them: Duolingo, Salesforce, Klarna, Harvey and Adobe. He argues that what sets them apart is using AI to create new products, services and business models rather than to cut costs or add AI to existing services. Duolingo, for example, doubled its number of language courses in a single year. These are illustrative profiles chosen by a commentator, with few measured outcomes. Three of the five companies also sell AI products themselves. The profiles therefore show what success can look like rather than what causes it.
- **Leading firms report more risk.** McKinsey's high performers report more negative consequences, such as intellectual property and regulatory problems, but they also mitigate more of them. McKinsey reads this as a result of deploying more.
- **The same tool helps people unequally.** In the one measured study, the gains were concentrated among less experienced and lower-skilled agents, while the most experienced agents saw little or no gain.

## What the big technology vendors say

Microsoft, AWS and Google all call for building foundations first, which is sensible advice and also advice that sells cloud services. Treat their views as shaped by what they sell. Microsoft frames adoption as strategy, plan, ready, govern, secure and manage, and advises starting from business problems and running internal proofs of concept. AWS frames it as four repeating stages (envision, align, launch, scale) and says, without offering evidence, that foundational capabilities decide success or failure. Google's DevOps Research and Assessment (DORA) programme says that AI amplifies what an organisation already does well or badly, so returns depend on foundations such as data, platforms and a clear AI policy. Google's return on investment (ROI) survey reports that 74% of executives see a return on at least one generative AI use case, but this comes from a question about when they expect a return.

## Generative and agentic AI

Most of the evidence above concerns AI in general. Evidence specific to generative and agentic AI is thinner, and three points stand out:

- **One measured study, on generative AI.** An assistant for about 5,200 customer-support agents raised issues resolved per hour by about 14% on average in the working paper, and about 15% in the published journal version. It was safer by design: it only suggested, a person decided, and no suggestion was shown when data was thin. The authors say that real-world benefit may depend on organisational investment, skills and process change, which the study did not test.
- **Agents are early, and controls lag.** McKinsey (2025) reports that 23% of respondents scaling an agentic system somewhere, and no more than 10% in any single function. BCG's 2026 report says that 42% of companies expect agents to act autonomously by 2030, but only 5% have the relevant controls. It reports that roughly three times the agent value where controls are in place enterprise-wide. The projections are expectations, not results, and the control finding is an association from self-reported data.
- **No source shows what makes generative or agentic AI succeed differently from AI in general,** apart from the design choices in the one measured study.

## What the evidence cannot tell you

The questions the evidence leaves open matter as much as the answers it gives. It cannot tell you:

- Whether any single practice, such as leadership engagement or data quality, causes better results. The sources show practices that go together with success, not practices that bring it about.
- How long benefits last, or what AI costs against what it returns, across organisations.
- What works for smaller organisations. Few of the samples focus on them.
- What to do first. The sources agree on the list but give little guidance on the order.
- How likely any failure is. The most-quoted failure rates, such as "80% of AI projects fail", trace back to estimates of uncertain origin, so this chapter does not repeat them.

## How the evidence was gathered

This chapter draws on two reviews. The first read thirteen documents from ten sources, chosen for their standing and different viewpoints, and extracted each finding with a word-for-word quotation and its location. A script checked every quotation and number against the source text, and the figures were also checked by hand. The second was a rapid review of 25 sources, scored with the rule above. Sources that give only indirect support are cited but score nothing.

Four limits matter when you apply the findings:

- **Mostly self-reported and observational.** Only one source measures an outcome against a baseline, and one is a randomised experiment. None follows organisations over time to see which practices came before success.
- **Commercial interest.** The consultancies and vendors sell AI advice, so their agreement is not proof. The research reviews draw on much of the same earlier literature, so their agreement is less independent than the count suggests.
- **Reading and access.** AI agents did the extraction, and a fuller human check is outstanding. A few sources were read in part only (an abstract, a public summary, or secondary coverage). The one measured study was read in its working-paper version, so its figures may change.
- **Not covered.** Agentic AI evidence is scarce, and the sources are mostly large organisations in a few countries. Year-on-year comparisons may not be like for like, because the McKinsey and BCG methods changed between editions.

## How this connects to the rest of the guide

The eight practices line up with the parts of the framework that the rest of the guide covers, starting with strategy in the *AI Strategy* chapter. The author made this mapping after the reviews, so it is indicative.

| Practice | Where it sits in the guide |
|---|---|
| Business problem and value; senior leaders own it; measure the value | Strategy and leadership; AI portfolio and value |
| Get the data right | Data foundation |
| Build skills and time to learn | People and culture; *AI Literacy*; *AI Adoption and Change Management* |
| Governance and responsible AI early | Governance, risk and responsible AI |
| Start small and scale; redesign the work | Process and operations; project lifecycle |

## References

Amazon Web Services. (n.d.). *AWS Cloud Adoption Framework for artificial intelligence, machine learning, and generative AI*. https://docs.aws.amazon.com/whitepapers/latest/aws-caf-for-ai/aws-caf-for-ai.html

Amershi, S., Begel, A., Bird, C., DeLine, R., Gall, H., Kamar, E., Nagappan, N., Nushi, B., & Zimmermann, T. (2019). Software engineering for machine learning: A case study. In *2019 IEEE/ACM 41st International Conference on Software Engineering: Software Engineering in Practice (ICSE-SEIP)* (pp. 291-300). IEEE. https://doi.org/10.1109/ICSE-SEIP.2019.00042

Boston Consulting Group. (2024). *Where's the value in AI?* https://web-assets.bcg.com/a5/37/be4ddf26420e95aa7107a35aae8d/bcg-wheres-the-value-in-ai.pdf

Boston Consulting Group. (2025, September). *The widening AI value gap: Build for the future 2025*. https://media-publications.bcg.com/The-Widening-AI-Value-Gap-Sept-2025.pdf

Boston Consulting Group. (2026). *The Applied AI Index 2026: The formula for agentic AI value*. https://www.bcg.com/publications/2026/the-formula-for-agentic-ai-value

Brynjolfsson, E., Li, D., & Raymond, L. R. (2023). *Generative AI at work* (NBER Working Paper No. 31161). National Bureau of Economic Research. https://www.nber.org/papers/w31161

Brynjolfsson, E., Li, D., & Raymond, L. R. (2025). Generative AI at work. *The Quarterly Journal of Economics, 140*(2), 889-942. https://doi.org/10.1093/qje/qjae044

Dell'Acqua, F., McFowland, E., III, Mollick, E., Lifshitz, H., Kellogg, K. C., Rajendran, S., Krayer, L., Candelon, F., & Lakhani, K. R. (2026). Navigating the jagged technological frontier: Field experimental evidence of the effects of artificial intelligence on knowledge worker productivity and quality. *Organization Science, 37*(2), 403-423. https://doi.org/10.1287/orsc.2025.21838

Google. (2025). *2025 DORA AI capabilities model*. https://dora.dev/ai/capabilities-model/report/ https://services.google.com/fh/files/misc/2025_dora_ai_capabilities_model.pdf

Google Cloud. (2025, September). *The ROI of AI 2025: How agents are unlocking the next wave of AI-driven business value*. https://services.google.com/fh/files/misc/google_cloud_roi_of_ai_2025.pdf

Google Cloud. (2026). *AI agent trends 2026*. https://cloud.google.com/resources/content/ai-agent-trends-2026

Hamm, P., & Klesel, M. (2021). Success factors for the adoption of artificial intelligence in organizations: A literature review. In *AMCIS 2021 proceedings*. Association for Information Systems. https://aisel.aisnet.org/amcis2021/art_intel_sem_tech_intelligent_systems/art_intel_sem_tech_intelligent_systems/10

Kerr, M., Ellis, E., Prentice, T. H., Dabestani, R., Solaimani, S., Choudhury, A., & Bakhshi, N. (2022). Exploration and prioritization of critical success factors in adoption of artificial intelligence: A mixed-methods study. *International Journal of Business Information Systems*. https://doi.org/10.1504/IJBIS.2022.10053346

Lebovitz, S., Lifshitz-Assaf, H., & Levina, N. (2022). To engage or not to engage with AI for critical judgments: How professionals deal with opacity when using AI for medical diagnosis. *Organization Science, 33*(1), 126-148. https://doi.org/10.1287/orsc.2021.1549

Marr, B. (2026, August 12). *5 companies winning with AI and what they are doing differently*. Bernard Marr & Co. https://bernardmarr.com/5-companies-winning-with-ai-and-what-they-are-doing-differently/

McKinsey & Company. (n.d.). *The state of AI*. https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai

McKinsey & Company. (2026, August). *The state of AI in 2026: On the road to ROI*. https://www.mckinsey.com/~/media/mckinsey/business%20functions/quantumblack/our%20insights/the%20state%20of%20ai/the-state-of-ai-in-2026-on-the-road-to-roi-aug-2026.pdf

Microsoft. (n.d.-a). *AI adoption*. Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/strategy

Microsoft. (n.d.-b). *AI agent adoption guidance for organizations*. Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai-agents/

Microsoft. (n.d.-c). *Architecture and governance for AI*. Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/ready

Microsoft. (n.d.-d). *Govern AI*. Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/govern

Microsoft. (n.d.-e). *Plan for AI adoption*. Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/plan

National Audit Office. (2024, March). *Use of artificial intelligence in government* (HC 612). https://www.nao.org.uk/wp-content/uploads/2024/03/use-of-artificial-intelligence-in-government.pdf

Romeo, E., & Lacko, J. (2026). Adoption and integration of AI in organizations: A systematic review of challenges and drivers towards future directions of research. *Kybernetes, 55*(3), 1286-1307. https://doi.org/10.1108/K-07-2024-2002

Ryseff, J., De Bruhl, B. F., & Newberry, S. J. (2024). *The root causes of failure for artificial intelligence projects and how they can succeed* (Research Report RRA2680-1). RAND Corporation. https://www.rand.org/pubs/research_reports/RRA2680-1.html

Sendak, M. P., Ratliff, W., Sarro, D., Alderton, E., Futoma, J., Gao, M., Nichols, M., Revoir, M., Yashar, F., Miller, C., Kester, K., Sandhu, S., Corey, K., Brajer, N., Tan, C., Lin, A., Brown, T., Engelbosch, S., Anstrom, K., ... O'Brien, C. (2020). Real-world integration of a sepsis deep learning technology into routine clinical care: Implementation study. *JMIR Medical Informatics, 8*(7), Article e15182. https://doi.org/10.2196/15182

Gartner. (2026). *2026 hype cycle for agentic AI*. https://www.gartner.com/en/articles/hype-cycle-for-agentic-ai

Stanford Institute for Human-Centered Artificial Intelligence. (2026). *The 2026 AI Index report*. https://hai.stanford.edu/ai-index/2026-ai-index-report

Wooldridge, M., Asaro, P., Flek, L., Gurevych, I., Hooker, S., Neff, G., Norvig, P., Perrault, R., Rahwan, I., Shorey, S., Walsh, T., & Zettlemoyer, L. (2026). *AI goes mainstream: The scaling era and the rise of generative AI. The One Hundred Year Study on Artificial Intelligence (AI100) 2026 study panel report*. Stanford University. https://ai100.stanford.edu/reports/2026-report
