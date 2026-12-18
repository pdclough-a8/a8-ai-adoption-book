---
title: "Human-centred AI adoption"
section: guide
order: 20
summary: "How to start AI adoption with the people who will use it: user research, turning user needs into use cases, designing the human and AI interaction, testing on real work, and including those affected."
status: in-review
owner: Paul Clough
updated: 2026-11-18
---

# Human-centred AI adoption
### Starting with the people who will use it

---

**Where to start.** If AI is not yet in use, the same methods apply to the task as it is done today. Established readers can go to "Testing with real users", "Designing the human and AI interaction" and "How AI changes work".

Human-centred adoption means finding out how people do the work before deciding what AI should do in it. Where the *AI Adoption and Change Management* chapter deals with changing behaviour around a system, this guide starts earlier. It covers why to start with users, how to research them, how to turn what is learned into use cases, how to design the interaction between person and system, how to test it on real work, and what AI does to the work itself. It is written for the people who sponsor and shape AI use cases. The AI Playbook for the UK Government names user needs as a first-order concern (Cabinet Office, 2025). *Crosswalk: AI Playbook for the UK Government*, the appendix that maps this book to the Playbook, lists user research as a practice that the rest of this book does not describe. This guide fills that gap.

## Why start with users

The evidence in *Why AI adoption succeeds and fails* shows the same thing twice. The first is workflow and context misfit (failure mode FM9), where AI is added to a workflow nobody examined. The second is user resistance and miscalibrated trust (FM10), which that chapter rates strong. A field study of radiology departments in three hospitals, described there, shows both (Lebovitz et al., 2022). The tool gave an opinion on every case, which added time even on simple ones. Although attitudes were positive, only one department consistently used its results, because of opacity and time pressure rather than hostility.

Neither problem is a flaw in the model, and both would have shown up in a few hours of watching people work. User research costs little compared with a deployment that nobody uses, and it also tests an assumption that is easy to miss: that AI is the right tool at all. The Playbook says as much, describing user research as a way to confirm whether AI suits the problem, define performance measures, check that outputs are usable, and identify groups a service might exclude (Cabinet Office, 2025).

## Researching users

**Who to talk to.** Start with the people who do the work now, including those who do it differently from the documented process. Add their managers, the people who receive the output, the people who maintain the data, and anyone affected by the result who never touches the tool. Aim for the range of the work rather than the volume: a new starter, an expert, and someone who has already built a workaround each show something different.

**Methods.** No single method is enough, because what people say they do and what they do differ.

| Method | What it shows | Best used |
|---|---|---|
| In-depth interviews | Motivations, pain points, attitudes to risk and trust | Early, to frame the problem |
| Observation and shadowing | The real workflow, interruptions, workarounds | Before choosing a use case |
| Task walkthroughs | Each step, decision and data source for one task, narrated by the person doing it | When mapping a candidate use case |
| Diary studies | Variation across days and cases, and how often a problem occurs | For work that is irregular or spread over time |
| Moderated usability testing | Whether a prototype can be used and understood | Once there is something to try |

The GOV.UK Service Manual describes contextual research as going to where people normally do an activity and watching them, which shows how a service fits into real life, including the workarounds people have built (Government Digital Service, n.d.-a). Diary studies are common practice in user research, though the Service Manual does not list them. Appendix G gives step-by-step guidance for interviews and observation (card 2) and for surveys (card 3).

**What to learn.** Five questions cover most of what a use case needs. What job is the person trying to get done? Where does the task go wrong (time, errors, rework, handoffs)? What workarounds exist, including unapproved AI tools, which signal real need? What does good look like to them, and who judges it? How do they feel about relying on AI, and what would a mistake cost them? The last question shapes how the design calibrates trust (see "Designing the human and AI interaction").

**A short research plan.** A brief plan records the decisions that matter before the research starts.

| Element | Decision to record | Example |
|---|---|---|
| Question | What the research must settle | Where does the time go in preparing a case summary? |
| Participants | Roles, number, range of experience | Six case officers, two team leaders, two recipients |
| Method and duration | One or two methods and the sessions needed | Observation (two hours each), then walkthroughs |
| Consent and care | How people are told, how notes are stored | Informed consent; notes anonymised |
| Output | What the team gets and who decides on it | Problem statements and a journey map, reviewed by the use case owner |

Research on staff is also a change activity, because asking people about their work tells them that something is coming. Say plainly what is being explored and that no decision about their role has been made. In a unionised workplace or where roles may change, involve the relevant representatives early. Research with staff can also raise employment-law and data protection duties, so check these before it starts.

## From user needs to use cases

What users tell you is input to the process in *Finding and shortlisting AI use cases*, mainly at the capture and screening stages. Two outputs turn the research into use cases.

**Problem statements in the user's words.** A problem statement names the person, the task and the difficulty, without naming a solution. "Case officers spend about half of each case reading prior correspondence to find three facts" is a problem statement. "Use a chatbot to summarise correspondence" is a solution, and it closes off options such as better search or a restructured template. Keep the user's own phrases where possible, since they are the best test of whether the eventual tool solves the same problem. The Service Standard makes the same point: focusing on the user's problem rather than a particular solution can reveal unexpected needs (Government Digital Service, n.d.-b).

**Journey maps.** A journey map lays out the steps of the task from trigger to result, with the person's actions, the systems and data used, the handoffs, and the points where it goes wrong. Annotate each step with a decision: leave it unchanged, assist it, or automate it. Mapping the target workflow before rollout is the first step that this book recommends against workflow and context misfit (FM9), and the map shows where a human review step belongs and where it would only add work.

Some problems turn out not to need AI. A form that asks for the wrong thing, or a handoff that loses information, is better fixed directly. Recording that outcome is a result of the research, not a failure of it.

## Designing the human and AI interaction

The research tells you what the person needs, while the design decides how the system and the person share the task. Two public sources offer structured guidance. The first is the 18 guidelines for human-AI interaction from Microsoft researchers (Amershi et al., 2019), grouped by when they apply (at the start, during interaction, when the system is wrong, and over time). The second is the Google People + AI Guidebook (People + AI Research, 2019). The authors of the first say that the guidelines are not intended as a simple checklist, and the same holds here.

**Calibrate trust, which is not the same as maximising it.** The *AI Adoption and Change Management* chapter (Section 4.3) explains calibrated trust (trust that matches how reliable the system really is) and the opposite risks of overtrust and undertrust. The consultants' experiment in *Why AI adoption succeeds and fails* shows the cost of relying too much. In design terms, tell users what the system is good at and where it is weak, in terms of their own tasks, and revisit this once real use has shown where errors occur.

**Show uncertainty and sources.** Where the system can say how confident it is, or point to the document or record behind an answer, users can check quickly and learn when to doubt. An answer with no source forces a choice between blind acceptance and redoing the work.

**Make override and escalation easy.** A person who cannot easily correct, reject or escalate an output will either accept it or stop using the tool. Provide a one-step way to reject or edit, a route to a human decision-maker for people affected by the output, and a way to report errors that someone reads.

**Place the human review step deliberately.** The *AI Governance* chapter (Section 3.5) sets out when human review is meaningful: the reviewer actively checks, has the authority and competence to disagree, and weighs the output against other factors. Design the step to make that possible: give the reviewer the time and information to judge, and test whether a deliberately poor output is caught.

**Avoid an added step on every case.** The radiology example shows the cost of reviewing everything. Where risk differs by case, route by risk: low-risk and high-confidence cases proceed with sampling and monitoring, and the cases that need judgement go to a person. The rules for routing belong in the risk tiers and thresholds (the risk levels, and the limits that decide which route a case takes) described in *Evaluating AI systems: from tests to evals*. An eval is a repeatable, scored test of an AI system.

## Testing with real users

A design is untested until people use it on their own work.

**Prototype early and cheaply.** A prototype can be a mock-up, a scripted assistant or a spreadsheet. Its purpose is to learn whether the design fits the task before the engineering cost is spent.

**Pilot on real tasks.** A pilot on invented examples shows that the tool works, not that it helps. Use live cases and the people who do them, and compare against the baseline measured in the research.

**Observe, do not only survey.** Surveys capture opinion, and the radiology study shows that positive attitudes can coexist with non-use. Watch people use the tool, ask why they skip it when they do, and look at what they edit or reject. These behaviours are a better guide than satisfaction scores.

**Measure adoption and outcome together.** Usage without a better outcome means that the tool is used a lot but is not useful. A better outcome without usage means that it works for only a few people. Track both, along with the time spent on checking, which is often a cost that nobody measures.

**Investigate resistance.** Resistance often points to a real problem: a workflow the design ignored, a risk to the person's accountability, or a fear about the role. Ask what the person is trying to protect by resisting before trying to overcome it. Where the cause is awareness, desire, knowledge or ability, the ADKAR diagnosis (a change model named after those steps plus reinforcement) in the *AI Adoption and Change Management* chapter (Section 4.1) applies, and where it is a design fault the answer is to change the design.

## Inclusion, accessibility and those affected

Include people with different abilities, working patterns and levels of confidence, not only the keen early adopters. Accessible design is part of the standard in government service design, where one point of the Service Standard is making sure that everyone can use the service. Check that the tool works with assistive technology and that its outputs are readable in plain language. Do not assume that people who do not use AI can be served by those who do.

Staff whose roles change need particular care. If a task shrinks, say what happens to the time it frees, whether skills and progression are affected, and who is supporting the transition. Staff who hear nothing on these questions are likely to see a threat. Include these staff in the research and in the design of the new role, rather than informing them afterwards.

Some people are affected without ever using the tool: customers whose cases are triaged by it, applicants whose documents it reads, colleagues downstream of its outputs. Identify them at the start, find a way to hear from them, and give them a route to challenge outcomes. The *AI Ethics* chapter covers fairness, transparency and impact assessment in more depth.

## How AI changes work

Designing around users means looking beyond whether a tool is used to what it does to the work itself. The evidence on this was still early as of 2026, but recent studies agree on the broad picture and on what employers can do about it.

**What has happened so far.** For most organisations, AI has supported existing work rather than replaced the people doing it. The British Chambers of Commerce and the University of Essex surveyed 668 UK businesses, most of them small or medium-sized. They found that 54% were using AI in 2026, up from 35% in 2025 and 25% in 2024 (British Chambers of Commerce, 2026). Most used generic tools such as chatbots and writing assistants, and 95% of the firms using only those tools reported no change in headcount over the previous 12 months. The picture changed where AI went deeper. About one firm in ten had bespoke AI systems built into core work, and 21% of those firms reported a fall in headcount, against 3% of firms using only generic tools. Firms planning to invest in AI training were also more likely to expect headcount to fall, which suggests that training often accompanies restructuring rather than growth. All of these figures are self-reported.

Studies of official records point the same way. In Denmark, adoption surveys could be linked to earnings and hours data. AI chatbots had no measurable effect on either two years after adoption, ruling out effects larger than 2%. Adoption did go with people switching occupations and tasks being reorganised (Humlum & Vestergaard, 2025). Worldwide, the International Labour Organization estimated in 2025 that one worker in four was in an occupation with some exposure to generative AI, rising to 34% in high-income countries. However, only 3.3% of global employment fell into the most exposed category. It stresses that exposure measures potential change to tasks, not job losses, and that augmentation is more likely than automation for most jobs (International Labour Organization, 2025).

**The quality of work moves both ways.** A review of the research from the London School of Economics found that AI's benefits and harms for workers usually arrive through the same channel (Thomas et al., 2026). Monitoring can make physical work safer while weakening privacy and psychological health. Automating tedious tasks removes drudgery but also the respite that it gave from more demanding work. Work intensity tends to rise, because the work that remains is harder and its pace accelerates. Output can rise while the value people draw from their work falls: a sense of achievement can erode, unused skills can be lost, and individual contributions become harder for managers to see and reward. One pattern recurs across the evidence: workers who direct or build AI systems tend to report gains, while those whom the systems direct or monitor tend to report losses.

**Entry-level roles and the talent pipeline.** AI is taking over some of the routine work through which junior staff have traditionally learned. New entrants may therefore miss foundational skills even as their roles shift towards judgement and relationships, while mid-career workers, who have the context to use AI well, appear to benefit most (Thomas et al., 2026). US payroll data show the same pressure. In the August 2026 revision of their study, Brynjolfsson, Chandar and Chen (2026) found no evidence of widespread job displacement across the economy. However, employment of young workers in the most AI-exposed jobs stood 19% below where it would have been had it kept pace with their less-exposed peers. This was mainly because fewer young people were being hired. The authors describe these as early indicators rather than causal estimates. In the UK, entry-level job adverts fell by 24.7% in the year to December 2025, although the British Chambers report notes that higher hiring costs also played a part (British Chambers of Commerce, 2026). An organisation that uses AI in place of entry-level work therefore needs a plan for growing the experienced people it will need later. The effects are uneven across groups too. The LSE review notes that women are more concentrated in administrative and service work, where routine tasks are highly exposed to AI, and that workers already in precarious or closely monitored work are most exposed to the downsides. The ILO index puts 4.7% of women's employment in the most exposed category against 2.4% of men's.

**What employers can do.** One of the clearest findings in the LSE review is that consulting workers about AI improves outcomes for both the workers and the organisation, as does giving them a say in how systems are designed and deployed. This holds even in contested areas such as algorithmic management. Microsoft's 2026 Work Trend Index, a survey of 20,000 people who use AI at work across ten countries, points the same way from the organisation's side (Microsoft, 2026). Organisational factors such as culture, manager support and talent practices showed about twice the association with reported impact that individual mindset and behaviour did. Yet only 26% of respondents said their leaders were clearly and consistently aligned on AI. Where managers visibly used AI themselves, employees reported more value from it and more trust in agents. Respondents ranked quality control of AI output and critical thinking as the skills that matter most, and the most advanced users were more likely to keep some work deliberately free of AI. The survey is self-reported, Microsoft sells the tools it describes, and the report says that its associations are not causal. Even so, its advice matches the rest of the evidence: decide what stays with people, keep core skills in use, and have leaders and managers use AI visibly themselves.

Taken together, the studies suggest four practical steps. Consult the people whose work will change before the design is settled. Give them a say in how the tools are used. Watch for rising intensity and lost learning as well as for productivity. And plan for entry-level roles and the skills pipeline before the routine work that trained them disappears.

## Checklist

This checklist prompts judgement and improves the chances of successful adoption, but does not guarantee it.

- Have we watched people do the work, not only asked them about it?
- Have we spoken to users, recipients, maintainers and the people who are affected but do not use it?
- Is each use case framed as a problem in the user's words, not as a solution?
- Do we know the baseline: time, errors and rework?
- Have we mapped the journey and decided what AI and people each do at every step?
- Is it clear what users can rely on the system for, and where they must check?
- Can a user see sources or uncertainty, override easily and escalate?
- Is human review placed where it adds judgement, and not on every case?
- Have we tested on real tasks, observed use, and measured adoption and outcome together?
- Have we included people with access needs and staff whose roles change?
- Have we consulted the people whose work will change, and planned for work intensity, lost learning and entry-level roles?
- Is there a named person to act on what the research found?

## References

Amershi, S., Weld, D., Vorvoreanu, M., Fourney, A., Nushi, B., Collisson, P., Suh, J., Iqbal, S., Bennett, P. N., Inkpen, K., Teevan, J., Kikin-Gil, R., & Horvitz, E. (2019). Guidelines for human-AI interaction. In *Proceedings of the 2019 CHI Conference on Human Factors in Computing Systems*. ACM. https://doi.org/10.1145/3290605.3300233

British Chambers of Commerce. (2026, March). *Powering productivity: AI and the future of UK work*. https://www.britishchambers.org.uk/wp-content/uploads/2026/03/Powering-Productivity-AI-and-the-Future-of-UK-Work_FINAL.pdf

Brynjolfsson, E., Chandar, B., & Chen, R. (2026). *Canaries in the coal mine? Six facts about the recent employment effects of artificial intelligence* [Working paper, revised August 2026]. Stanford Digital Economy Lab. https://digitaleconomy.stanford.edu/publications/canaries-in-the-coal-mine

Cabinet Office. (2025, February 10). *Artificial intelligence playbook for the UK government*. https://www.gov.uk/government/publications/ai-playbook-for-the-uk-government/artificial-intelligence-playbook-for-the-uk-government-html

Government Digital Service. (n.d.-a). *Contextual research and observation*. In *Service manual*. GOV.UK. https://www.gov.uk/service-manual/user-research/contextual-research-and-observation

Government Digital Service. (n.d.-b). *1. Understand users and their needs*. In *Service standard*. GOV.UK. https://www.gov.uk/service-manual/service-standard/point-1-understand-user-needs

Humlum, A., & Vestergaard, E. (2025). *Large language models, small labor market effects* (NBER Working Paper No. 33777). Becker Friedman Institute, University of Chicago. https://bfi.uchicago.edu/working-paper/large-language-models-small-labor-market-effects/

International Labour Organization. (2025). *Generative AI and jobs: A refined global index of occupational exposure* (ILO Working Paper 140). https://webapps.ilo.org/static/english/intserv/working-papers/wp140/index.html

Lebovitz, S., Lifshitz-Assaf, H., & Levina, N. (2022). To engage or not to engage with AI for critical judgments: How professionals deal with opacity when using AI for medical diagnosis. *Organization Science, 33*(1), 126-148. https://doi.org/10.1287/orsc.2021.1549

Microsoft. (2026, May 5). *2026 Work Trend Index annual report: Agents, human agency, and the opportunity for every organization*. Microsoft WorkLab. https://www.microsoft.com/en-us/worklab/work-trend-index/agents-human-agency-and-the-opportunity-for-every-organization

People + AI Research. (2019). *People + AI guidebook*. Google. https://pair.withgoogle.com/guidebook

Thomas, C., Dorobantu, C., Ostmann, F., Margetts, H., Clark, R., Meyer, G., & Uppal, A. (2026). *State of AI and society: AI's impacts on the quality of work*. London School of Economics and Political Science. https://doi.org/10.21953/researchonline.lse.ac.uk.00140959
