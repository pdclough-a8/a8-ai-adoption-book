---
title: "Templates: draft AI management documents"
section: guide
order: 6
summary: "Draft starting points for the records an AI management system needs: scope, policy, register, risk log, impact note, supplier check and more. For review and editing."
status: in-review
owner: Paul Clough
updated: 2026-11-18
---

# Templates: draft AI management documents
### Starting points

---

## How to use these templates

Once owners are named, they need records to own. The templates in this chapter give a structure to the records that a well-run AI programme keeps and that ISO/IEC 42001 expects, with clause and control numbers shown so that each can be traced back to the standard. They are **drafts for review and editing**, not approved policy, and they scale in both directions: smaller organisations can use short versions, and larger ones can extend them.

**Where to start.** If you already have a register or policy, compare it with the template and add only what is missing. You can ignore the ISO/IEC 42001 clause references unless you are working to the standard.

Completed documents are not the goal in themselves. A policy nobody follows, or a register left to go stale, adds paperwork without reducing risk, so use the templates as prompts for real decisions and keep them up to date.

Each template becomes a working document through the same four steps:

1. Copy the template into your own document or spreadsheet.
2. Replace everything in [square brackets], and delete anything that does not apply.
3. Give it an owner, version, date and review date (template 12, the document control block), and have the approver sign it off. *Governance on a page* shows who typically owns and approves each document.
4. **Where a template touches the law** (for example statements about legal compliance, data protection or sector rules), have a legal expert and your data protection officer review it before approval. Do not state in a policy that you comply with something you cannot show.

The table below lists the twelve templates with their ISO/IEC 42001 references and shows which ones a small organisation needs. *AI Adoption for Smaller Organisations* (Section 6.1) then shows how they build on that chapter's five essential documents.

| Template | Used for | ISO/IEC 42001 | Needed by a small organisation? |
|---|---|---|---|
| 1. Scope and context statement | Defining what your AI governance covers | 4.1 to 4.3 | Yes, as a few lines in the vision note |
| 2. AI policy | Setting direction, commitments and principles | 5.2, A.2 | Yes |
| 3. Acceptable-use policy | What staff may do with AI tools | A.9 | Yes |
| 4. AI inventory | Knowing what AI you use | A.4, 6.1.2 | Yes |
| 5. AI risk log | Recording and treating risk | 6.1, 8.2, 8.3 | Yes |
| 6. AI impact note | Assessing effects on people | 6.1.4, 8.4, A.5 | Yes, short |
| 7. Supplier check | Assessing AI you buy | A.10.3 | Yes |
| 8. Route for raising concerns | Letting anyone raise a problem | A.3.3 | Yes |
| 9. Incident log | Recording and learning from incidents | A.8.4 | Yes |
| 10. Review note and corrective actions | Management review and improvement | 9.3, 10.1, 10.2 | Yes, quarterly |
| 11. Training and competence record | Evidence of competence | 7.2 | Short |
| 12. Document control block | Keeping records current | 7.5 | Yes |

---

## Typical documents and what they extend

The actions in the earlier chapters produce a set of documents. Organisations that run AI at scale usually keep them to show how AI is governed, and can produce them on request. Some are kept once for the whole organisation and others for each system. Most are existing documents adapted for AI, and a few, such as the model card, are largely new. The table shows what each records and the existing document that it extends. The last column shows the project gate (G1 to G4, defined in *AI Project Lifecycle*) at which each document is normally checked, and Section 4.3 of that chapter sets out the evidence needed at each gate. The twelve templates that follow cover the ones a smaller organisation needs first.

| Document | What it records | Extends | Checked at |
|---|---|---|---|
| **AI principles** | The guiding ethical principles that the organisation adopts for AI | Corporate values and code of conduct | Organisation-wide, reviewed at G4 |
| **AI policy** | The organisation's commitments and rules for AI, owned by top management. Larger organisations may issue the staff rules as a separate acceptable-use policy | Information security, data protection and IT acceptable-use policies | Organisation-wide, reviewed at G4 |
| **AI inventory** | Every built, bought and embedded AI system, with an owner, its data and its risk tier | Asset register and record of processing | G1 adds the system; G3 updates it |
| **Risk appetite statement and risk register** | How much risk the organisation accepts, and the risks for each system with owners | Enterprise risk appetite and risk register | G1 sets the tier; G4 reviews |
| **Training and competence record** | Who has been trained in what, and when | Existing training records | G3 (readiness) |
| **Exception register** | Each approved departure from a policy or control, with the reason, the compensating control, the approver and an expiry date | Existing policy exception or risk acceptance process | Any gate; checked at G2, G3 and G4 |
| **Traceability matrix** | Each requirement linked to the evidence that satisfies it | Requirements traceability in delivery | G2 |
| **Risk classification** | The system's risk tier, for example under the EU AI Act, with the reasons | Existing risk rating, with EU AI Act tiers added | G1 |
| **Record of processing activities (RoPA)** | For each processing activity that involves personal data: the purposes, data categories, recipients, transfers, retention and security measures (UK GDPR Article 30). A new or changed AI system adds or updates an entry, supplied by the AI team and kept by the data protection officer | Existing RoPA | G1 adds the entry; G3 updates it |
| **Data protection impact assessment (DPIA)** | The risks to people from processing personal data, and how they are reduced | Existing DPIA process | G1, updated at G3 |
| **AI impact assessment** | Wider harms to people, society and the environment, including harms with no legal trigger | DPIA and equality impact assessment | G1, updated at G2 and G3 |
| **Supplier assessment** | Suppliers' answers on data use, security testing, notice of model changes and exit | Third-party risk review | G1 for bought AI, and when terms change |
| **Data card** | The source, owner, licence or lawful basis, sensitivity, known gaps and permitted uses of each dataset used to train, ground or evaluate a system | Data catalogue entry and record of processing | G1 started, G2 complete |
| **Model card** | Intended use, data, performance and known limitations | Largely new; sits beside the design document | G2 |
| **Evaluation report** | Results against the eval set and the pass marks | Test report, with AI-specific methods | G2, repeated at G3 and on change |
| **Security assessment** | The threat model, security testing and red-team findings, with fixes | Security testing and threat modelling | G2, updated at G3 |
| **Go/no-go report** | The evidence against the agreed criteria, the decision, and who accepted the residual risk | Release approval | G3 |
| **Monitoring and assurance reports** | Drift, bias, accuracy, incidents and the log of human overrides | Service monitoring and audit reports | G4 |
| **Incident log and corrective actions** | What went wrong, how serious it was, who was told and what changed, with a post-incident review for serious incidents | IT and security incident log | G4, and as incidents occur |
| **Closure record** | Retirement of the system, deletion of data and lessons learned | Project closure and asset retirement | Decommissioning |

---

## 1. AI scope and context statement

**Purpose:** state what your AI governance covers and why. **Owner:** [accountable executive]. **Review:** yearly, or when your use of AI changes.

| Item | Your entry |
|---|---|
| Organisation | [name] |
| Purpose of our AI use | [for example: improve internal productivity, support customer service] |
| AI systems and activities in scope | [all AI tools and systems listed in the AI inventory, whether bought, built or embedded in other software] |
| Out of scope | [for example: personal use outside work] |
| Our role(s) | [user of third-party AI / provider of AI to customers / builder of our own models] |
| External issues that affect us | [laws and regulators that may apply, to be confirmed by a legal expert; customer and contract requirements; sector rules; market and reputation] |
| Internal issues that affect us | [skills, culture, data quality, budget, existing policies] |
| Does climate or environmental impact matter for us? | [yes / no, and why] |

**Interested parties and what they expect**

| Party | What they expect of our AI use | How we hear from them |
|---|---|---|
| [Customers] | [for example: confidentiality, fair treatment, disclosure of AI use] | [account reviews, complaints] |
| [Staff] | [clear rules, training, job security] | [team meetings] |
| [Regulators] | [compliance with applicable law] | [guidance, correspondence] |
| [People affected by our AI decisions] | [fairness, an explanation, a way to challenge] | [feedback channel] |

---

## 2. AI policy (one page)

**Purpose:** a short statement from top management, distinct from the principles (values) and the acceptable-use policy (rules for staff), which it should refer to. **Owner:** [chief executive or equivalent]. **Review:** yearly.

**Purpose and scope.** This policy sets out how [organisation] uses AI responsibly. It applies to [all staff, contractors and AI systems covered by our scope statement].

**Our commitments**
- We use AI to [state the purpose, for example: help our people do better work and serve customers well].
- We use AI responsibly, in line with the principles below.
- We aim to meet the legal, regulatory and contractual requirements that apply to us [confirmed with legal advice], and we keep a record of how.
- We manage the risks of AI, including to the people it affects, and we review those risks regularly.
- We keep people accountable. A named person owns every AI system, and no one can pass responsibility for a decision to a tool.
- We are open about our use of AI where people are affected or would reasonably expect to be told.
- We keep improving how we govern AI.

**Our principles**
1. **A human is accountable.** A named person is responsible for each AI system and for what we send, publish or act on.
2. **Fair.** We look for and reduce unfair bias, and we do not use AI in ways that unfairly disadvantage people.
3. **Transparent.** We can explain how and why we use AI, and people can ask us.
4. **Safe and secure.** We test before we rely on a system, monitor it afterwards, and protect it.
5. **Private.** We protect personal and confidential data, and use it only for proper purposes.

**Roles.** [Accountable executive] owns this policy. [AI owner or lead] runs the register and risk log. Managers make sure their teams follow it. Everyone verifies AI outputs before relying on them and raises concerns.

**Related documents.** Acceptable-use policy; AI inventory; risk log; route for raising concerns.

**Approval.** Approved by [name, role] on [date]. Next review [date].

---

## 3. Acceptable-use policy (one page)

**Purpose:** plain rules for staff on AI tools. **Owner:** [AI owner]. **Review:** every six months while tools change quickly. Adapt to your tools and risks; have your data protection officer or a legal expert check the data rules. The *AI Literacy* chapter (Section 3.3) treats the policy as a low-cost literacy tool.

**Approved tools.** You may use only these AI tools for work: [list, with what each is approved for]. To request a new tool, contact [person or team].

**Never put these into an AI tool unless the tool is approved for it**
- personal data about customers, staff or other individuals [and special category data (more sensitive personal data, such as health, ethnicity or religion) in any case without specific approval];
- confidential or commercially sensitive information, including client information;
- passwords, keys, and security details;
- anything you do not have the right to share, including third-party copyrighted material.

**Always**
- check AI output before you send, publish or act on it, especially facts, figures, quotes and references;
- remember that you are accountable for what you send or act on, not the tool;
- tell people when they are dealing with AI, or when AI materially helped produce work, where [our policy or the law] requires it or they would reasonably expect it;
- keep records as required by [policy].

**Never**
- use AI to make or support a decision about a person's job, pay, credit, health or legal rights without [approval and human review];
- use unapproved or personal accounts for work;
- try to bypass the safeguards of a tool.

**If something goes wrong or looks wrong,** tell [name or route] straight away. See the route for raising concerns.

**Breaches** may be handled under [disciplinary or contractual processes].

---

## 4. AI inventory

**Purpose:** list every AI system and tool in use, bought, built or embedded in other software. **Owner:** [AI owner]. **Review:** update on any change; check completeness quarterly. Start before your first pilot.

| Column | What to record |
|---|---|
| ID | [AI-001] |
| System or tool | [name and version] |
| Supplier | [vendor, or "built in-house"] |
| Owner | [named person] |
| Purpose and intended use | [what it is for, and what it is not for] |
| Users | [who uses it] |
| Data used | [personal data? special category? confidential? source] |
| Type | [predictive / generative / agentic] |
| Our role | [user / provider / other] |
| Risk tier | [your internal tier; EU AI Act tier if relevant, confirmed by a legal expert] |
| Impact note | [date and link] |
| Key risks and controls | [short summary, link to risk log] |
| Status | [pilot / live / retired] |
| Next review | [date] |

---

## 5. AI risk log

**Purpose:** record each system's risks, how you will treat them, and who accepted the risk that remains. **Owner:** [AI owner]. **Review:** quarterly at least, and on any system change.

**Risk criteria (set them once, then approve them):** score **likelihood** from 1 (rare) to 5 (almost certain) and **severity** of harm from 1 (minor) to 5 (severe). Judge both from the point of view of the people affected as well as the organisation. **Rating = likelihood x severity.** [Suggested: 1 to 6 low, 7 to 14 medium, 15 or more high. Adjust to your appetite.] High risks need action before use.

**Treatment options, in order of preference:** avoid (do not do it), reduce by design, control in operation (review, limits, monitoring), prepare to respond (incident process, fallback, switch-off).

| Column | What to record |
|---|---|
| ID | [R-001] |
| System | [ID from register] |
| Risk | [what could go wrong] |
| Cause and who is affected | [short] |
| Likelihood, severity, rating | [e.g. 3, 4, 12 medium] |
| Treatment | [avoid / reduce / control / respond, and the action] |
| Action owner and date | [name, date] |
| Residual risk | [rating after treatment] |
| Accepted by | [name and date; required for anything not low] |
| Review date and status | [date, open / closed] |

**Exceptions.** Where a system cannot yet meet a policy or control, record the exception in the risk log or in a separate exception register. Note the requirement that is not met, the reason, the compensating control, the approver and an expiry date, usually no more than [six months] ahead. An exception does not renew automatically. At expiry it is either closed, because the control is now in place, or re-approved by a fresh decision. An expired exception that is still in use is treated as an incident (template 9).

---

## 6. AI impact note (about a page per system)

**Purpose:** think through who could be affected before and after you use a system. A data protection impact assessment (DPIA) may be legally required if personal data is involved: [confirm with your data protection officer or a legal expert]. **Owner:** [system owner]. **Review:** when the system, its data or its use changes materially.

| Question | Your answer |
|---|---|
| System, author, date | [ ] |
| What is the system for, and what is the intended use? | [ ] |
| Who could be affected? (users, people the output is about, groups at greater risk, wider society) | [ ] |
| What are the benefits? | [ ] |
| What could go wrong, including foreseeable misuse? (harm to individuals, groups, society, the environment) | [ ] |
| Is there a risk of unfair bias? How have we checked? | [ ] |
| What personal or sensitive data is involved? Is a DPIA needed? | [yes / no, link, confirmed by DPO or legal expert] |
| Where does a human check or decide, and can they challenge or override? | [ ] |
| What controls reduce the risks, and what remains? | [ ] |
| Have affected people or their representatives been consulted? | [ ] |
| Decision and approver | [go / no-go / go with conditions; name; date] |
| When will we reassess? | [date or trigger] |

---

## 7. Supplier check (for AI you buy or use)

**Purpose:** assess a supplier before you commit and record who accepted any remaining risk. Complete for each supplier; repeat when terms or models change. *Deploying and using AI you did not build* (Section 4) explains the questions.

| Question | Supplier answer | Risk and decision |
|---|---|---|
| Is our data used to train your models? Can we opt out, and is the opt-out retroactive (does it cover data already used)? | [ ] | [ ] |
| Who can see our prompts and outputs, and how long are they kept? | [ ] | [ ] |
| Where is data processed, and who are the sub-processors (other suppliers that handle the data for the vendor)? What transfer mechanisms apply? | [ ] | [ ] |
| What certifications do you hold (for example ISO/IEC 42001, ISO/IEC 27001)? | [ ] | [ ] |
| Can we see testing and bias results, and a model card or equivalent covering intended use and limitations? | [ ] | [ ] |
| Who is liable for intellectual property claims over outputs? Do you offer indemnities? | [ ] | [ ] |
| How are we told about model updates, deprecations and material changes? | [ ] | [ ] |
| What is your incident notification commitment? | [ ] | [ ] |
| What audit rights do we have, and what happens to our data if we leave? | [ ] | [ ] |
| What do your liability limits cover when AI output causes harm? | [ ] | [ ] |

Have a legal expert review contract terms.

---

## 8. Route for raising concerns

**Purpose:** let anyone, inside or outside the organisation, raise a concern about an AI system. Publish it where people will see it.

> **If you are worried about how we use AI, tell us.** You can raise a concern about an AI system, an output, or how it is being used, by contacting [named person or role] at [email or form]. You can do this anonymously by [route]. We will acknowledge your concern within [number] working days, tell you who is looking into it, and let you know the outcome where we can. We do not tolerate retaliation against anyone who raises a concern in good faith. Serious concerns go to [senior person] and, where required, to [regulator or customer].

---

## 9. AI incident log

**Purpose:** record what happened, what you did, and what you learned. Review it in management review.

| Date | System | What happened | Impact (who, how serious) | Immediate action | Told whom (customers, regulator, staff) | Cause | Lesson and follow-up | Owner | Closed |
|---|---|---|---|---|---|---|---|---|---|
| [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |

Some incidents must be reported to a regulator or affected people within set times. [Confirm which apply to you with a legal expert.]

**Severity scale (suggested).** A shared scale means that the response is proportionate and that different people rate the same incident in the same way. Adjust the wording and the times to your organisation.

| Level | Meaning | Example | Suggested response |
|---|---|---|---|
| 1 (high) | Serious harm to people, a legal breach or wide exposure of data | An assistant discloses personal data; an automated decision harms a customer | Switch off or restrict the system at once. Tell the senior owner immediately. Decide within [24 hours] whether the regulator or affected people must be told |
| 2 (medium) | Limited harm, or a control that failed but was contained | Wrong outputs reach some customers and are corrected | Contain within [one working day]. Identify the cause within [ten working days] |
| 3 (low) | No harm, or a near miss | A guardrail blocked an unsafe output | Log it and review it at the next monthly check |

**Post-incident review.** For levels 1 and 2, hold a short review within [ten working days]. The system owner, the people who responded and an independent reviewer attend. The review records the timeline, the cause, what worked and what did not, and corrective actions, each with an owner and a due date. The actions go into the corrective action log in template 10. The review examines the system and the process and does not assign blame, so that people report incidents early.

---

## 10. Review note and corrective actions

**Purpose:** record that leadership reviewed AI governance and acted on its findings. **Frequency:** quarterly for small organisations; at least yearly, with a fuller review, for larger ones.

**Review note**

| Item | Your entry |
|---|---|
| Date and attendees | [ ] |
| Changes to the register since last review | [new, changed, retired systems] |
| Risk log: high risks and overdue items | [ ] |
| Incidents and concerns raised | [ ] |
| Findings from checks or audits | [ ] |
| Changes in laws, regulator guidance, customers or technology | [ ] |
| Progress against AI objectives and measures | [ ] |
| Decisions | [ ] |
| Actions (owner, due date) | [ ] |

**Corrective action log**

| Problem found | Cause | Action | Owner | Due | Done | Did it work? |
|---|---|---|---|---|---|---|
| [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |

For a small organisation, have someone who did not do the work check the register, risk log and decisions once a year and note what they found.

---

## 11. Training and competence record

**Purpose:** evidence that people can do their AI-related roles. Keep it simple.

| Person and role | Training or briefing | Date | Evidence (certificate, attendance, assessment) | Next due |
|---|---|---|---|---|
| [ ] | [for example: AI briefing, acceptable-use policy, role-specific training] | [ ] | [ ] | [ ] |

---

## 12. Document control block

Put this block at the top of every controlled document.

| Field | Entry |
|---|---|
| Title | [ ] |
| Owner | [named person] |
| Version and date | [v0.1, date] |
| Approved by and date | [ ] |
| Next review | [date] |
| Location | [where the current version is kept] |
| Access | [who can view and who can edit] |
| Retention | [how long to keep it, with any legal retention requirement confirmed] |

Keep older versions, show what changed, and make sure people use the current one.
