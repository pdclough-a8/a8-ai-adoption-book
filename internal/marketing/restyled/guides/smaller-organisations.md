---
title: "AI Adoption for Smaller Organisations"
section: guide
order: 5
summary: "A streamlined version of the framework for smaller organisations: the activities and documents that matter most."
status: in-review
owner: Paul Clough
updated: 2026-11-18
---

# AI Adoption for Smaller Organisations
### A streamlined version of the full framework - the activities and documents that matter most, without the enterprise-scale processes

---

## 1. Purpose and scope

The rest of this guide covers every part of the framework; this chapter shows a lighter way to apply it. A smaller organisation still needs to adopt AI safely, so the question is how much of the framework it needs in order to start. This chapter answers that question. It keeps the full framework's shape: direction, readiness, people, adoption, ethics, compliance and oversight, delivered through a lightweight project process. It reduces the enterprise-scale committees, certifications and formal documents to their essentials. The roles in *Governance on a page* and the records in *Templates: draft AI management documents* both have small versions that fit here. Simplification depends on the use and not on the size of the organisation. A large organisation that is new to AI can also use the five documents as a first step.

The chapter is written for organisations with no dedicated data or AI team, no budget for certification, and no large-scale or high-stakes AI use. Typically they run a handful of AI systems at most, mostly bought rather than built. Many such organisations were taking up AI quickly as of 2026. A British Chambers of Commerce survey of mostly small and medium-sized UK firms found 54% using AI, up from 25% two years earlier, mostly through generic tools such as chatbots and writing assistants (British Chambers of Commerce, 2026).

It works best alongside the *Blueprint* (Appendix B), which lists the full framework's activities and marks those worth doing first as "Start here". The activities in this chapter sit within that set, so the rest of the Blueprint shows what to add as you grow.

**The one-sentence version:** one page of direction, one accountable person, one register of what you use, one policy on how to use it, and a simple check before anything goes live. Done consistently, this works better than an elaborate framework followed unevenly.

---

## 2. The seven areas, scaled down

Scaling down does not mean dropping parts of the framework. Each of its seven areas still applies to a smaller organisation, in a lighter form, and the table sets the full version beside the streamlined one.

| Area | Full framework | Streamlined version |
|---|---|---|
| **Direction** | Formal AI strategy, use-case portfolio matrix, build/buy/partner policy | A one-page vision note: why you're using AI, which 2-3 problems you will apply it to first, and what's explicitly off-limits for now |
| **Readiness** | Eight-pillar scored assessment with a failure-mode risk view | The same readiness assessment, done informally by one person rather than as a full evidence-based exercise: do we have the data, do we have anyone who can own this, do we have a tool that already does this safely - if any answer is no, fix that first |
| **People** | Tiered literacy programme, training-needs analysis | One short briefing for everyone, plus a one-page acceptable-use policy - the single highest-value, lowest-cost item in the whole framework |
| **Adoption** | Operating model design, Kotter + ADKAR (two well-known change-management models), peer-champion network | One nominated champion, plain communication about what's changing and why, and a genuine invitation for people to say if something isn't working |
| **Ethics** | Ethics review board, formal impact assessments, protected-characteristic bias testing | A short list of principles (3-5 sentences) and one plain question before anything launches: *would we be comfortable explaining this decision to the person it affects?* |
| **Compliance** | A programme to follow ISO 42001 (the AI management system standard) or the NIST AI RMF (the US AI Risk Management Framework), full conformity assessment | An AI inventory (a spreadsheet is fine), a risk-tier check against the EU AI Act's four tiers (unacceptable, high, limited and minimal risk; a benchmark if you have no EU connection), and a check on whether a data protection impact assessment (DPIA, a structured check of the risks to people) is needed where personal data is involved |
| **Oversight** | Steering committee, three lines of defence, formal risk appetite statement | One named accountable owner and a one-page risk log, reviewed quarterly |

---

## 3. The essential documents - five documents

In practice, the streamlined areas come down to five documents. Start with these, and use them rather than file them, because a document kept in a folder protects no one. Most of them replace a larger part of the full framework.

1. **A one-page AI vision note**, setting out why you are using AI, for what (2-3 priority use cases), what is out of scope and who is accountable. It replaces the full strategy in the *AI Strategy* chapter.
2. **An acceptable-use policy**, saying in plain language and on one page what can and can't go into AI tools. It replaces the tiered literacy programme in the *AI Literacy* chapter.
3. **An AI inventory**, listing every AI tool or system in use, who owns it, what it's used for and whether it touches personal data. Start this before your first pilot, not after your third.
4. **A short set of AI principles**, made up of 3-5 plain statements, for example "a human reviews any decision that affects someone's job, money, or legal rights". It replaces the principles and ethics review board of the *AI Ethics* chapter.
5. **A one-page risk log**, with one row per AI system recording what could go wrong, how likely it is, what you're doing about it and who owns it. It replaces the formal risk register and risk appetite statement in the *AI Governance* chapter.

Other records are needed only when the situation that calls for them arises. These include a supplier check before buying an AI tool, a short impact note for a use that affects people, a check on whether a data protection impact assessment is needed where personal data is involved, a training record once staff are briefed, and an incident log once something goes wrong. The *Templates* chapter marks which of its templates a smaller organisation needs. Further formal records are needed only on the route towards ISO/IEC 42001 described in Section 6.1.

---

## 4. The simplified project process

With the documents in place, a small pilot needs three stages rather than the five in the *AI Project Lifecycle* chapter: plan, build and test, and use and monitor.

**Plan** is where you define the problem, check that the data exists and is usable, name one accountable person, and decide up front what "success" looks like and what would make you stop.

**Build and test** depends on how the tool arrives. When buying, configure the tool and test it on real but low-stakes examples before anyone relies on it; when building, check the acceptable-use policy and principles against what you are doing. In both cases, test with the people who will use it, not just whoever chose it.

**Use and monitor** starts by going live with a small group if you can. Check in after two weeks, then monthly, asking whether it does what you expected, whether anyone has raised a concern and whether the risk log needs updating. A decommissioning plan can wait, but record what data the tool can access, so that switching it off later brings no surprises.

Figure {{FIG:delivery-lifecycle-full}} (page {{FIGPAGE:delivery-lifecycle-full}}) in *Scaling AI: operating model, portfolio and cost* sets out the functions involved in delivering an AI system, and describes how a small team, or squad, can build and prove a pilot and then hand it over. In a small organisation one person may hold several of those functions.

---

## 5. What you can safely skip for now

Simplification depends on the use and not on the size of the organisation. A small organisation that runs a system making high-stakes decisions about people needs the stronger controls in the full framework, whatever its headcount or budget. The items below assume lower-stakes uses.

Keeping the framework small also means knowing what to leave out. The items below are **not needed** at this scale, each for a stated reason, so revisit them only when one of the triggers in Section 6 applies.

- ISO/IEC 42001 certification and a formal NIST AI Risk Management Framework (AI RMF) programme are useful reference points, but not requirements, until you're managing AI risk at real scale.
- A dedicated AI steering committee can wait until you have several concurrent AI projects; until then, one accountable owner with occasional leadership sign-off covers it.
- Formal sign-off gates with named evidence at every stage are unnecessary when a single "would we be comfortable explaining this" check before launch does the same job at this scale.
- A tiered literacy programme with role-specific tracks is more than most small teams need, because the acceptable-use policy plus one briefing covers them.
- Protected-characteristic bias testing and a formal ethics impact assessment can wait. A sense-check on fairness is still worth doing, but the full methodology based on Information Commissioner's Office (ICO, the UK data protection regulator) guidance is proportionate to higher-stakes decisions than most small-organisation use cases involve.

---

## 6. When to move to the full framework

The streamlined version is sized for a small, low-stakes use of AI, so it needs to grow when that use does. It stops being enough when any of these becomes true.

- You have more than 3-4 AI systems live at once, or any single system makes high-stakes decisions about people (employment, credit, legal rights).
- You're processing special-category personal data (more sensitive data, such as health or ethnicity) through AI, or operating across multiple jurisdictions.
- An investor, regulator, customer, or partner asks for formal evidence of your AI governance.
- You're building your own models rather than configuring third-party tools.
- The one-person-accountable model stops working well, with decisions being made without anyone actually reviewing them.


### 6.1 A route towards ISO/IEC 42001

ISO/IEC 42001 certification is not needed at this scale (Section 5), but a customer, insurer or procurement team may still ask for it. If one does, the five essential documents are a good start. The table shows what each one already covers in the standard and the small addition that closes the gap.

| Your document | What it covers in ISO/IEC 42001 | Small addition |
|---|---|---|
| One-page vision note | Context and objectives (clauses 4.1 and 6.2), part of the scope (4.3) | Add the scope: which systems and activities are covered, your role (using, building or both), and who has an interest (customers, staff, regulators). Make the 2-3 objectives measurable |
| Acceptable-use policy | Responsible use (controls A.9.2 to A.9.4), awareness (7.3) | Combine with your principles into one short **AI policy**, approved by the leader and reviewed each year (5.2, A.2.2 to A.2.4) |
| AI inventory | Resources and the inventory (A.4), the basis for risk assessment (6.1.2) | Add owner, intended use, data used, supplier, risk tier and review date |
| AI principles | Objectives for responsible use (A.9.3, A.6.1.2) | Include them in the AI policy |
| One-page risk log | Risk assessment and treatment results (6.1.2, 6.1.3, 8.2, 8.3) | Add your risk criteria (what counts as high), who accepted any remaining risk, and the date |

Five more small records complete the set, and *Templates: draft AI management documents* has a draft of each:

1. an impact note per system (6.1.4, 8.4, A.5);
2. a supplier check (A.10.3);
3. a route for raising concerns (A.3.3);
4. a quarterly review note with corrective actions (9.3, 10.1 and 10.2);
5. training and document control records (7.2, 7.5).

Internal audit (9.2) need not mean a separate function either: an annual check by someone who did not do the work, with a note of findings, captures its spirit. Certification requires meeting every clause and is decided by a certification body, so this is a route towards readiness, not a shortcut.

---

## 7. Practical checklist


1. Write the one-page AI vision note before starting anything.
2. Publish the acceptable-use policy before anyone uses a public AI tool with company data.
3. Start the AI inventory with your very first tool, not retrospectively.
4. Agree 3-5 AI principles with whoever leads the organisation, and actually use them as a check before launch.
5. Name one accountable owner - a real person, not "the team." (See *Governance on a page* for how the roles combine in a small organisation.)
6. Run every new AI use case through the EU AI Act's four risk tiers, in writing, even informally. If you are UK-only with no EU connection this is a benchmark, not a legal duty (see *Regulation at a glance for UK organisations*).
7. Screen each use of personal data for high risk to people, as AI uses often are. Where the processing is likely to result in a high risk, a DPIA is a legal obligation whatever the size of the organisation.
8. Pilot small, check in at two weeks then monthly, and keep the risk log current.
9. Revisit Section 6 each time you consider a new AI use case - you usually reach the trigger to scale up without noticing it.

---

## Worked examples

The approach is easiest to see in practice. The four examples below are fictional composites written to show the method, not published case studies. Each names its form of AI using the Adopt, Enable and Build categories from *Finding and shortlisting AI use cases*.

### A 50-person accounting firm

**Situation:** partners want staff to draft client letters and summarise long documents faster, and some staff already use free chatbots.

**Form of AI:** Adopt, an assistant licensed for the whole firm.

**First 90 days:**
1. Write the acceptable-use policy: no client data in any tool the firm has not approved.
2. Start the AI inventory with the licensed assistant and any tools staff admit to using.
3. Brief everyone once, then pilot with ten volunteers for a month.
4. Review at two weeks and monthly.

**Main risk and control:** client confidential data leaking into unapproved tools. The control is the policy plus a licence that keeps data out of model training, checked using the vendor questions in *Deploying and using AI you did not build*.

**Evidence to keep:** the signed-off policy, the register, the list of briefing attendees and the monthly review notes.

### A manufacturing SME

**Situation:** a manufacturer of parts with 120 employees has a quality system that already includes a vision-inspection feature, and the supplier has added a prediction option for machine downtime.

**Form of AI:** Enable, a feature inside software already in use.

**First 90 days:**
1. Add the feature to the register, with the supplier named as owner of the model and a site manager as owner of the use.
2. Run the one-page risk log on it, covering what happens if a prediction is wrong.
3. Test on last year's records before anyone relies on it.
4. Run it alongside the existing manual checks for a set period.

**Main risk and control:** staff over-trusting a prediction and skipping a physical check. The control is a rule that the manual check stays until the test results justify removing it.

**Evidence to keep:** the test results, the decision to switch off the manual check (with who agreed it) and the log of missed or false alerts.

### A charity

**Situation:** a small charity wants to use an assistant to draft funding bids and summarise case notes.

**Form of AI:** Adopt, an assistant on a licence at the charity tier.

**First 90 days:**
1. Write the one-page vision note: bids first, case notes explicitly off-limits until a DPIA is done.
2. Write the acceptable-use policy, naming beneficiary data as never allowed in.
3. Nominate one champion among the fundraising staff and keep the register.
4. Agree three principles, including that a person checks every bid before it is sent.

**Main risk and control:** sensitive information about beneficiaries entering a tool. The control is the off-limits line in the vision note, repeated in the policy and the briefing, with a DPIA before any change to it.

**Evidence to keep:** the vision note, the DPIA when one exists, and a note of any concern raised and how it was resolved.

### A housing association

**Situation:** an association with 8,000 homes wants a chatbot to answer routine repair and rent queries on its website.

**Form of AI:** Enable, a chatbot feature from its existing customer system, with a plan to review whether a bespoke build is ever justified.

**First 90 days:**
1. Complete the risk-tier check and screen for a DPIA. The assistant handles tenants' personal data and may meet vulnerable people in urgent situations, so a DPIA is likely to be needed, and this use deserves stronger controls than a simple route suggests.
2. Write principles that include a clear route to a person at any point.
3. Test with staff from the contact centre, then with a small group of tenants.
4. Set the two-week and monthly checks, tracking complaints and hand-offs.

**Main risk and control:** a tenant with an urgent safety or vulnerability issue getting stuck with the bot. The control is automatic escalation for named keywords and a human check of a sample of conversations each week.

**Evidence to keep:** the DPIA, the test results, the notes from the sample reviews and the escalation log.

### Comparing the four

Set side by side, the four examples start in different places because their main risks differ.

| Example | Form of AI | First step | Main risk |
|---|---|---|---|
| Accounting firm | Adopt | Acceptable-use policy | Client data in unapproved tools |
| Manufacturing SME | Enable | Register entry and risk log | Over-trust in predictions |
| Charity | Adopt | Vision note with off-limits line | Beneficiary data entering a tool |
| Housing association | Enable | Risk-tier check and DPIA | Urgent cases stuck with the bot |

For the role names and decision rights behind these examples, see *Governance on a page*.

---

## 8. References

British Chambers of Commerce. (2026, March). *Powering productivity: AI and the future of UK work*. https://www.britishchambers.org.uk/wp-content/uploads/2026/03/Powering-Productivity-AI-and-the-Future-of-UK-Work_FINAL.pdf

Information Commissioner's Office. (n.d.). *AI and data protection risk toolkit*. https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/ai-and-data-protection-risk-toolkit/
