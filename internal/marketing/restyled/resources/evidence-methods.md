---
title: "Methods for producing evidence"
section: resource
origin: external
order: 13
summary: "Practical guidance for the evidence that the chapters ask for: checking a claim, interviews, surveys, baselines, test sets, comparing two options, checking scorers, running a pilot with a comparison group, and choosing who to include and how many, with a short vocabulary and references for the detail."
status: in-review
owner: Paul Clough
updated: 2026-11-18
---

# Methods for producing evidence
### Baselines, interviews, surveys, test sets and pilots

---

**Where to start.** If you have not started a pilot, read cards 1 to 4 first. If you already run a pilot or a live system, go to cards 5 to 8 on test cases, comparing options, scorers and comparison groups.

## How to use this appendix

The chapters of this guide often ask for evidence: a baseline, a control group, an evaluation, a survey, or a benefit that has been measured and not assumed. This appendix explains how to produce that evidence. It is written for people who do not have a background in research or statistics, and it uses no formulas.

Each card follows the same pattern: what the method is for, what to do, what to watch for, and where to find more detail. The cards give enough to run each method for the first time and to judge the quality of work that others present. They do not replace specialist training. The last section lists the points at which an analyst or researcher should be asked to help.

Following a card improves the chances of reaching a sound conclusion. It does not guarantee one, and it is a prompt for judgement. The guide does not quote statistical thresholds or sample sizes here, because they depend on the question and the data. The references at the end of the appendix explain how to work them out.

| If the question is | Use this card | Chapter that asks for the evidence |
|---|---|---|
| Can we trust this survey, report or figure? | 1. Checking a claim before relying on it | *Why AI adoption succeeds and fails* |
| Why do people use the tool, or not use it? | 2. Interviews and observation | *Human-centred AI adoption*; *Finding and shortlisting AI use cases* |
| How many people feel this way, and is it changing? | 3. Surveys | *Human-centred AI adoption*; *AI Literacy* |
| How much time or cost does it really save? | 4. Baseline and task timing | *Measuring the success of an AI system*; *Scaling AI: operating model, portfolio and cost* |
| Have we tested it on enough cases? | 5. Choosing test cases | *Evaluating AI systems: from tests to evals* |
| Is option B better than option A? | 6. Comparing two options | *Choosing an approach and a model* |
| Can we rely on an automated scorer? | 7. Checking that scorers agree | *Evaluating AI systems: from tests to evals* |
| Did the pilot make the difference? | 8. A pilot with a comparison group | *Measuring the success of an AI system* |
| Who should we include, and how many? | 9. Sampling and sample size | All of the above |

The vocabulary section after card 9 explains the terms that analysts and online calculators use, such as margin of error, effect size and power.

## How research and evaluation work

All the methods follow the same five steps.

1. **Turn the practical question into a research question.** "Is the tool worth it?" is a practical question. "Do staff who use the tool finish the weekly report faster than similar staff who do not, and by how much?" is a research question, because it names who is compared, what is measured and against what.
2. **Decide what kind of question it is.** Describing a situation, explaining a cause, comparing two options and judging whether something works need different methods.
3. **Choose the type of method.** Qualitative methods, such as interviews, explain how and why, using words and observation from a small number of people. Quantitative methods, such as surveys and test sets, measure how much and how often, using numbers from many cases. Using both is common. Usage data may show that use is low, and interviews may show the reasons.
4. **Plan the evidence before collecting it.** Decide the measures, who or what is included, the comparison, and what result would change your decision. Write this down first. If the plan is decided after the results are seen, it is too easy to find a pattern that is not there.
5. **Report the method with the result,** including what could not be checked.

Three ideas appear in every card.

- **Validity** means measuring what you intended to measure. A count of logins measures logging in, not benefit.
- **Reliability** means that repeating the measurement gives much the same answer. A question that people read in different ways is not reliable.
- **Association is not cause.** Teams that use a tool more may be teams that were already faster. Only a comparison designed to remove that difference supports a statement about cause (card 8).

**Ethics and personal data.** Research with staff or customers involves personal data. Check the lawful basis with the data protection officer, tell participants how their answers will be used, keep names apart from the analysis where possible, and agree who may see raw answers. Staff may feel unable to refuse a manager's request, so make taking part voluntary and say so. This is guidance and not legal advice.

---

## 1. Checking a claim before relying on it

**Use it to:** decide how far to trust a survey, report or figure before it goes into a strategy or business case.

**Do this**

1. **Find out who produced it and who paid for it.** Suppliers and consultancies often publish useful surveys, but their findings tend to favour the sponsor's products or services. Public bodies, regulators and peer-reviewed work are usually more reliable. Note which kind of source you have.
2. **Check what was measured.** Find the definition of "adoption", "use" or "value". Having a licence, trying a tool once and using it every week are very different.
3. **Check who answered and how they were chosen.** A voluntary online survey of self-selected readers does not describe a whole industry. Look for the number of respondents and the response rate.
4. **Separate what was measured from what was reported.** People tend to overstate time saved when they estimate it themselves. Measured times, logs and quality scores are stronger evidence.
5. **Check whether the claim goes further than the data.** Words such as "causes" and "leads to" need a comparison. A study that only shows two things occurring together supports "is associated with".
6. **Trace the figure to its first source.** If a figure has been repeated from article to article, find the original. If you cannot find it, say so or leave the figure out.

**Watch for:** a headline figure quoted without its definition; a supplier case study presented as a typical result; results from studies that measured different things being combined as if they were the same.

**More:** *Why AI adoption succeeds and fails* grades the strength of the evidence for each failure pattern. The same questions can be used on any new source.

---

## 2. Interviews and observation

**Use it to:** understand why people use an AI tool or do not, what the work involves, and what concerns them.

**Choose the form**

| Form | Use it for | Note |
|---|---|---|
| Semi-structured interview | Motivations, concerns and how people use the tool | A short list of open questions, with room to follow up. This is the usual choice. |
| Observation or shadowing | What people actually do, which often differs from what they say | Watch real work and record the steps, the workarounds and the pauses. |
| Focus group or workshop | Shared views and disagreements in a team | One strong voice can dominate. Collect written ideas before discussion. |
| Diary study | Use over days or weeks | Needs a light daily prompt, or people stop. |

**Do this for an interview**

1. **Choose people who cover the range.** Include sceptics, non-users, frontline staff and line managers, not only enthusiasts.
2. **Write a short guide of open questions.** Ask about recent, specific events: "Tell me about the last time you used the tool for your work." Avoid leading questions such as "Don't you find it saves time?" Avoid "What AI do you want?"
3. **Explain the purpose, how the answers will be used and who will see them,** and ask for consent to take notes or record.
4. **Listen more than you talk.** Ask for examples and for what happened next. Note exact words, because they make better evidence than summaries.
5. **Write up within a day,** while the detail is fresh.
6. **Look for themes.** Mark each point that recurs, group the points into themes, and note how many people raised each one and which groups were silent.
7. **Check the themes.** Ask a second person to read two or three interviews and mark them independently, then compare. Look for evidence that goes against your themes, and report it.

**How many people?** There is no fixed number. Keep interviewing until new interviews stop adding new points. A group that does a similar job needs fewer interviews than several different groups. The NN/g and GOV.UK pages in the references give practical guidance.

**Watch for:** interviewing only volunteers; leading questions; one vivid quotation presented as typical; counting themes as if a few interviews were a survey.

**More:** after a pilot, a survey (card 3) can test how widespread each theme is across all users.

---

## 3. Surveys

**Use it to:** measure attitudes, intention to use and perceived barriers across many people, and to repeat the measurement later.

**Do this**

1. **Decide what you need to know before writing questions.** Each question should support a decision.
2. **Use established questions where they exist.** The Technology Acceptance Model and UTAUT (Appendix F) offer tested wording on usefulness, ease of use, social influence and support.
3. **Keep it short.** Long surveys increase drop-out and careless answers.
4. **Write clear questions.** Ask one thing per question. Avoid "and", double negatives and leading wording. Use the same scale throughout and label every point on it.
5. **Try the survey on a few people from the target group first,** and check that they read each question in the same way.
6. **Plan who will be asked.** If the group is small, invite everyone. If it is large, choose people with a planned sampling method, and record who was invited and who answered. Card 9 explains the methods and how to decide how many people to invite.
7. **Follow up non-response.** If few people answer, the results may describe only the keenest or the most unhappy. Report the response rate.
8. **Report the spread of answers, not only the average,** and say how many people answered.

**A note on small differences.** A survey result has a margin of error, and the margin is wide when few people answer. A small change between two rounds is often within that margin and should not be reported as a real change. The OpenIntro textbook in the references explains how to calculate the margin.

**Watch for:** asking people to predict their own future use (intention is not behaviour); a survey that reaches only people who already use the tool; changing the wording between rounds so that results cannot be compared.

**More:** pair a survey with observed use. Where what people say and what the data shows differ, the difference is usually worth investigating.

---

## 4. Baseline and task timing

**Use it to:** estimate time saved or cost avoided in a way that finance and sceptical colleagues will accept.

**Do this**

1. **Choose a few representative tasks,** for example drafting a standard letter or summarising a case file.
2. **Time people doing the task without the tool, before rollout.** Include new and experienced staff. Record quality as well as time, because faster output that needs more rework has not saved time.
3. **Time the same tasks with the tool after a short learning period.** Use different people, or leave a gap between the two conditions, to reduce the effect of practice.
4. **Count the whole task,** including checking, correcting and redoing AI output.
5. **Convert to value with care.** Minutes saved are not money saved unless the time is used for other work or the work is reduced. Say which applies, and include the costs of licences, training, support and checking.
6. **Compare with what people report.** Where the two differ, use the measured figure and say so.

**Watch for:** timing only the easiest task; ignoring rework; multiplying a small saving per task by every employee and every day; treating saved time as saved headcount.

---

## 5. Choosing test cases

**Use it to:** decide what an evaluation test set should contain and how far to trust its result.

**The idea.** A test set is a sample of the work that the system will meet. A result from a handful of cases shows the direction and little more. More cases narrow the range in which the true result is likely to lie, but the range narrows slowly: to halve it, roughly four times as many cases are needed.

**Do this**

1. **Write down the decision and the pass mark first.** For example: "release if the system meets the agreed standard on the cases that matter most".
2. **Build the set from real work.** Cover the range of cases, and add hard and rare cases on purpose. Say how many of each kind the set contains. Card 9 explains how to divide the work into groups and sample from each, so that important groups are not missed.
3. **Keep the test set separate.** Cases used to tune a prompt or a model no longer test anything. Check that the cases are not available to the model supplier or on the public web.
4. **Score every case in the same way,** with the same written rubric, and where possible without the scorer knowing which system produced the answer.
5. **For generative systems, run each case several times.** The same prompt can give different answers, so report the typical result and how much it varies.
6. **Report the result with its range and the number of cases,** not as a single figure.
7. **Take care with a perfect score.** A system that makes no errors in the test may still fail in use. A small test cannot show that the failure rate is zero.

**Watch for:** variants of the same question counted as separate cases; a test set that the team has already seen; averaging scores across very different kinds of task; one run reported as if it were the system's normal behaviour.

**More:** ask an analyst to work out the number of cases for the precision that the decision needs.

---

## 6. Comparing two options

**Use it to:** decide whether one model, prompt or approach is better than another on your own tasks.

**The idea.** Run both options on the same tasks and compare them case by case. This is called pairing. Pairing removes the effect of some tasks being easier than others, so it needs fewer cases than comparing two separate sets.

**Do this**

1. **Run both options on the same tasks** and score each one in the same way.
2. **Look at the cases where they differ.** Cases that both options pass, or both fail, say nothing about which is better.
3. **See which way the differences go.** If one option wins most of the differing cases, it is probably better. If the wins are close to even, the options are probably similar.
4. **Ask an analyst to test whether the difference is larger than chance.** For pass or fail results this is usually done with McNemar's test or an exact test on the differing cases. For scores it is usually a paired comparison.
5. **Ask whether the difference matters.** A gain that is statistically detectable can still be too small to justify a higher price, a slower response or a move to a new supplier.

**Watch for:** trying many options and reporting only the best (the more options tried, the more likely that one wins by chance); comparing results from different test sets; ignoring cost, speed and risk.

---

## 7. Checking that scorers agree

**Use it to:** check that two people, or a person and an automated judge, score the same answers in the same way.

**The idea.** Two scorers will agree some of the time by chance, so raw agreement overstates consistency, especially when almost every answer passes. A measure called Cohen's kappa adjusts for chance agreement.

**Do this**

1. **Have both scorers mark the same set of answers independently.**
2. **Compare their marks,** and calculate agreement with a measure that allows for chance, such as kappa.
3. **Read the disagreements.** They often show that the scoring rubric is unclear, and fixing the rubric is more useful than fixing the people.
4. **If an automated judge is used,** treat it as a scorer to be checked. If it agrees only moderately with people, use it for screening and have people check a sample.
5. **Repeat the check** when the model, the prompt or the rubric changes.

**Watch for:** a high raw agreement presented as proof; an automated judge that has never been compared with people; a check made once and never repeated.

---

## 8. A pilot with a comparison group

**Use it to:** show that a pilot made a difference, and not only that things changed while it ran.

**The problem.** If measures improve after a pilot starts, the pilot may not be the cause. Keen staff may have been chosen, a busy season may have ended, or being observed may have changed behaviour. This is why the chapters ask for "a baseline or control group".

**Designs, from weakest to strongest**

| Design | What it shows | Main weakness |
|---|---|---|
| Before and after, with no comparison | That something changed | Cannot separate the pilot from anything else that changed |
| A similar group that does not use the tool | A difference between the groups | The groups may have differed from the start, for example if volunteers were keener |
| Before and after, with a comparison group | Whether the change differs between the groups | Needs data for both groups at both times |
| People or teams allocated at random to start now or later | The strongest evidence of cause | Not always practical or acceptable |
| A staged rollout in random order | Cause, while everyone eventually receives the tool | Takes longer to plan |

**Do this**

1. **Define the outcome and measure it before the pilot starts.** Choose one or two main measures, such as handling time and a quality score.
2. **Choose the comparison.** Where possible, draw lots to decide who starts now and who starts later. Otherwise match the groups on role, team size and earlier performance.
3. **Fix the length of the pilot in advance,** and make it long enough for the novelty to wear off.
4. **Measure both groups in the same way and at the same times.** Use measured values, such as logs, timed tasks and quality scores, as the main evidence, and self-reports as support.
5. **Check that the pilot is large enough.** A small pilot can detect only a large difference. Ask an analyst to run a power calculation before the pilot starts and not after. Card 9 explains what a power calculation needs.
6. **Analyse the results as planned,** and report the size of the difference, including a disappointing result.
7. **Report the limits:** who took part, who dropped out and what else changed.

**Watch for:** pilots made up only of volunteers; stopping when the result looks good; adding measures until one shows a difference; counting novelty as lasting benefit; concluding that there was "no effect" from a pilot too small to detect one.

**More:** *Measuring the success of an AI system* describes what to measure. This card describes the design that makes the measurement believable.

---

## 9. Sampling and sample size

**Use it to:** decide who to include in a survey, interview programme, test set or pilot, and how many.

**The idea.** Two separate questions decide the quality of a sample. The first is *who*: does the sample represent the people or cases that the decision is about? The second is *how many*: are there enough to give a result that is precise enough to act on? Many teams worry only about the second. However, a large sample cannot correct a poor choice of who, because more answers from the wrong people only give a more confident wrong answer. A smaller sample that has been planned to cover the groups that matter is often more useful than a larger one made up of whoever responded.

**Step 1: decide who the result should describe**

1. **Name the population.** This is the whole group that the decision is about, such as "all staff who could use the tool" or "all customer queries of the kind that the assistant will handle".
2. **List the groups that may differ.** Examples are function, seniority, location, experience with AI, and users compared with non-users. Include groups that are small but important, because they are the easiest to miss.
3. **Find or build a sampling frame.** This is the list from which people or cases are drawn, such as the staff directory or the log of queries. Check who is missing from it. A list of licence holders leaves out everyone who does not have a licence.
4. **Decide which groups you must report separately.** This decision matters for the number needed, as the next step explains.

**Step 2: choose a sampling method**

| Method | How it works | Use it when | Main weakness |
|---|---|---|---|
| Census | Include everyone | The group is small enough to ask all of them | Takes effort, and response still varies |
| Simple random sample | Everyone has the same chance of selection, as in a draw | The group is fairly uniform and you have a full list | Small groups may be missed by chance |
| Stratified sample | Divide the population into groups (strata), then sample within each group | Groups differ and each needs a reliable result | Needs information about group membership beforehand |
| Cluster sample | Choose whole teams, sites or classes at random and include everyone in them | Asking across many sites is costly | Less precise, because people in a cluster tend to be alike |
| Systematic sample | Take every nth name or case from a list | A quick, even spread across a long list | Can mislead if the list has a hidden pattern |
| Quota sample | Fill a set number of places for each group, without random selection | A quick view that reflects the mix of groups is needed | Not random, so the people who volunteer may differ from the rest |
| Purposive sample | Deliberately choose people or cases for the range of views they offer | Qualitative work, where the aim is to cover the range and not to count | Cannot be used to say how common a view is |
| Snowball sample | Participants suggest further participants | The group is hard to reach, such as unofficial users of AI tools | Reaches people who are connected to one another |
| Convenience sample | Whoever is easy to reach | A first look, or testing the wording of a survey | The weakest evidence. Results may not describe anyone else |

**Stratified and purposive samples are usually the most useful in adoption work.** Consider a survey of staff in five functions, where one function is small but handles sensitive data. A simple random sample may contain too few people from that function to say anything about it. Dividing staff by function and inviting enough people from each one, including the small function, gives a result for every group. Where small groups are over-represented on purpose, the analyst can weight the results back to the real proportions when reporting the overall picture. State that this has been done.

**Step 3: decide how many for a survey**

The number needed depends on five things. No single figure suits every survey.

1. **The size of the group.** If the group is small, invite everybody. Once a group is large, its exact size has little effect on how many people are needed.
2. **The precision that the decision needs.** A decision that depends on a small difference needs a more precise answer than one that depends on a large difference. Decide how close is close enough before calculating.
3. **The groups you want to report separately.** The number needed applies to *each* group. If you want results for five functions, you need enough people in each of them, not enough in total. This is why the total can be much larger than expected.
4. **How varied the answers are likely to be.** Answers that differ widely need more people than answers that agree closely.
5. **The response rate you expect.** Invite more people than you need, and plan how to follow up those who do not answer. Check afterwards whether those who answered resemble those who were invited.

Online survey calculators and the tools named in the references can turn these inputs into a number. Use them with the five points above in mind, because a calculator that is given only the group size and a margin of error ignores groups and non-response.

**Step 4: decide how many for a comparison or a pilot (power analysis)**

When the aim is to compare groups, such as people using a tool against people not using it, the question is whether the study is large enough to detect a real difference. A power analysis answers it. Before the study starts, it needs these inputs:

- **The smallest difference that would matter to the decision.** This is a business judgement and not a statistical one. If a saving of a few minutes a day would not change the decision, the study need not be able to detect it.
- **How much the measure varies between people.** An earlier study, a small trial run or existing data can provide an estimate.
- **The risk you accept of being wrong in each direction.** The usual choices are explained in the vocabulary section.
- **The design.** For example, whether you compare two groups, or the same people before and after.

The result is the number of people needed in each group. If that number is more than you can recruit, there are three options. You can accept that the study will detect only larger differences, you can choose a more sensitive measure, or you can decide that a controlled comparison is not feasible and use the evidence only as a guide. A power analysis can also be run the other way: given the number of people available, it shows how large a difference the study could detect. This is a useful way to set expectations with sponsors before the pilot starts.

**Step 5: for interviews and test sets**

- **Interviews and workshops.** The aim is range and not numbers. Choose people on purpose to cover the groups and the differing views, and keep going until new interviews stop adding new points (card 2).
- **Evaluation test sets.** Divide the work into groups by task type, risk level and user group, and make sure that each important group, including rare and high-risk cases, has enough cases for its own result to mean something. Report results for each group as well as overall, because a good overall figure can hide a weak group.

**Watch for**

- A large convenience sample presented as if it were representative.
- Reporting results for a subgroup that has only a few people in it.
- A low response rate that nobody has checked for bias. People who answer are often the keenest or the most dissatisfied.
- Weighting or oversampling that is not mentioned in the report.
- Working out the sample size after the study, to justify the result.
- Treating a power analysis as exact. It rests on assumptions, so test how the answer changes if the assumptions are less favourable.

**More:** the references include free tools for power analysis and sample size, and guidance on sampling from a survey research organisation.

---

## Vocabulary for planning evidence

These terms appear in textbooks, online calculators and discussions with analysts. The definitions are in plain language and give the meaning, not the mathematics.

| Term | Plain meaning | Why it matters |
|---|---|---|
| Population | The whole group that a decision is about | Defines who the result should describe |
| Sample | The part of the population that is actually measured | A result is only as good as the sample behind it |
| Sampling frame | The list from which a sample is drawn | A frame that leaves people out leaves them out of the result |
| Representative sample | A sample that reflects the population on the characteristics that matter | Allows the result to be applied to everyone |
| Selection bias | A sample that differs from the population because of how people were chosen or who chose to take part | Cannot be fixed by collecting more answers |
| Response rate | The share of those invited who answered | A low rate raises the chance that those who answered differ from those who did not |
| Non-response bias | Distortion caused by the people who did not answer differing from those who did | Check by comparing responders with the invited group |
| Stratum (plural strata) | A group within the population, used to divide it before sampling | Ensures that each group has enough people |
| Weighting | Adjusting results so that each group counts in proportion to its real share | Corrects deliberate over-sampling or uneven response, and should be reported |
| Variability | How much the measure differs from person to person or case to case | More variability means more people are needed. Analysts often call it the standard deviation |
| Confidence interval | A range that is likely to contain the true value, given the data | Shows how precise a result is. Report it with the result |
| Confidence level | How sure the range is meant to be, commonly set at 95% | A higher level gives a wider range |
| Margin of error | Half the width of the range around a survey result | A small change between rounds that falls within it may be noise |
| Effect size | How large the difference or change is | Separates a difference that matters from one that is only detectable |
| Statistical significance | A result unlikely to have arisen by chance alone, judged against a chosen threshold | It does not mean that the result is large or important |
| p-value | A measure of how surprising the data would be if there were no real difference | It is not the probability that the result is true or false |
| Significance level (alpha) | The risk accepted of finding a difference that is not real (a false positive) | Chosen before the study |
| Power | The chance that a study detects a real difference of a given size | Low power means real differences are often missed. Analysts often aim for a high level of power |
| False negative | Missing a difference that is real | Usually caused by a study that is too small |
| One-sided and two-sided test | Whether the test looks for a difference in one direction or in either direction | Two-sided is the safer default, because AI tools can make things worse as well as better |
| Practical significance | Whether a difference is large enough to matter for the decision | The question that decisions rest on |
| Power analysis | A calculation, made before a study, of the number of people needed to detect a difference of a chosen size | Prevents studies that cannot answer their question |

**A note on terms.** Some of these words have everyday meanings that differ from their technical ones. "Significant" in a report of statistical results is a technical term. A result can be statistically significant and still too small to matter, and a result that is not statistically significant may come from a study that was too small to find anything.

---

## When to ask an analyst or researcher

Ask for help when:

- the decision is costly, hard to reverse, or has legal or safety effects
- you need a power calculation or a sample size
- the data has repeated measurements, people grouped within teams, or many outcomes
- the numbers are small or the groups are very different in size
- participants are vulnerable or the data is sensitive, so that ethical review may be needed
- the result will be published or used in a submission to a regulator

## References

Statistical and research guidance in this appendix points to open-access sources, so that the detail can be checked and kept up to date.

- HM Treasury, [The Magenta Book: Central Government guidance on evaluation](https://www.gov.uk/government/publications/the-magenta-book). Planning evaluations, comparison groups and the strength of different designs.
- UK Government, [Evaluation Task Force](https://www.gov.uk/government/organisations/evaluation-task-force). Guidance and examples of evaluation in government.
- Government Digital Service, [User research](https://www.gov.uk/service-manual/user-research), in the GOV.UK Service Manual. Interviews, observation and how to plan and analyse them.
- Nielsen Norman Group, [How many test users in a usability study?](https://www.nngroup.com/articles/how-many-test-users/). Practical guidance on how many people to include in qualitative work.
- Nielsen Norman Group, [Interviewing users](https://www.nngroup.com/articles/interviewing-users/). Question writing and interview technique.
- Nielsen Norman Group, [Writing good survey questions: 10 best practices](https://www.nngroup.com/articles/survey-best-practices/). Question wording and survey length.
- OpenIntro, [OpenIntro Statistics](https://www.openintro.org/book/os/). A free textbook that covers margins of error, comparing groups and sample size.
- Heinrich Heine University Düsseldorf, [G*Power](https://www.psychologie.hhu.de/arbeitsgruppen/allgemeine-psychologie-und-arbeitspsychologie/gpower). A free program for power analysis and sample size, with a user guide.
- Champely, S., and contributors, [the pwr package](https://cran.r-project.org/package=pwr), on CRAN. Free power analysis functions for people who use R.
- Pew Research Center, [Our methods](https://www.pewresearch.org/methods/). Plain explanations of survey sampling, weighting and response.
- Hallgren, K. A. (2012). Computing inter-rater reliability for observational data: An overview and tutorial. *Tutorials in Quantitative Methods for Psychology, 8*(1), 23-34. https://doi.org/10.20982/tqmp.08.1.p023. Explains kappa and related measures.
