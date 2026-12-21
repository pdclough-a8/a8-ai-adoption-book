---
title: "AI Adoption and Change Management"
section: briefing
order: 4
node: adoption
summary: "Why people and process outweigh technology: operating models, Kotter and ADKAR, and closing the pilot-to-production gap."
status: in-review
owner: Paul Clough
updated: 2026-11-18
---

# AI Adoption and Change Management
### The operating model and change discipline that turns AI capability into AI value - closing the "70%" gap

---

**Where to start.** If you have no AI team or pilot yet, Section 3.2 sets out the structures to choose between before your first hire, and Section 6 is a checklist of what to plan before you start. If you already run AI, go to Section 4.5 (adoption measures) and Section 5 (closing the pilot-to-production gap).

## 1. Purpose and scope

This chapter covers how people and processes change when AI is introduced. Strategy sets direction, governance assigns decision rights, and compliance establishes applicable duties. None of those alone ensures that a system becomes a useful part of everyday work. The research in Section 2.2 supports treating adoption and change as planned work alongside technical delivery.

The chapter explains why adoption and change management is a discipline separate from strategy, readiness and literacy, and how the structure of AI delivery, which is one part of the **AI operating model**, decides whether business, technology and control functions work together. It then shows how the two most established change frameworks apply to AI, Kotter for organisational momentum and ADKAR for individual adoption, and how to close the pilot-to-production gap in practice.

---

## 2. What is AI adoption and change management? Core concepts

**AI adoption and change management** is the discipline of converting deployed AI capability into changed human behaviour at scale. It answers a question that no other chapter addresses directly: *the system works and is available, so why isn't anyone using it, or why are they using it badly?*

### 2.1 Why this needs to be its own discipline, not a subsection of Strategy or Literacy

Strategy and literacy sit close to adoption, but neither covers it. Strategy answers *where are we going and why*, and literacy answers *do people have the skills* (see the *AI Strategy* chapter, Section 2.1), but neither asks whether people will change how they work. Skills are necessary but not sufficient. McCarthy Holdings' rollout of its AI platform (Section 5.3) succeeded because of a structured, multi-channel change effort added to a tool that already worked, not because employees became AI-literate overnight. AI adoption and change management therefore answers a third question, *will behaviour actually change, and will it last*, with its own evidence base and practices.

### 2.2 The evidence base: BCG's 10-20-70 rule

How much weight does the people side deserve? BCG's frequently cited heuristic, drawn from its research across enterprise AI implementations, suggests that successful adoption depends roughly 10% on algorithms and models, 20% on technology and data infrastructure, and **70% on people and process**. Here people and process mean organisational change, workflow redesign and culture. It is a rule of thumb from consultancy research, not a scientific law. Even so, most organisations invest in almost the reverse, spending heavily on the model and the platform and minimally on people. BCG also reports that a **full-stack investment in people, process, and governance, structured as a responsible-AI implementation, roughly triples the odds of capturing full AI benefit** compared with a technology-only rollout, a self-reported survey finding to treat as indicative.

McKinsey's "Rewired" framework (Lamarre et al., 2026) points the same way, treating two of its six core capabilities, **operating model** and **adoption and scaling**, as distinct from talent, technology, and data.

---

## 3. How AI delivery is organised

### 3.1 The part of the operating model covered here

The AI operating model, as *Scaling AI: operating model, portfolio and cost* defines it, is how an organisation runs AI day to day. It is made up of extensions to the processes the organisation already has, and it is reviewed as the organisation learns. This chapter covers one part of it, the organisation of AI delivery teams, which answers the question: *how are AI delivery teams organised, and how do they connect to the rest of the business?* This part is distinct from talent, which asks whether we have the skills, and from governance, which asks who is accountable for risk. It covers the reporting lines, decision rights and working patterns that decide whether AI work reaches the business or stalls in a data science team that never talks to its users.

### 3.2 The three common structures

Three structures are common: a centralised centre of excellence (CoE), AI specialists embedded in business units, and hub-and-spoke, in which a central hub sets standards while spoke teams in the units deliver. Mature organisations most often choose hub-and-spoke, and *Scaling AI: operating model, portfolio and cost* compares the strengths and risks of all three alongside two further patterns. No single structure suits every organisation, but the choice must be **deliberate and documented**, not a default from wherever the first AI hire happened to sit.

### 3.3 Why this causes failure at the handoff to the business

The structure matters because AI delivery sits where business, data, and technology functions meet, with real structural tensions: different reporting lines, incentives, and vocabularies. Without a deliberate delivery structure, the most common failure is not technical: a data science team builds good work that never reaches the business, because no one owns the final step into a workflow. Unlike the technology gap (machine learning operations, or MLOps, which is the work of keeping a model running reliably after launch, and integration) that the *AI Readiness* chapter assesses under Technology & Infrastructure, this is an organisational design problem that infrastructure investment alone does not fix.

---

## 4. Change management specific to AI adoption

### 4.1 Two levels, two frameworks

Change management operates at two levels, and conflating them is a common mistake. The two frameworks below are worth knowing, not required.

The first is **organisational momentum**: do leaders have a plan to build urgency, coalition and sustained direction? This is the territory of **Kotter's 8-Step Process for Leading Change** (Kotter, *Leading Change*, 1996; refined through *Accelerate*, 2014, and *CHANGE*, 2021). Its steps are to create urgency, build a guiding coalition, form a strategic vision, enlist a volunteer army, enable action by removing barriers, generate short-term wins, sustain acceleration, and institute the change into the culture. Kotter's model is top-down and answers "what must the organisation do?"

The second is **individual adoption**: does each person or group actually move through the change? Here the reference point is the **Prosci ADKAR Model** (Hiatt, 2003), whose elements are Awareness (why is this needed), Desire (choosing to participate), Knowledge (how to change), Ability (practising the new skill) and Reinforcement (sustaining it and preventing backsliding). ADKAR answers "what must each individual go through?" It is of particular relevance to AI because Prosci's guidance confirms that it applies to continuous, iterative change. The elements are sequential but not linear, and as AI capabilities evolve, people need renewed support rather than a one-time push.

In practice, use Kotter to structure the programme (the leadership sequence, the narrative, the sustained momentum) and ADKAR to diagnose and support specific individuals or teams within it (where is a group stuck: awareness, desire, knowledge, or ability?). Neither model alone suffices at scale; most organisations doing this well run both, whether or not they name them.

### 4.2 Peer learning as the dominant channel - a specific, evidenced point

One BCG finding shows how much learning happens outside formal courses: **69% of employees cite colleagues as their primary channel for acquiring AI skills.** Formal training helps, but skills accelerate when capable colleagues are visible, accessible, and seen modelling effective use. Internal champion networks and peer success stories are therefore not a "nice to have". They complement formal training, and the two work best together: training builds competence, and peers build confidence and sustained use. The figure is self-reported, and it does not show that formal training matters less.

Line managers matter as much as champions. They turn AI capability into day-to-day practice: they translate organisational objectives into team routines, reinforce expectations, support experimentation, spot barriers and help teams build AI into normal working. Equip them to coach their teams, include AI practices in team objectives and discussions, and collect adoption feedback from staff.

### 4.3 Calibrated trust - a distinct failure mode from either extreme

AI adoption fails in two opposite ways, and formal training alone fixes neither. With **undertrust**, employees ignore or override valid AI outputs, so the investment delivers no value. With **overtrust**, they act on AI outputs without appropriate scrutiny, including when the output is wrong.

Well-calibrated trust, which means relying on AI judgement where it is reliable and applying human oversight where it is not, is the individual-level expression of the responsible-AI principles in the *AI Governance* chapter and *AI Ethics*. Change management must build this calibration through structured practice and feedback, since trust will not settle at the right level on its own. *Human-centred AI adoption* covers how the design of the system can support it.

### 4.4 Safe-to-fail experimentation as a leading indicator

Organisations that sanction only fully de-risked, pre-approved AI initiatives move too slowly and miss the learning from cheap, early failure. A culture of small, visible, safe-to-fail pilots, where a failed pilot is information rather than a reason to stop, is not poor discipline. It signals how quickly an organisation will find and scale high-value use cases.

### 4.5 Measuring adoption, and the human side of change

Measure use as the share of eligible staff active each week or month and how many return after the first few weeks. Where use is required, user counts alone say little about value, so examine the quality and outcomes of use. Sampling may be appropriate for quality assurance of low-risk work, but it does not provide human involvement in unchecked decisions. Retain individual review wherever law, risk or the agreed process requires it; model confidence alone is not a sufficient routing criterion.

Change also affects roles. Consult the people whose work will change early, say plainly what happens to any time that AI frees, and plan for entry-level roles, since routine work is often where junior staff learn. Evidence on jobs is early and mixed. A review for the London School of Economics found that involving workers in how AI is designed improves outcomes (Thomas et al., 2026). *Human-centred AI adoption* covers this in more detail.

The table summarises the common challenges and a practical step for each.

| Challenge | Practical step |
|---|---|
| The tool is deployed but not used | Name a handover owner, and run a change effort alongside the build |
| The AI does not fit the workflow | Watch people work and map the journey before choosing the use case |
| Resistance, and trust that is too low or too high | Give structured practice and feedback, show sources and uncertainty, and use ADKAR to find where people are stuck |
| Training alone does not change behaviour | Invest in visible peer champions (Section 4.2) |
| Required use hides the value | Look at the depth and quality of use, not only the number of users |
| Fear about roles | Consult early, say what happens to freed time, and plan for entry-level roles |

---

## 5. Closing the pilot-to-production gap

### 5.1 Why pilots stall

The gap between "a model that works in a demo" and "a model in production, integrated with business systems, and still working 18 months later" is the most commonly reported failure pattern in enterprise AI, and it is rarely a modelling problem. It typically combines three factors. The first is a delivery structure (Section 3) that leaves no one owning the handoff from data science to business use. The second is a technology and MLOps gap (see the *AI Project Lifecycle* chapter, Section 3.2, on the build stage's independent testing and validation requirements). The third is a change management gap (Sections 4.1-4.4), where the tool is deployed but no one changes how they work.

### 5.2 McKinsey's "adoption and scaling" practices

If those are the causes, what does closing the gap involve? McKinsey's Rewired framework treats adoption and scaling as active work, not something that happens passively after deployment. **Sustaining adoption** means deliberate reinforcement after go-live, not just a launch event. **Designing solutions for scale and reuse** means building a use case so the next one can reuse its components, such as data pipelines, evaluation frameworks and patterns, instead of starting from scratch. The "AI Portfolio & Value" pillar in the *AI Readiness* chapter covers the diagnostic side of this. **Tracking impact rigorously** means defining and measuring success, so the organisation can tell a scaled success from a stalled pilot that is merely continuing to run. Finally, **planning for midstream adjustment** treats the rollout plan as something that will change as real usage data comes in, not a fixed plan executed rigidly to the end.

### 5.3 A concrete example from 2026

What does this look like when it is done well? McCarthy Holdings' 2026 rollout of an enterprise AI platform (150+ projects, 16 US offices) shows several of these practices together. Leadership set a public adoption target (70% within three months) and reached 90% within 30 days. Four practices lay behind this: role-based change support; multi-channel training (peer workshops, leadership communications, regional virtual sessions, field-specific presentations); transparent communication that addressed job-security concerns directly; and a change dashboard at portfolio level that gave leadership visibility across concurrent AI initiatives. The result held: 85% sustained monthly usage six months on, not a fading launch spike.

---

## 6. Practical checklist

The checklist below is a set of prompts for judgement. Working through it improves the chances of successful adoption but does not guarantee it.

1. **Choose a structure for AI delivery deliberately** (centre of excellence, embedded, or hub-and-spoke) and document why - don't let it default to wherever the first AI hire happened to sit.
2. **Name an owner for the handoff to the business** - the step from a working AI system to changed business behaviour - separately from whoever owns the technical build.
3. **Run Kotter and ADKAR together, not instead of each other** - Kotter for the leadership sequence and sustained momentum, ADKAR to diagnose exactly where a specific team or individual is stuck.
4. **Invest in visible peer champions alongside formal training** - the two complement each other. Treat internal success stories and accessible, competent colleagues as an adoption channel, matching the evidence that most people say they learn AI skills from colleagues.
5. **Build calibrated trust deliberately** - structured practice and feedback on when to trust AI output and when to apply scrutiny, rather than assuming that employees will find the right balance unprompted.
6. **Protect safe-to-fail experimentation** - treat a failed small pilot as information, not a reason to halt broader AI adoption.
7. **Define success metrics and reuse mechanisms before scaling**, not after - a use case that can't be measured or reused is much more likely to stall at proof-of-concept.
8. **Set a public adoption target and measure sustained use and changed ways of working, not use in the first week after launch** - the real test, per the McCarthy Holdings example, is whether use is still high months later and whether work has changed.
9. **Cross-reference this chapter with the *AI Governance* chapter and *AI Compliance*** - change management for AI still needs to operate within the risk, oversight, and documentation practices they cover. Adoption speed is not a reason to bypass them.
10. **Equip line managers to coach their teams on AI use** - give them guidance, put AI practices into team objectives and discussions, and use their feedback to see where adoption is stalling.

---

## 7. References

Boston Consulting Group. (2025, September). *The widening AI value gap*. https://media-publications.bcg.com/The-Widening-AI-Value-Gap-Sept-2025.pdf

Kotter Inc. (n.d.). *The 8-step process for leading change*. https://www.kotterinc.com/methodology/8-steps/

Lamarre, E., Smaje, K., Levin, R., Singla, A., & Sukharevsky, A. (2026). *Rewired: McKinsey's playbook on how leading companies win with technology and AI* (2nd ed.). Wiley. https://www.wiley.com/en-us/Rewired:+McKinsey's+Playbook+on+How+Leading+Companies+Win+with+Technology+and+AI,+2nd+Edition-p-9781394381913

McKinsey & Company. (n.d.). *A "Rewired" framework for the era of gen AI*. https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/rewiring-for-the-era-of-gen-ai

Prosci. (n.d.). *McCarthy Holdings achieves 90% AI adoption with Prosci*. https://www.prosci.com/resources/success-stories/mccarthy-building-companies-achieves-90-ai-adoption-with-prosci

Prosci. (n.d.). *The ADKAR model*. https://www.prosci.com/methodology/adkar

Thomas, C., Dorobantu, C., Ostmann, F., Margetts, H., Clark, R., Meyer, G., & Uppal, A. (2026). *State of AI and society: AI's impacts on the quality of work*. London School of Economics and Political Science. https://doi.org/10.21953/researchonline.lse.ac.uk.00140959
