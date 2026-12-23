---
title: "Data and model sovereignty"
section: guide
order: 17
summary: "How to tell where AI tools store and process data, whose law can reach it and how much control you have over the model, and how to match tools to data sensitivity, with a dated comparison of common tools."
status: in-review
owner: Paul Clough
updated: 2026-11-18
---

# Data and model sovereignty
### Where your data goes, whose law reaches it, and who controls the model

---

> **Legal content.** This chapter summarises law and guidance as at December 2026, for general information. It is not legal advice and it does not decide whether a law applies to your organisation. Check the primary sources and take legal advice before you rely on it (see the notice at the front of the book).

**Where to start.** If you are just starting, begin with the three-tier table and the account-tier table in the section *Match the tool to the data*. Use only organisational accounts, and ask the vendor the questions in *Questions to ask vendors* before you buy.

Organisations adopting AI tools are often told that their data stays "in the UK" or "in the EU", and that this settles the question. It does not, because where data is stored is only one of the things that decide whose law can reach it and who controls the model that processes it. Written for a UK organisation using commercial AI services, this guide takes the data protection duties in the *AI Regulation: EU & UK Focus* chapter down to the level of individual tools. It separates three ideas that vendors tend to blur, sets out the UK legal frame for personal data sent abroad, and gives a practical way to match each tool to the data it may handle. Vendor statements are dated and will change, so re-check them before relying on them.

## Three ideas, three questions

The word "sovereignty" is used loosely, and it helps to separate three ideas, each of which answers a different question.

| Idea | Question it answers | Example |
|---|---|---|
| Data residency | Where is the data stored and processed? | A tenant configured so prompts are processed in an EU region |
| Data sovereignty | Whose law can reach the data? | A UK region run by a US-owned provider, which remains subject to US law |
| Model sovereignty | How much control do you have over the model? | Version pinning (fixing the model version so it does not change unannounced), deprecation notice, auditability, ability to run it on your own infrastructure |

The distinction between the first two matters because a provider's region does not settle legal reach. The US CLOUD Act, for example, lets US authorities require US-headquartered providers to disclose data in their control, wherever it is hosted. Residency is therefore a necessary condition for many requirements and rarely a sufficient one.

The third idea, model sovereignty, runs along a spectrum, from an open-weight model (one whose trained parameters are published so that others can run it) hosted in your own tenancy at one end to a frontier model reached through a vendor's API at the other. Running a vendor model on a region-locked cloud endpoint gives infrastructure control but not model control: you still depend on the owner's weights, updates and continued willingness to license the model.

Model upgrades can also change a compliance position without any change by you. As of September 2026, some newer Gemini releases were reported to have dropped UK in-country processing, and the newest Anthropic models had mandatory 30-day retention. The lesson is that residency, retention and training terms belong to a model version and a service tier, not to a vendor name.

## The UK legal framework

A restricted transfer generally arises when UK GDPR applies to the processing and an organisation initiates disclosure or makes personal data accessible to a separate legal entity outside the UK. Remote access can count; the location of storage or network traffic alone does not settle the test. The ICO's guidance sets out three tests. Where a transfer is restricted, adequacy and appropriate safeguards are the main routes, with limited exceptions that require separate justification.

The first is **adequacy regulations** (UK government decisions that a country gives equivalent protection). The UK-US data bridge (the "UK Extension" to the EU-US Data Privacy Framework) covers transfers to US recipients that are active on the Data Privacy Framework list, so check the recipient's listing. Where the recipient is not covered, the second route is **the IDTA or the UK Addendum**: the International Data Transfer Agreement (the UK's standard contract for restricted transfers) or the UK Addendum (an add-on that makes the EU standard contractual clauses work under UK law) to the EU standard contractual clauses. It is used with a transfer risk assessment (a check that the destination's laws will not weaken the protection), which the ICO's guidance calls a "data protection test".

Keep **records proportionate to the applicable duties**. Document recipients, relevant AI subprocessors (companies the vendor uses to process data), the transfer route and the processing purposes. Complete a DPIA where processing is likely to result in high risk. Adequacy does not itself require an IDTA or transfer risk assessment, although the organisation's other data protection duties remain.

The ICO refreshed its international transfers guidance on 15 January 2026 to reflect the Data (Use and Access) Act 2025. Check the recipient's eligibility and the continuing validity of the chosen route before transfer and when circumstances change. An IDTA or Addendum is not an automatic fallback: where needed, it must be supported by the required assessment and effective safeguards.

## Match the tool to the data

With a lawful route in place, classify the data, then decide which tools may handle it. Three tiers work for most organisations, and the data involved, not the activity, decides what is acceptable.

| Tier | Example uses | Conditions |
|---|---|---|
| Green: public or low-risk | Drafting, research on public information, summarising internal documents with no personal data, code without secrets | Organisational account only; human review of outputs; AI use declared under the organisation's policy |
| Amber: internal confidential | Summarising emails or documents containing personal data, themes from anonymised survey results, assistants on code repositories without secrets, connectors for a restricted pilot group | DPIA screening and assessment where required; contracts and any restricted-transfer route checked; data minimised or pseudonymised; retention set deliberately |
| Red: regulated or personal | Special category data, identifiable HR records, credentials and secrets, contract-restricted data, significant automated decisions | Require specific approval, a lawful purpose, access controls and any required assessments. Residency is only one condition; region pinning or self-hosting alone does not make the use acceptable |

The data tier is only half of the match. Tools also differ by tier of account, whichever model is behind them, and the account tier affects training on your data, admin controls and retention.

| Consideration | Consumer or personal account | Organisational account |
|---|---|---|
| Training on your data | Often on by default; opt-out easy to miss | Usually off by default under commercial terms (check each vendor) |
| Admin controls | None | Single sign-on (SSO), central administration, and on higher tiers role-based access and provisioning |
| Retention | Vendor default | Admin-set or custom, with zero retention only on some contract paths |
| Audit logs | None | Available on higher tiers |
| Suitable for | Non-sensitive personal use | Work use, matched to the data tier |

Personal accounts fall under consumer terms, which is why they should not be used for work and should be blocked where you can.

## How common tools differ

The same model can be processed in a different place depending on how it is bought. The table below is **an illustration only**. It shows the kind of differences to look for, based on claims reported as of September 2026, and it will date quickly. It is not a recommendation, an approval or a basis for procurement. Residency terms vary by service tier, model, region and contract, so build your own version for the tools you use: take each row's position from the vendor's current documentation for your tier, record the date, and confirm it for your tenant. The questions in the next section are the basis for that check.

| Tool or tier | Residency position (as of September 2026, illustrative) | Where to check |
|---|---|---|
| Azure OpenAI | Standard processes in the chosen region; Data Zone stays within the US, EU or APAC zone; Global can process in any region. Block Global deployments with Azure Policy | [Microsoft Trust Center](https://www.microsoft.com/trust-center) |
| Microsoft Copilot with OpenAI models | UK in-country processing announced for the end of 2026; confirm status for your tenant. Settings such as Anthropic models and flex routing can send processing outside the region at busy times | [Microsoft Trust Center](https://www.microsoft.com/trust-center) |
| Claude Team or Enterprise (first party) | Data stored in the US; processing may be routed to other regions; no UK or EU option | [Anthropic Trust Center](https://trust.anthropic.com) |
| Claude through AWS Bedrock or Google Vertex | EU-scoped regional processing; UK-only pinning not documented; separate contract with the cloud provider | [AWS Bedrock data protection](https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html); [Google Cloud data residency](https://cloud.google.com/terms/data-residency) |
| Claude in Microsoft Foundry | Global or US Data Zone only; Anthropic is the independent processor, not Microsoft | [Microsoft Trust Center](https://www.microsoft.com/trust-center) |
| ChatGPT Enterprise or API | UK residency at rest; in-region inference offered for Europe, not the UK; Business tier has no residency | [OpenAI enterprise privacy](https://openai.com/enterprise-privacy/) |
| Gemini (Workspace or Vertex) | Workspace data regions offer US or Europe; on Vertex, UK in-country support depends on model version | [Google Cloud data residency](https://cloud.google.com/terms/data-residency) |
| Databricks Genie | Partner-powered AI is on by default; disabling it uses Databricks-hosted models; cross-geo processing is on by default outside the US and EU, which appears to include the UK | [Databricks Trust Center](https://www.databricks.com/trust) |

The links go to each vendor's top-level trust or documentation page, so find the page for your tier and region from there. Whether a tool is suitable for your data is a decision for your own assessment against the data-tier table above, and not something this table decides.

Three cautions apply. First, one model can be governed differently on each surface: the same Claude model falls under different processor arrangements in a direct subscription, in Microsoft Foundry and inside Microsoft Copilot. In Copilot, as of September 2026, Anthropic acts as a Microsoft subprocessor but is excluded from the EU Data Boundary (Microsoft's commitment to keep EU customer data within the EU). A setting for Copilot in Word, Excel and PowerPoint was on by default for UK tenants created after 25 March 2026. Second, Copilot's "flex routing" can send inference outside the EU Data Boundary during capacity peaks, regardless of the model chosen. Third, several of these points come from consultancy articles rather than vendor terms, so verify contract-critical ones with the vendor.

## Questions to ask vendors

Because so much depends on the tier, the model and the configuration, the answers have to come from the vendor, in terms specific enough to rely on.

- Which tier is being bought, and which terms apply to that tier?
- Does residency cover storage, processing or both, and for which services and models?
- Who is the data processor, and which subprocessors are in the chain?
- What changes on the next model release, and can new models be blocked until approved?
- What is the retention period, and can it be set or switched off?
- What audit logs and admin controls exist, and what evidence will the vendor provide?
- What is the roadmap for regional hosting, and can the vendor commit to it in writing? Treat a reported plan as unconfirmed until the vendor commits to it.

## Describing your own offer

The same precision applies in the other direction: when you offer AI-enabled services to others, say exactly what is true. "Processed within EU regions under contract" is a claim that you can evidence. "Sovereign" is not, unless the architecture supports it, because US-headquartered providers remain subject to US law wherever they host. Overstated residency claims create contractual and regulatory exposure of their own.

## Evidence and ownership

Approve tools per model and per configuration, not per brand, record the approval against the specific deployment type, region and residency setting, and keep the evidence that shows what was approved and why:

| Evidence | Why it matters |
|---|---|
| ROPA entries naming each AI subprocessor | Shows you know who processes the data |
| DPIA and transfer risk assessment | Shows risk was assessed before use |
| Contract, data processing agreement (DPA, the contract that limits what the vendor may do with your data) and transfer mechanism | Shows the legal route |
| Screenshots or exports of admin settings, with dates | Shows the configuration at the time of approval |
| Re-check log | Shows the position was kept current |

Finally, name one owner to re-check settings after each vendor release and at least quarterly, because without one, defaults change unnoticed.

## References

Department for Science, Innovation and Technology. (2023). *UK-US data bridge: supporting documents*. https://www.gov.uk/government/publications/uk-us-data-bridge-supporting-documents

Information Commissioner's Office. (n.d.). *Data protection impact assessments (DPIAs)*. https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/

Information Commissioner's Office. (n.d.). *International transfers*. https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/international-transfers/

United States Congress. (2018). *Clarifying Lawful Overseas Use of Data Act (CLOUD Act)*, H.R. 4943, 115th Cong. https://www.congress.gov/bill/115th-congress/house-bill/4943
