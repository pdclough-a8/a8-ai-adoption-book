---
title: "Governance on a page"
section: guide
order: 4
summary: "Who is accountable for what: the roles, the accountability chain, a RACI for the key documents, who decides at each risk level, and the escalation route."
status: in-review
wide: true
owner: Paul Clough
updated: 2026-11-18
---

# Governance on a page
### Who owns what, who decides, and where concerns go

---

**Where to start.** If you are a small organisation, go to Section 6, "For a smaller organisation". If you already have an AI committee, use Section 2, "The accountability chain", and Section 4, "Who decides: thresholds", to test for gaps.

## A suggested starting point

Ownership is often the weak point in AI governance. Policies exist, but nobody knows who owns them, who can approve a risky use, or where a concern should go. This chapter turns the structures in the *AI Governance* chapter into named roles and decision rights that fit on a single page. Treat it as a **suggested starting point**, renaming or merging roles and agreeing thresholds locally. Whatever the local version looks like, two things should hold: every document and activity needs **one named owner and one clear approver**, and people need to know the route to follow when something goes wrong.

Both of the main references expect this. ISO/IEC 42001 (the international standard for AI management systems) expects top management to assign and communicate roles, responsibilities and authorities (clause 5.3, control A.3.2; these references matter only if you are working to the standard). The UK Government AI Playbook also expects clear governance structures, escalation processes and a senior responsible owner (SRO, the one senior person answerable for the outcome of an AI initiative). Writing the roles down helps meet both.

## 1. The roles

The roles run from the board to everyone who uses AI day to day.

| Role | Who this typically is | What they are accountable for |
|---|---|---|
| **Board / executive sponsor** | The board, or the executive team member who sponsors AI | Setting risk appetite, approving the AI policy, receiving reports, and being told about the highest risks |
| **Accountable executive** | A named senior leader (for example a Chief AI Officer, CTO, Chief Data Officer or Chief Risk Officer taking on AI as an explicit remit) | Overall accountability for how the organisation uses AI; chairs or sponsors the committee; decides the highest-risk cases |
| **AI working group** (sometimes called a steering or governance committee) | A cross-functional group: business, technology, legal, data protection, security, risk | Reviewing proposals and risks, deciding go / no-go (whether work may proceed) for medium and higher risk, reviewing incidents and the management system (the policies, roles and processes that direct AI use) |
| **AI lead** | The day-to-day lead of AI governance (the second line: oversight that sits between the teams doing the work, the first line, and independent assurance, the third line) | Running the register, standards and training; advising teams; reporting to the committee |
| **System owner** | The named person accountable for one AI system | Its purpose, risks, controls, impact assessment, performance and, if needed, switching it off |
| **Delivery lead** | Project, product or technical lead for a system | Doing the work: testing, documentation, controls, monitoring, change |
| **Specialist functions** | Legal, data protection, security, risk, procurement | Advice and sign-off in their area; they are consulted, and do not own the outcome |
| **Assurance / audit** | Internal audit, model assurance or an independent reviewer | Independent checking that the other lines are working; reports to the board or sponsor |
| **Users** | Everyone using or relying on AI | Using it within policy, verifying outputs, and raising concerns |

## 2. The accountability chain

Together the roles form a chain. Accountability runs down it, from the board to the people using AI, while reporting and escalation run up.

1. **Board / executive sponsor** sets appetite and approves the policy.
2. **Accountable executive** is answerable to the board for AI overall.
3. **AI working group** decides on behalf of the accountable executive within agreed thresholds.
4. **AI lead** runs governance day to day and supports the working group.
5. **System owner** is accountable for one system.
6. **Delivery lead** does the work for the system owner.
7. **Users** are accountable for what they send, publish or act on.

**Assurance / audit** sits alongside the chain rather than in it, reporting independently to the board or sponsor so that it can challenge any level.

## 3. Who does what: a RACI for key documents and activities

The roles become concrete when they are set against the documents and activities that governance produces. The table below gives each row a single accountable role, so that every item has an owner. This table is a RACI: for each activity it shows which role is Accountable, Responsible, Consulted and Informed.

<span class="rc a">A</span> **Accountable**: answers for the outcome and approves it (one per row). <span class="rc r">R</span> **Responsible**: does the work. <span class="rc c">C</span> **Consulted**: asked before. <span class="rc i">I</span> **Informed**: told afterwards.

| Activity or document | Sponsor | Accountable exec | Working group | AI lead | System owner | Delivery lead | Specialists | Assurance | Users |
|---|---|---|---|---|---|---|---|---|---|
| AI policy | <span class="rc a">A</span> | <span class="rc r">R</span> | <span class="rc c">C</span> | <span class="rc c">C</span> | <span class="rc i">I</span> | <span class="rc i">I</span> | <span class="rc c">C</span> | <span class="rc i">I</span> | <span class="rc i">I</span> |
| Risk appetite statement | <span class="rc a">A</span> | <span class="rc c">C</span> | <span class="rc c">C</span> | <span class="rc c">C</span> | <span class="rc i">I</span> | <span class="rc i">I</span> | <span class="rc r">R</span> | <span class="rc i">I</span> | <span class="rc i">I</span> |
| AI inventory | <span class="rc i">I</span> | <span class="rc i">I</span> | <span class="rc i">I</span> | <span class="rc a">A</span> | <span class="rc r">R</span> | <span class="rc r">R</span> | <span class="rc c">C</span> | <span class="rc i">I</span> | <span class="rc i">I</span> |
| Risk log for a system | <span class="rc i">I</span> | <span class="rc i">I</span> | <span class="rc i">I</span> | <span class="rc c">C</span> | <span class="rc a">A</span> | <span class="rc r">R</span> | <span class="rc c">C</span> | <span class="rc i">I</span> | <span class="rc i">I</span> |
| Accepting residual risk (at your thresholds) | <span class="rc i">I</span> | <span class="rc i">I</span> | <span class="rc a">A</span> | <span class="rc c">C</span> | <span class="rc r">R</span> | <span class="rc r">R</span> | <span class="rc c">C</span> | <span class="rc i">I</span> | <span class="rc i">I</span> |
| Impact assessment / DPIA for a system | <span class="rc i">I</span> | <span class="rc i">I</span> | <span class="rc i">I</span> | <span class="rc c">C</span> | <span class="rc a">A</span> | <span class="rc r">R</span> | <span class="rc c">C</span> | <span class="rc i">I</span> | <span class="rc i">I</span> |
| Supplier and vendor check | <span class="rc i">I</span> | <span class="rc i">I</span> | <span class="rc i">I</span> | <span class="rc c">C</span> | <span class="rc a">A</span> | <span class="rc c">C</span> | <span class="rc r">R</span> | <span class="rc i">I</span> | <span class="rc i">I</span> |
| Go / no-go at a gate (a point in the project lifecycle where a named group decides whether to proceed) | <span class="rc i">I</span> | <span class="rc i">I</span> | <span class="rc a">A</span> | <span class="rc c">C</span> | <span class="rc r">R</span> | <span class="rc r">R</span> | <span class="rc c">C</span> | <span class="rc c">C</span> | <span class="rc i">I</span> |
| Independent model review | <span class="rc i">I</span> | <span class="rc i">I</span> | <span class="rc i">I</span> | <span class="rc c">C</span> | <span class="rc c">C</span> | <span class="rc c">C</span> | <span class="rc i">I</span> | <span class="rc a">A/R</span> | <span class="rc i">I</span> |
| Acceptable-use policy | <span class="rc i">I</span> | <span class="rc c">C</span> | <span class="rc a">A</span> | <span class="rc r">R</span> | <span class="rc i">I</span> | <span class="rc i">I</span> | <span class="rc c">C</span> | <span class="rc i">I</span> | <span class="rc i">I</span> |
| Training and competence records | <span class="rc i">I</span> | <span class="rc a">A</span> | <span class="rc i">I</span> | <span class="rc r">R</span> | <span class="rc c">C</span> | <span class="rc c">C</span> | <span class="rc c">C</span> | <span class="rc i">I</span> | <span class="rc i">I</span> |
| Handling an AI incident | <span class="rc i">I</span> | <span class="rc i">I</span> | <span class="rc i">I</span> | <span class="rc c">C</span> | <span class="rc a">A</span> | <span class="rc r">R</span> | <span class="rc c">C</span> | <span class="rc i">I</span> | <span class="rc i">I</span> |
| Route for raising concerns | <span class="rc i">I</span> | <span class="rc a">A</span> | <span class="rc i">I</span> | <span class="rc r">R</span> | <span class="rc i">I</span> | <span class="rc i">I</span> | <span class="rc c">C</span> | <span class="rc i">I</span> | <span class="rc i">I</span> |
| Management review and corrective action | <span class="rc i">I</span> | <span class="rc a">A</span> | <span class="rc r">R</span> | <span class="rc c">C</span> | <span class="rc i">I</span> | <span class="rc i">I</span> | <span class="rc c">C</span> | <span class="rc c">C</span> | <span class="rc i">I</span> |
| Internal audit or independent check | <span class="rc a">A</span> | <span class="rc i">I</span> | <span class="rc i">I</span> | <span class="rc c">C</span> | <span class="rc i">I</span> | <span class="rc i">I</span> | <span class="rc i">I</span> | <span class="rc r">R</span> | <span class="rc i">I</span> |
| Switching a system off or restricting it | <span class="rc i">I</span> | <span class="rc i">I</span> | <span class="rc i">I</span> | <span class="rc c">C</span> | <span class="rc a">A</span> | <span class="rc r">R</span> | <span class="rc c">C</span> | <span class="rc i">I</span> | <span class="rc i">I</span> |
| Checking AI output before acting on it | <span class="rc i">I</span> | <span class="rc i">I</span> | <span class="rc i">I</span> | <span class="rc i">I</span> | <span class="rc i">I</span> | <span class="rc i">I</span> | <span class="rc i">I</span> | <span class="rc i">I</span> | <span class="rc a">A/R</span> |

## 4. Who decides: thresholds

Not every decision needs to go to the same people. Matching who decides to the level of risk lets low-risk uses proceed with a light touch while the highest risks reach senior leaders. The examples below are a starting point, so agree your own thresholds against the risk criteria in your risk log (template 5 in *Templates: draft AI management documents*).

| Risk level | Examples | Who decides | Who is told |
|---|---|---|---|
| **Low** | An approved internal tool used within the acceptable-use policy; no personal data; a human checks the output | System owner | AI lead (through the register) |
| **Medium** | Customer-facing; personal or confidential data; a medium rating in the risk log | AI working group | Accountable executive |
| **High** | A high rating; decisions that affect people's jobs, money, health or legal rights; agentic AI taking real-world actions; anything the EU AI Act treats as high-risk | Accountable executive, on the committee's recommendation | Board or sponsor |
| **Unacceptable** | Prohibited uses; risks that cannot be reduced to an acceptable level | Stop. The accountable executive confirms | Board or sponsor |

Decisions at the gates of a project follow a similar logic, using the broad, narrow, broad pattern in the *AI Project Lifecycle* chapter (Section 4.2): a broad group decides whether a project should happen, one accountable technical owner decides at build, and an operational group decides on go-live.

## 5. The escalation route

When something goes wrong, people should not have to work out where to take it.

1. **Anyone** who sees a problem with an AI system tells the **system owner**, or uses the route for raising concerns. They are protected from retaliation.
2. The **system owner** assesses it, acts, and records it in the incident log.
3. If it is serious, unresolved, or above your threshold, it goes to the **AI lead**, then the **AI working group**.
4. A serious or high-risk incident goes to the **accountable executive**, who informs the **board or sponsor** and decides whether regulators, customers or affected people must be told.
5. **Close the loop:** record the outcome and corrective action, and tell the person who raised it.

**Anyone responsible for a system can pause it** if they believe it is causing harm, and should then tell the system owner at once, because switching off is safer than waiting for approval.

## 6. For a smaller organisation

The full set of roles can look like a lot for a small business, but the roles describe responsibilities rather than headcount. In a smaller organisation the same few people hold several of them, and the table shows one way this can work. *AI Adoption for Smaller Organisations* scales down the rest of the framework.

| Role | In a small organisation |
|---|---|
| Board / executive sponsor, accountable executive | The managing director or owner |
| AI working group | The leadership team, in a quarterly review |
| AI lead, system owner | One named person for the whole organisation (and for each tool, if there are only a few) |
| Delivery lead | Whoever sets up and runs the tool |
| Specialists | An external adviser, data protection officer or legal contact |
| Assurance | Someone who did not do the work, once a year |
| Users | Everyone |

The rule from the start of this chapter still holds: one named owner and one approver for each document, written down, with a route to raise a concern.

## 7. Putting it into practice

A page of roles helps only if it stays accurate as people and systems change. These steps prompt judgement and improve the chances of good governance but do not guarantee it.

- Write the owner and approver on every document (see the document control block in *Templates: draft AI management documents*).
- Publish the roles and the escalation route where people will see them.
- Check at each management review that every document still has a current owner, especially after staff changes.
- Treat ownership as more than a tick-box exercise: it works only if people use it.
