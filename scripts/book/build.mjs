// Builds the AI Adoption handbook as a single PDF book.
// Usage: node scripts/book/build.mjs   (needs Microsoft Edge and Python with pypdf; writes to internal/marketing/)
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { marked } from 'marked';
import { ROOT, IMG, OUT, BRAND, toPdf, toPng, publishPdf } from './lib.mjs';
import { frameworkSvg, frameworkSvgRef, aiDataHierarchySvg, modernAiSvg, levelsSvg, locatorSvg, useCaseFlowSvg, ukRulesTreeSvg, bookMapSvg, journeySvg, chRefs } from './diagrams.mjs';
import { META_AUTHOR, FRONT_AUTHOR } from './meta-author.mjs';
import { GUIDE_CSS, GUIDE_TITLE, EDITION, PARTS_G, titleCase, guideCover, guideDivider, guideAbout, guideBack, callouts } from './guide-style.mjs';

// BOOK_STYLE=author builds the edition whose prose was rewritten in the author's own style (internal/marketing/restyled).
const STYLED = process.env.BOOK_STYLE === 'author';

const ASSET = (f) => pathToFileURL(resolve(ROOT, 'scripts', 'book', 'assets', f)).href;
// BOOK=reference builds the shorter standalone Consolidated Reference with the same cover, style and back page.
const REF = process.env.BOOK === 'reference';
// BOOK_ONLY=2,B builds a preview of chapter 2 and Appendix B only (see build-chapter.mjs). Numbers and links stay as in the full book; page numbers, the index and the front and back matter are left out.
const ONLY = (process.env.BOOK_ONLY || '').split(',').map((s) => s.trim()).filter(Boolean);
// A quick build is one pass: no page numbers, index or layout settling. Building named chapters is always quick.
const QUICK = ONLY.length > 0 || process.env.BOOK_QUICK === '1';
const TITLE = REF ? 'AI Adoption' : 'AI Adoption and Delivery';
const SUB = REF ? 'A practical guide' : 'The handbook';
const STRAP = REF ? 'What adopting AI means, and how strategy, readiness, people, governance and delivery fit together, with a checklist to act on.' : 'How to plan, govern and deliver AI in your organisation.';
const FOOT = REF ? 'AI Adoption: a practical guide' : 'AI Adoption and Delivery: the handbook';

// ---- structure ----------------------------------------------------------------------------
const PARTS = [
  { name: 'The big picture', blurb: 'What AI adoption involves, where your organisation stands, and what the evidence says works.',
    items: ['guides/overview', 'guides/putting-the-framework-into-action', 'guides/ai-foundations', 'guides/why-ai-adoption-succeeds-and-fails'] },
  { name: 'Build the enterprise capability', blurb: 'Four capabilities make an organisation ready to use AI well: strategy, readiness, literacy and change. Some have supporting chapters on practice and assessment.',
    items: ['briefings/strategy', 'guides/finding-and-shortlisting-ai-use-cases', 'guides/writing-an-ai-strategy-document', 'briefings/readiness', 'guides/using-the-readiness-assessment', 'briefings/literacy', 'briefings/adoption-change-management', 'guides/human-centred-ai-adoption', 'guides/scaling-ai-operating-model-portfolio-and-cost'],
    groups: { 'briefings/strategy': 'Strategy', 'briefings/readiness': 'Readiness', 'briefings/literacy': 'Literacy', 'briefings/adoption-change-management': 'Change' } },
  { name: 'Make it responsible', blurb: 'Ethics, compliance and governance working together, and the law and standards that frame them.',
    items: ['briefings/responsible-ai', 'briefings/ethics', 'briefings/compliance', 'briefings/governance', 'guides/securing-ai-systems', 'briefings/regulation', 'guides/data-and-model-sovereignty'],
    groups: { 'briefings/responsible-ai': 'Responsible AI', 'briefings/ethics': 'The three pillars', 'guides/securing-ai-systems': 'Security, law and data' } },
  { name: 'Deliver trustworthy AI', blurb: 'Take AI from idea to production with the right checkpoints, whether you build it or buy it.',
    items: ['briefings/project-lifecycle', 'guides/evaluating-ai-systems', 'guides/measuring-ai-success', 'briefings/trustworthy-ai', 'guides/deploying-and-using-ai', 'guides/choosing-an-approach-and-a-model', 'guides/microsoft-copilot-case-study'],
    groups: { 'briefings/project-lifecycle': 'Project delivery', 'guides/deploying-and-using-ai': 'Buying and deploying' } },
  { name: 'The hands-on toolkit', blurb: 'Roles, templates and a lighter version of the framework to start from.',
    items: ['guides/governance-on-a-page', 'guides/templates', 'guides/smaller-organisations'] },
];
const GLOSS = STYLED ? 'appI' : 'appF';
const APPENDICES = [
  { key: 'appA', title: 'AI strategy: the six steps' },
  { key: 'appB', title: 'Blueprint: what to consider' },
  { key: 'appC', title: 'How this framework was developed', rel: 'guides/how-this-framework-was-developed' },
  { key: 'appD', title: 'Crosswalk: AI Playbook for the UK Government', rel: 'guides/uk-government-ai-playbook-crosswalk' },
  { key: 'appE', title: 'Standards, frameworks and guidance', rel: 'resources/standards-and-frameworks' },
  // Only the author-style edition has this appendix; the website has no matching page.
  ...(STYLED ? [{ key: 'appF', title: 'Methods and tools for adoption work', rel: 'resources/methods-and-tools' }, { key: 'appG', title: 'Methods for producing evidence', rel: 'resources/evidence-methods' }, { key: 'appH', title: 'Keeping up with AI', rel: 'resources/keeping-up-with-ai' }] : []),
  { key: GLOSS, title: 'Glossary of AI terms', rel: 'resources/glossary' },
];

// The thread through the book: where each chapter sits, what to use it for, and what to do next.
const META = {
  'guides/overview': { hl: 'all', use: 'See how the whole framework fits together and which chapter answers which question.', next: 'Pick your route (Find your route, at the front) and open the chapter it points to.', pairs: ['guides/ai-foundations', 'guides/why-ai-adoption-succeeds-and-fails'] },
  'guides/ai-foundations': { hl: '', use: 'Get the vocabulary: what counts as AI, the AI stack, and why AI is hard to govern.', next: 'Apply the system test to one tool you use today and write down whether it counts as AI.', pairs: ['guides/deploying-and-using-ai', 'briefings/ethics'] },
  'guides/why-ai-adoption-succeeds-and-fails': { hl: 'adoption', use: 'See the eight practices that credible sources link to lasting value from AI, and the twelve common patterns of failure.', next: 'Pick the two failure modes closest to your biggest worry and take the first corrective step for each.', pairs: ['briefings/adoption-change-management', 'briefings/strategy'] },
  'guides/putting-the-framework-into-action': { hl: 'all', use: 'Follow an essential route of eight steps and three checkpoints, from first accountability to running a portfolio.', next: 'Find your starting step, then hold the first checkpoint: ready to pilot?', pairs: ['guides/overview', 'briefings/project-lifecycle', 'guides/smaller-organisations'] },
  'guides/human-centred-ai-adoption': { hl: 'adoption', use: 'Start with the people who will use the system: user research, workflow fit and testing with real users.', next: 'Observe three people doing the work the AI is meant to help with, and write down what they do now.', pairs: ['briefings/adoption-change-management', 'guides/finding-and-shortlisting-ai-use-cases', 'briefings/literacy'] },
  'guides/scaling-ai-operating-model-portfolio-and-cost': { hl: 'adoption', use: 'Choose an operating model, manage AI as a portfolio, control its cost and track the benefits.', next: 'List every live and pilot AI use case with its owner, run cost and benefit, then decide which to continue, change or stop.', pairs: ['briefings/adoption-change-management', 'guides/writing-an-ai-strategy-document', 'briefings/strategy'] },
  'guides/choosing-an-approach-and-a-model': { hl: 'project', use: 'Choose the simplest approach that works, then choose the model on your own evidence, cost and constraints.', next: 'Pick one use case, write its acceptance criteria and test two candidate approaches on the same ten real tasks.', pairs: ['guides/deploying-and-using-ai', 'guides/evaluating-ai-systems', 'guides/scaling-ai-operating-model-portfolio-and-cost'] },
  'guides/securing-ai-systems': { hl: 'governance', use: 'Learn the language of AI security and the standard checks, from OWASP and MITRE ATLAS to red teaming.', next: 'Run a threat-modelling session on one live AI system and list the checks it has not had.', pairs: ['briefings/governance', 'guides/evaluating-ai-systems', 'briefings/project-lifecycle'] },
  'guides/evaluating-ai-systems': { hl: 'project', use: 'Move from classic testing to evals that show whether an AI system is good enough to release and keep running.', next: 'Write ten real tasks for one system, with the answer a domain expert would accept, and score the system on them.', pairs: ['briefings/project-lifecycle', 'guides/securing-ai-systems', 'guides/deploying-and-using-ai'] },
  'guides/measuring-ai-success': { hl: 'project', use: 'See whether a system is successful as a whole: technical quality, use, trust, support, risk and benefit, and which team captures which evidence.', next: 'List the measures already captured for one live system under each dimension, name an owner for each and mark the gaps.', pairs: ['guides/evaluating-ai-systems', 'briefings/trustworthy-ai', 'guides/scaling-ai-operating-model-portfolio-and-cost'] },
  'guides/data-and-model-sovereignty': { hl: 'compliance', use: 'Understand data residency, data sovereignty and model sovereignty, and match each AI tool to the sensitivity of the data.', next: 'Classify the data your staff put into AI tools, then check each tool against that classification.', pairs: ['guides/deploying-and-using-ai', 'briefings/regulation', 'guides/microsoft-copilot-case-study'] },
  'guides/microsoft-copilot-case-study': { hl: 'all', use: 'See what one specific tool needs, from permissions to residency to adoption, using Microsoft Copilot as the example.', next: 'List which Copilot products your organisation has switched on, and who owns each.', pairs: ['guides/deploying-and-using-ai', 'guides/data-and-model-sovereignty', 'guides/securing-ai-systems'] },
  'briefings/strategy': { hl: 'strategy', use: 'Define what AI is for, prioritise use cases and agree a route from pilot to scale.', next: 'Work through the six steps in Section 3.4 (summarised in Appendix A) and draft a one-page strategy.', pairs: ['guides/writing-an-ai-strategy-document', 'briefings/readiness', 'appA'] },
  'guides/finding-and-shortlisting-ai-use-cases': { hl: 'strategy', use: 'Gather a wide set of AI ideas, with prompts by function and role, and narrow them to a shortlist the business can plan around.', next: 'Fix the idea lenses from your goals, then open an intake form and book the first workshop.', pairs: ['briefings/strategy', 'guides/writing-an-ai-strategy-document', 'appA'] },
  'guides/writing-an-ai-strategy-document': { hl: 'strategy', use: 'Write the strategy document, or review an existing one: what each of the twelve sections must show and how much detail belongs in it.', next: 'Draft the one-sentence ambition and the three to five priorities, then test them against the review prompts.', pairs: ['briefings/strategy', 'guides/finding-and-shortlisting-ai-use-cases', 'briefings/readiness'] },
  'briefings/readiness': { hl: 'readiness', use: 'Find the constraint that holds AI back, using eight pillars, five levels and a risk view.', next: 'Choose a light, standard or deep approach, then follow the seven stages in the next chapter.', pairs: ['guides/using-the-readiness-assessment', 'briefings/governance'] },
  'guides/using-the-readiness-assessment': { hl: 'readiness', use: 'Run an assessment from framing to repeat, and turn the results into a plan.', next: 'Hold the sponsor conversation and agree the targets before anyone scores.', pairs: ['briefings/readiness', 'briefings/strategy', 'guides/templates'] },
  'briefings/literacy': { hl: 'literacy', use: 'Plan tiered training by audience and meet the AI literacy duty where it applies.', next: 'List your audiences and what each needs to know. Start with an acceptable-use briefing for everyone.', pairs: ['guides/templates', 'briefings/adoption-change-management'] },
  'briefings/adoption-change-management': { hl: 'adoption', use: 'Get from pilot to production: operating model, change method and champions.', next: 'Name an owner for adoption on each live pilot and plan how its users will hear about it.', pairs: ['briefings/literacy', 'briefings/project-lifecycle'] },
  'briefings/responsible-ai': { hl: 'responsible ethics compliance governance', use: 'See how ethics, compliance and governance fit together as one organisational state.', next: 'Ask who owns each of the three in your organisation today.', pairs: ['briefings/ethics', 'briefings/compliance', 'briefings/governance'] },
  'briefings/ethics': { hl: 'ethics', use: 'Ask "is it right?" as well as "is it lawful?", and test for bias.', next: 'Write an impact note for one live or planned system (template 6).', pairs: ['guides/templates', 'briefings/trustworthy-ai'] },
  'briefings/compliance': { hl: 'compliance', use: 'Choose a standard, build a compliance programme and see how this framework maps to ISO/IEC 42001.', next: 'Start an AI system register (template 4).', pairs: ['briefings/regulation', 'guides/templates'] },
  'briefings/governance': { hl: 'governance', use: 'Decide who decides, who is accountable, and how AI risk is managed.', next: 'Fill in the roles on Governance on a page.', pairs: ['guides/governance-on-a-page', 'briefings/responsible-ai'] },
  'briefings/regulation': { hl: 'compliance', use: 'See what applies to a UK organisation, then the EU AI Act, existing UK law and sector rules.', next: 'List your AI systems, mark any with an EU connection, and ask a legal expert which obligations apply.', pairs: ['briefings/compliance', 'guides/deploying-and-using-ai'] },
  'briefings/project-lifecycle': { hl: 'project', use: 'Add AI checkpoints and gate evidence to the delivery lifecycle you already have.', next: 'Map the five stages onto your own lifecycle and agree the evidence for each gate.', pairs: ['briefings/trustworthy-ai', 'appB'] },
  'briefings/trustworthy-ai': { hl: 'trustworthy', use: 'Define what trustworthy means for one system and how to evidence it.', next: 'For one system, list the evidence you could show at sign-off.', pairs: ['briefings/project-lifecycle', 'briefings/ethics'] },
  'guides/deploying-and-using-ai': { hl: 'project compliance', use: 'If you buy or use AI someone else built: know your role, vendor terms and deployer duties.', next: 'Complete a supplier check (template 7) for the AI tool your people use most.', pairs: ['guides/templates', 'briefings/compliance'] },
  'guides/governance-on-a-page': { hl: 'governance', use: 'Adapt a ready-made set of roles, a RACI, decision thresholds and an escalation route.', next: 'Rename the roles to match your people, then name one owner and one approver.', pairs: ['briefings/governance', 'guides/templates'] },
  'guides/templates': { hl: 'all', use: 'Start from twelve draft records: policy, register, risk log, impact note and more.', next: 'Begin with the scope statement, the acceptable-use policy and the register.', pairs: ['guides/governance-on-a-page', 'guides/smaller-organisations'] },
  'guides/smaller-organisations': { hl: 'all', use: 'Use a scaled-down version of the framework: five documents, not fifty.', next: 'This week, write the one-page vision note and the acceptable-use policy.', pairs: ['guides/templates', 'briefings/literacy'] },
  'guides/consolidated-reference': { hl: 'all', use: 'Scan one master list of actions, merged across all the chapters.', next: 'Use it as a prompt for judgement, not a scorecard. Mark what you will do, defer and decline.', pairs: ['appB', 'guides/templates'] },
};
if (STYLED) for (const [k, v] of Object.entries(META_AUTHOR)) Object.assign(META[k], v);
// Where each chapter sits on the essential route (see the chapter Putting the framework into action).
const ROUTE_STEP = {
  'briefings/governance': 'Step 1: accountability', 'guides/governance-on-a-page': 'Step 1: accountability',
  'briefings/responsible-ai': 'Step 2: scan and set rules', 'briefings/ethics': 'Step 2: scan and set rules', 'briefings/compliance': 'Step 2: scan and set rules',
  'briefings/regulation': 'Steps 2 and 7: scan and rules, and checks in delivery', 'guides/data-and-model-sovereignty': 'Steps 2 and 7: scan and rules, and checks in delivery',
  'briefings/strategy': 'Step 3: strategy', 'guides/writing-an-ai-strategy-document': 'Step 3: strategy',
  'briefings/readiness': 'Step 4: readiness, repeated every 6 to 12 months', 'guides/using-the-readiness-assessment': 'Step 4: readiness, repeated every 6 to 12 months',
  'briefings/literacy': 'Step 5: people', 'briefings/adoption-change-management': 'Step 5: people', 'guides/human-centred-ai-adoption': 'Step 5: people',
  'guides/finding-and-shortlisting-ai-use-cases': 'Step 6: pilots',
  'briefings/project-lifecycle': 'Step 7: delivery, with gates G1 to G4', 'guides/evaluating-ai-systems': 'Step 7: delivery', 'guides/securing-ai-systems': 'Step 7: delivery',
  'guides/deploying-and-using-ai': 'Step 7: delivery', 'guides/choosing-an-approach-and-a-model': 'Step 7: delivery', 'guides/microsoft-copilot-case-study': 'Step 7: delivery',
  'briefings/trustworthy-ai': 'Step 7: delivery', 'guides/measuring-ai-success': 'Steps 7 and 8: delivery and portfolio',
  'guides/scaling-ai-operating-model-portfolio-and-cost': 'Step 8: portfolio, with checkpoints 2 and 3',
  'guides/smaller-organisations': 'Steps 1 to 6, scaled down',
};
if (STYLED) for (const [k, v] of Object.entries(ROUTE_STEP)) META[k].step = v;
const ROUTES = [
  // A plain string is a group heading. The groups follow where an organisation is on the journey.
  'Just starting',
  ['We want a step-by-step route to follow', ['guides/putting-the-framework-into-action', 'guides/smaller-organisations'], 'briefings/strategy'],
  ['We are new to AI and need the vocabulary', ['guides/ai-foundations', GLOSS], 'briefings/strategy'],
  ['The board wants an AI plan', ['briefings/strategy', 'appA'], 'briefings/readiness'],
  ['We want to see where AI could help each team or role', ['guides/finding-and-shortlisting-ai-use-cases'], 'briefings/strategy'],
  ['We want to know where we stand today', ['briefings/readiness', 'guides/using-the-readiness-assessment'], 'briefings/strategy'],
  'Early or informal use',
  ['Staff use AI tools without a policy, or accountability is unclear', ['guides/governance-on-a-page', 'briefings/literacy'], 'guides/templates'],
  ['We buy or use AI that others built, such as Copilot or ChatGPT', ['guides/deploying-and-using-ai', 'guides/microsoft-copilot-case-study'], 'briefings/literacy'],
  ['We are worried about security or data leaving the organisation', ['guides/securing-ai-systems', 'guides/data-and-model-sovereignty'], 'briefings/governance'],
  ['A regulation or deadline is coming', ['briefings/regulation'], 'briefings/compliance'],
  ['We have to choose between tools, approaches or models', ['guides/choosing-an-approach-and-a-model', 'guides/evaluating-ai-systems'], 'guides/scaling-ai-operating-model-portfolio-and-cost'],
  'Piloting',
  ['We are about to deliver a specific AI project', ['briefings/project-lifecycle', 'appB'], 'briefings/trustworthy-ai'],
  ['Our pilots are not reaching production', ['briefings/adoption-change-management', 'briefings/project-lifecycle'], 'briefings/readiness'],
  ['We built it and people are not using it', ['briefings/adoption-change-management', 'guides/human-centred-ai-adoption'], 'briefings/governance'],
  ['We cannot show that a system works or is worth its cost', ['guides/measuring-ai-success', 'guides/evaluating-ai-systems'], 'guides/scaling-ai-operating-model-portfolio-and-cost'],
  'Live and scaling',
  ['We have several AI systems and need an inventory and a portfolio view', ['guides/scaling-ai-operating-model-portfolio-and-cost', 'guides/finding-and-shortlisting-ai-use-cases'], 'guides/templates'],
  ['We are scaling and need an operating model', ['guides/scaling-ai-operating-model-portfolio-and-cost', 'briefings/adoption-change-management'], 'briefings/governance'],
  ['We need assurance on systems that are already live', ['guides/evaluating-ai-systems', 'guides/securing-ai-systems'], 'guides/measuring-ai-success'],
  ['A live system has drifted, failed or caused an incident', ['guides/evaluating-ai-systems', 'guides/templates'], 'briefings/governance'],
  ['We want to work towards ISO/IEC 42001', ['briefings/compliance'], 'guides/templates'],
  ['We supply or work with the UK public sector', ['appD', 'briefings/regulation'], 'briefings/compliance'],
];
const TOOLS = [
  ['Build a strategy in six steps', 'appA'], ['See every activity to consider', 'appB'],
  ['Twelve draft templates', 'guides/templates'], ['Roles, RACI and escalation', 'guides/governance-on-a-page'],
  ['Map to ISO/IEC 42001', 'briefings/compliance'],
];

if (REF) {
  PARTS.length = 0; APPENDICES.length = 0;
  PARTS.push({ name: 'The consolidated reference', blurb: '', items: ['guides/consolidated-reference'] });
}

// ---- content loading ----------------------------------------------------------------------
const read = (p) => readFileSync(resolve(ROOT, p), 'utf8').replace(/\r\n/g, '\n');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const PAIR = String.raw`\[Word\]\(\/downloads\/[^)]*\) or \[PDF\]\(\/downloads\/[^)]*\)`;

const RESOURCES = JSON.parse(read('scripts/book/resource-links.json'));
// Links the first mention, in each chapter, of a named standard or framework that has a known address.
function autolink(html) {
  const used = new Set();
  const keys = Object.keys(RESOURCES).sort((a, b) => b.length - a.length);
  let skip = 0;
  return html.split(/(<[^>]+>)/).map((tok) => {
    if (tok.startsWith('<')) {
      if (/^<(a|h[1-6]|svg|figcaption|code)[\s>]/.test(tok)) skip++;
      else if (/^<\/(a|h[1-6]|svg|figcaption|code)>/.test(tok)) skip = Math.max(0, skip - 1);
      return tok;
    }
    if (skip) return tok;
    for (const k of keys) {
      if (used.has(k) || !tok.includes(k)) continue;
      used.add(k);
      tok = tok.replace(k, `<a href="${RESOURCES[k]}">${k}</a>`);
    }
    return tok;
  }).join('');
}

// Alt text for the delivery figures; the caption comes from the Markdown alt text.
// Figure images: use the greyscale version in scripts/book/assets/grey when there is one (the website keeps the colour originals).
// Extra styles for the practical guide: part labels, and thin neutral underlines on links.
const REFCSS = `.partlabel{font-weight:800;font-size:8.5pt;letter-spacing:.14em;text-transform:uppercase;color:#ff5c35;border-top:1.4pt solid #1d2125;padding-top:2mm;margin:0 0 4mm}.tpart{font-weight:800;font-size:8pt;letter-spacing:.14em;text-transform:uppercase;color:#ff5c35;margin:4mm 0 .8mm}.prose>hr{display:none}.prose a{text-decoration-color:#6b7278;text-decoration-thickness:.5pt;text-underline-offset:1.3pt}`;
const CCBY = pathToFileURL(resolve(ROOT, 'scripts', 'book', 'assets', 'cc-by-nd.svg')).href;
const GIMG = (f) => { const g = resolve(ROOT, 'scripts', 'book', 'assets', 'grey', f); return existsSync(g) ? pathToFileURL(g).href : IMG(f); };
const DELIVERY_ALT = {
  'delivery-build-run-loop.svg': 'A figure-eight loop. The left loop, labelled build, runs through initiate and plan, design, develop and train, and test and evaluate. The right loop, labelled run, runs through operate, monitor, and update and retrain. The two loops cross at release, which carries gate G3, and at feedback, where incidents, drift and new needs return to the build loop.',
  'delivery-adoption-journey-short.svg': 'An example adoption journey in three overlapping phases, Foundations, Scale and Embed, drawn as a grid. Five rows give the activity in each phase: direction and use cases, readiness and foundations, people and change, Responsible AI and security, and delivery and evidence. A gate at the end of each phase asks whether the organisation is ready to pilot, ready to scale, and then whether to continue, change or stop. A closing band says to re-assess readiness every 6 to 12 months and review the strategy at least annually. Each cell names the sections that cover it.',
  'delivery-adoption-journey-new-short.svg': 'An example adoption journey in three overlapping phases, Foundations, Scale and Embed, drawn as a grid. Five rows give the activity in each phase: direction and use cases, readiness and foundations, people and change, Responsible AI and security, and delivery and evidence. A gate at the end of each phase asks whether the organisation is ready to pilot, ready to scale, and then whether to continue, change or stop. A closing band says to re-assess readiness every 6 to 12 months and review the strategy at least annually. Each cell names the sections that cover it.',
  'delivery-evidence-model-short.svg': 'The DeLone and McLean model extended for AI, drawn as a grid of boxes. Context and task fit at the top feeds three quality boxes: system quality, information quality and service quality. These feed a dashed box, trust, safety and risk, where unresolved risk blocks release. Below it, use and intention to use and user satisfaction influence each other, and both lead to net benefits, defined as value minus cost and harm. Dotted feedback arrows return from net benefits to use and to user satisfaction.',
  'delivery-evidence-scorecard.svg': 'The DeLone and McLean model extended for AI, drawn as a grid of boxes. Context and task fit at the top feeds three quality boxes: system quality, information quality and service quality. These feed a dashed box, trust, safety and risk, where unresolved risk blocks release. Below it, use and intention to use and user satisfaction influence each other, and both lead to net benefits, defined as value minus cost and harm. Dotted feedback arrows return from net benefits to use and to user satisfaction. A row of five boxes shows that the scorecard is used at each lifecycle stage, from initiate to decommission.',
  'delivery-operating-model.svg': 'An illustrative AI operating model drawn as seven stacked boxes joined by arrows: 1, strategy and direction; 2, opportunity identification; 3, assessment and approval; 4, design and delivery; 5, deployment and adoption; 6, operate and monitor; and 7, review and improve, which is highlighted. A dashed arrow returns from review to strategy, labelled lessons and decisions feed back. A dashed box to the right, headed across every stage, lists governance and accountability; risk, controls and assurance; people, literacy and change; data and security; and measurement and evidence.',
  'delivery-adoption-tube-map.svg': 'The adoption journey drawn as a route map. Enterprise foundations, set up once and then reviewed, run down a shared line: set direction; name an accountable executive and working group; start the AI inventory; publish the AI policy and principles; brief staff and nominate a champion; assess readiness; open a front door for ideas; and choose two or three pilots. Early pilots run on a fast path, which means quick experimentation in a sandbox with non-production data and proportionate controls, not fewer controls; pilots that stop are shown as a terminus. A pilot that works enters the project lifecycle, which is repeated for each project and drawn as five bands: Discovery or initiate and plan, a shared stop for all three lines; Alpha or design, develop and train; Beta or deploy; Live or operate and monitor, as a service under existing processes; and Retirement or decommission. Three lines run through the lifecycle, Adopt an assistant, Build a solution and Enable a feature you already own, each with its own stops in the Alpha and Beta bands, and dashed gate bars between the bands carry the evidence each gate needs. A dashed feedback line returns from the end to the start. An S marker shows the seven essentials for a smaller organisation.',
  'delivery-lifecycle-practical.svg': 'A grid with five stages across the top: initiate and plan, design, deploy, operate and monitor, and decommission. Four gates sit between and after the stages, with who decides at each: a broad group, a technical owner, an operational cluster, and a steering group. Below are groups in four bands. Direct and decide: the sponsor, board and governance group, and the system owner. Deliver: delivery and project management, data and models, software and operations, and quality and test, with numbered hand-offs between them. Enterprise checks: architecture and security, legal, data protection and supply, and assurance, risk and audit. People and adoption: change, users and service. AI-specific work is shaded, and enterprise checks have dashed outlines.',
  'delivery-lifecycle-full.svg': 'A grid with five stages across the top: initiate and plan, design, deploy, operate and monitor, and decommission. Four gates sit between and after the stages, with who decides at each: a broad group, a technical owner, an operational cluster, and a steering group. Below are groups in four bands. Direct and decide: board and accountable executive, AI governance committee and AI lead, and business and system owner. Deliver: delivery and project management, data engineering, data science, model operations, software development, infrastructure and service operations, and quality and test, with six numbered hand-offs between them. Enterprise checks: architecture and security, legal and data protection, procurement, assurance and risk, and internal audit. People and adoption: change and service, user research, and users. AI-specific lifecycles are shaded, and enterprise checks have dashed outlines.',
};
let figN = 0, frameworkFig = 0, FIGS = {}, SECS = [];
// Chapters set slightly tighter because their last page was nearly empty (found by pages.py, kept across passes).
const TIGHT = new Set();
// Chapters that discuss the framework box by box repeat the diagram so the reader need not turn back.
const REPEAT_FIG = new Set();
const FIGKEY = {};
const figureK = (m, svg, title) => { const k = (m.match(/\/images\/([\w-]+)\./) || [])[1]; const h = figure(svg, title); if (k) FIGKEY[k] = figN; return h; };
const resolveFigKeys = (html) => html.replace(/\{\{FIG(PAGE)?:([a-z][\w-]*)\}\}/g, (_, pg, k) => { if (!FIGKEY[k]) throw new Error('Unknown figure key: ' + k); return pg ? `{{FIGPAGE:${FIGKEY[k]}}}` : String(FIGKEY[k]); });
const figure = (svg, title) => { figN++; return `<figure class="fig" id="fig${figN}">${svg}<figcaption><b>Figure ${figN}.</b> ${title}</figcaption></figure>`; };
function loadMd(rel) {
  const raw = STYLED ? read(`internal/marketing/restyled/${rel}.md`) : read(`content/${rel}.md`);
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const fm = Object.fromEntries(m[1].split('\n').map((l) => l.match(/^(\w+):\s*"?(.*?)"?$/)).filter(Boolean).map((x) => [x[1], x[2]]));
  let body = m[2];
  const sub = (body.match(/^### (.+)$/m) || [])[1] || '';
  body = body.replace(/^# .+\n/m, '').replace(/^### .+\n/m, '').replace(/^\s*---\s*\n/, '')
    // pointers to downloads and site pages mean nothing on paper; point at the book's own appendices
    .replace(new RegExp(`Download the one-page version: ${PAIR}`, 'g'), 'The one-page version is in Appendix A')
    .replace(new RegExp(`download the one-page version: ${PAIR}`, 'g'), 'see the one-page version in Appendix A')
    .replace(new RegExp(`a one-page download \\(${PAIR}\\)`, 'g'), 'a one-page version (Appendix A)')
    .replace(new RegExp(PAIR, 'g'), 'see Appendix A')
    .replace(/the \*Blueprint\* on the guide's Apply page/g, 'the *Blueprint* (Appendix B)');
  let html = marked.parse(body, { gfm: true }).replace(/<h1[^>]*>[\s\S]*?<\/h1>\s*/, '');
  html = html
    .replace(/<p>\s*<img[^>]*framework-simple\.(?:png|svg)[^>]*>\s*<\/p>/g, () => {
      if (frameworkFig && REPEAT_FIG.has(rel)) return figure(frameworkSvgRef(null), `The AI Adoption Framework (repeated from Figure ${frameworkFig})`);
      if (frameworkFig) return `<p class="figref">The framework diagram is shown in Figure ${frameworkFig} (page {{FIGPAGE:${frameworkFig}}}).</p>`;
      const secNum = (re) => { const m = body.match(new RegExp('^## (\\d+)\\. ' + re, 'm')); return m ? 'Section ' + m[1] : ''; };
      const FREFS = REF ? { strategy: secNum('AI strategy'), readiness: secNum('AI readiness'), literacy: secNum('AI literacy'), adoption: secNum('AI change management'), ethics: secNum('AI ethics'), compliance: secNum('AI compliance'), governance: secNum('AI governance'), project: secNum('The AI project'), trustworthy: secNum('The AI project'), value: secNum('The AI project') } : null;
      const f = figure(REF ? `<div style="width:82%;margin:0 auto">${frameworkSvgRef(FREFS)}</div>` : frameworkSvgRef(null), 'The AI Adoption Framework'); frameworkFig = figN; return f;
    })
    .replace(/<p>\s*<img[^>]*framework-levels\.png[^>]*>\s*<\/p>/g, () => figure(levelsSvg(), 'Three levels of responsibility'))
    .replace(/<p>\s*<img src="\/images\/use-case-process-flow\.png" alt="([^"]*)"[^>]*>\s*<\/p>/g, (_, alt) => figureK(_, useCaseFlowSvg(), alt))
    .replace(/<p>\s*<img src="\/images\/modern-ai\.svg" alt="([^"]*)"[^>]*>\s*<\/p>/g, (_, alt) => figureK(_, modernAiSvg(), alt))
    .replace(/<p>\s*<img src="\/images\/ai-data-hierarchy\.svg" alt="([^"]*)"[^>]*>\s*<\/p>/g, (_, alt) => figureK(_, aiDataHierarchySvg(), alt))
    .replace(/<p>\s*<img src="\/images\/uk-rules-decision-tree\.png" alt="([^"]*)"[^>]*>\s*<\/p>/g, (_, alt) => figureK(_, ukRulesTreeSvg(), alt))
    .replace(/<p>\s*<img src="\/images\/(readiness-assessment-process\.svg)" alt="([^"]*)"[^>]*>\s*<\/p>/g, (_, f, alt) => figureK(_, `<img class="tall" src="${GIMG(f)}" alt="">`, alt))
    .replace(/<p>\s*<img src="\/images\/(delivery-[a-z-]+\.svg)" alt="([^"]*)"[^>]*>\s*<\/p>/g, (_, f, alt) => figureK(_, `<img${/loop|scorecard|short|operating-model/.test(f) && !/journey/.test(f) ? '' : ' class="tall"'}${/journey-new/.test(f) ? ' style="width:76%"' : /operating-model/.test(f) ? ' style="width:80%"' : ''} src="${IMG(f)}" alt="${DELIVERY_ALT[f]}">`, alt))
    .replace(/<p>\s*<img src="\/images\/(strategy-[a-z-]+\.png)" alt="([^"]*)"[^>]*>\s*<\/p>/g, (_, f, alt) => figureK(_, `<img src="${GIMG(f)}" alt="">`, alt))
    .replace(/<a href="(?!https?:|mailto:)[^"]*">([\s\S]*?)<\/a>/g, '$1')
    .replace(/<li>([\s\S]*?)<\/li>/g, (li) => {
      const urls = [...li.matchAll(/<a href="(https?:\/\/[^"]+)">/g)].map((m) => m[1]).filter((u, i, all) => all.indexOf(u) === i);
      return urls.length && !STYLED ? li.replace(/<\/li>$/, urls.map((u) => `<span class="url">${esc(u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''))}</span></li>`).join('')) : li;
    })
    .replace(/<input[^>]*type="checkbox"[^>]*>/g, '<span class="cb"></span>')
    .replace(/<table>/g, '<div class="tw"><table>').replace(/<\/table>/g, '</table></div>');
  if (REF) html = html.replace(/The Blueprint is the single list/, 'The Blueprint (Appendix B of the full book, <em>AI Adoption and Delivery: The handbook</em>) is the single list').replace(/The Blueprint sets out/, 'The Blueprint in the full guide sets out');
  html = autolink(html);
  // Reference lists and the closing disclaimer are set a little smaller, so chapter endings do not spill onto a near-empty page.
  html = html.replace(/(<p><strong>Find out more<\/strong><\/p>)([\s\S]*?)(?=<h2|<h3|<hr|$)/g, (_, h, body) => h + body.replace(/<p>/g, '<p class="ref">'));
  html = html.replace(/(<h2[^>]*>(?:\d+\.\s*)?(?:Key references|Further resources|References and further reading|References|Full reference list|Where to find the sources)<\/h2>)([\s\S]*?)(?=<h2|<hr|$)/g, (_, h, body) => h + body.replace(/<p>/g, '<p class="ref">'))
    .replace(/<hr>\s*<p>(<em>[\s\S]*?<\/em>)<\/p>\s*$/, '<hr><p class="disc">$1</p>');
  return { rel, title: fm.title, summary: fm.summary || '', sub, html };
}

function blueprint() {
  const j = (f) => JSON.parse(read(`content/data/${f}`));
  const matrix = j('enterprise-project-matrix.json'), tiers = j('blueprint-tiers.json').items, life = j('project-lifecycle.json'), gates = j('gates.json').gates;
  const order = ['strategy', 'readiness', 'literacy', 'adoption', 'ethics', 'compliance', 'governance'];
  const topics = order.map((n) => matrix.topics.find((t) => t.node === n));
  const org = topics.map((t) => {
    const acts = t.enterprise.map((a, i) => ({ a, start: tiers[`org:${t.node}:${i}`] === 'foundations', i })).sort((x, y) => Number(!x.start) - Number(!y.start) || x.i - y.i);
    return `<h3>${esc(t.topic)}</h3><ul class="checks">${acts.map((x) => `<li><span class="cb"></span>${x.start ? '<b class="start">Start here</b>' : ''}${esc(x.a)}</li>`).join('')}</ul>`;
  }).join('');
  const rows = order.map((n) => life.rows.find((r) => r.node === n));
  const grid = life.stages.map((st) => {
    const items = rows.flatMap((r) => (r.cells[st.key] || []).map((c) => `<li><b>${esc(r.topic)}:</b> ${esc(c)}</li>`));
    return items.length ? `<h3>${esc(st.name)}${st.scored ? '' : ' (lead-in)'}</h3><ul class="checks">${items.map((i) => i.replace('<li>', '<li><span class="cb"></span>')).join('')}</ul>` : '';
  }).join('');
  const gt = `<table><thead><tr><th>Sign-off gate</th><th>Typical evidence</th></tr></thead><tbody>${gates.map((g) => `<tr><td>${esc(g.gate)}</td><td>${esc(g.evidence)}</td></tr>`).join('')}</tbody></table>`;
  return { org, grid, gt };
}

const FRONT = STYLED ? FRONT_AUTHOR : {
  aboutLede: "This guide brings Analytics8's AI Adoption Framework together in one book, with the tools to put it to work.",
  aboutBody1: "It draws on lessons learned from helping organisations adopt AI, and is based on named standards and regulation rather than generic advice, including ISO/IEC 42001, the NIST AI Risk Management Framework, the EU AI Act, UK GDPR and the ICO's AI and Data Protection Risk Toolkit.",
  aboutBody2: 'It is written for organisations at any stage, from those just starting out to those running and scaling live systems. It is a guide, not a final answer. The templates, checklists and assessments are prompts for judgement. Working through them improves your chances of successful adoption but does not guarantee it.',
  guidesLede: 'You do not need to read it in order. Four devices help you find your way and act.',
  mapLede: 'Each part of the book sits in one place on the map. Use it to find the chapters for the part you need.',
  devices: [
    ['Find your route.', 'The next page matches common situations to the chapters that help, in the order to read them.'],
    ['The locator.', 'Every chapter opens with a strip showing where it sits in the framework. The highlighted boxes are the ones the chapter covers.'],
    ['Use it to, do this next.', 'The panel under each chapter title says what the chapter is for, one thing to do once you have read it, and the chapters it pairs with.'],
    ['The toolkit.', 'Part 5 and the appendices hold the working material: roles, templates, the strategy steps and the blueprint.'],
  ],
  frameworkPara: 'The framework is shown in Figure 1 (page {{FIGPAGE:1}}) and explained in Chapter 1. The chapters that follow take it one box at a time.',
  routesLede: 'Find your situation, read the chapters named first, then those that follow.',
};

// ---- page furniture -----------------------------------------------------------------------
// Inline the header logo: margin-box backgrounds are not reliably loaded from a file URL.
const HDR_LOGO = 'data:image/png;base64,' + readFileSync(resolve(ROOT, 'public', 'images', 'logo-analytics8-print.png')).toString('base64');
const routeMapPages = (pre = 'route-map') => [pre + '-1', pre + '-2'].map((n) => {
  // Inline SVGs share the document ID namespace, including their arrow markers.
  const svg = readFileSync(resolve(ROOT, 'internal/marketing/route-map', n + '.svg'), 'utf8')
    .replace(/\bid="([^"]+)"/g, (_, id) => `id="${n}-${id}"`)
    .replace(/url\(#([^)]+)\)/g, (_, id) => `url(#${n}-${id})`);
  return `<section class="routemap bleed">${svg}</section>`;
}).join('');
const pageRule = (name, label, size = 'A4') => `@page ${name}{size:${size};margin:21mm 20mm 19mm 20mm;
 @top-left{content:'';width:34mm;background:url(${HDR_LOGO}) no-repeat left center;background-size:30mm auto}
 @top-right{content:"${label.replace(/"/g, '')}";font:8pt Arial;color:#6b7278;vertical-align:middle}
 @bottom-left{content:"Analytics8  |  ${FOOT}";font:7.5pt Arial;color:#6b7278}
 @bottom-right{content:counter(page);font:8pt Arial;color:#1d2125;font-weight:700}}`;

function buildRef(pages, state) {
  const c0 = state.md["guides/consolidated-reference"];
  // Sections are numbered "N. Title" in the Markdown; the template shows "Section N: Title" in Title Case.
  const secs = [...c0.html.matchAll(/<h2[^>]*>(?:\d+\.\s*)?([\s\S]*?)<\/h2>/g)].map((m, i) => ({ n: i + 1, key: m[1].replace(/<[^>]+>/g, ''), title: titleCase(m[1].replace(/<[^>]+>/g, '')) }));
  SECS = secs.map((x) => `Section ${x.n}: ${x.title}`);
  if (PARTS_G.some((p) => !secs.some((x) => x.key.startsWith(p.key)))) throw new Error('A part heading was not found in the guide');
  let cur = -1;
  for (const x of secs) { const pi = PARTS_G.findIndex((p) => x.key.startsWith(p.key)); if (pi >= 0) cur = pi; x.p = cur; }
  let k = 0, shown = -1;
  const body = c0.html.replace(/<h2[^>]*>[\s\S]*?<\/h2>/g, () => {
    const x = secs[k++];
    const first = x.p !== shown; // the part title is shown only where a part starts; later sections run on
    const brk = x.p !== shown ? (shown = x.p, x.p ? '</div></section>' + guideDivider(PARTS_G[x.p]) + '<section class="chapter"><div class="prose">' : '') : '';
    // Each section is wrapped so that a section whose last page is nearly empty can be set slightly tighter (see TIGHT).
    return `${k > 1 ? '</div>' : ''}${brk}<div class="sec${TIGHT.has(`Section ${x.n}: ${x.title}`) ? ' tight' : ''}">${first ? `<div class="pt">${PARTS_G[x.p].label.replace(/&/g, '&amp;')}</div>` : ''}<h2 id="s${k}">Section ${x.n}: ${esc(x.title)}</h2>`;
  }) + '</div>';
  const sec = (x) => `Section ${x.n}: ${x.title}`;
  const pgOf = (t) => (pages && pages.sec ? pages.sec[t] || '' : '');
  const row = (x) => `<a class="tr" href="#s${x.n}"><span class="tt">${x.n}. ${esc(x.title)}</span><span class="tp">${pgOf(sec(x))}</span></a>`;
  const toc = PARTS_G.map((p, i) => `<div class="tpart">${p.label.replace(/&/g, '&amp;').toUpperCase()}</div>${secs.filter((x) => x.p === i).map(row).join('')}`
    + (i === PARTS_G.length - 1 ? `<div class="tr"><span class="tt">${secs.length + 1}. Route Map Pull-Out: Two Pages to Print and Pin Up</span><span class="tp">${pages && pages.rm ? pages.rm : ''}</span></div>` : '')).join('');
  const html = `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>${GUIDE_TITLE}</title><style>${BRAND}${COVER_CSS}${BOOK_CSS}${REFCSS}${GUIDE_CSS}</style></head><body>
${guideCover()}
<section class="toc"><img class="logo" src="${pathToFileURL(resolve(ROOT, 'scripts', 'book', 'assets', 'guide', 'logo-dark.png')).href}" alt="Analytics8"><h2 class="pg">Contents</h2>${toc}</section>
${guideAbout()}
<section class="gf"><h2 class="pg">About this guide</h2>
  <p class="lede">A practical guide to adopting AI well: what to know, what to do, and a checklist to work from.</p>
  <p>This guide provides an overview of AI adoption, which here means bringing AI into everyday work in a way that lasts. This involves understanding the different aspects of AI adoption, including strategy, readiness, people, governance, security and the delivery of each AI system. All of these are covered in the guide.</p>
  <p>The guide is written for the executives who sponsor AI, the people who lead or govern it and the managers who have to make it work, and assumes no specialist knowledge. It follows the Analytics8 AI Adoption Framework (Figure 1) and has two parts. <b>Part 1, Foundations</b> (Sections 1 to 4), explains what AI adoption involves, gives the vocabulary and summarises the evidence on what works and what fails. <b>Part 2, Putting It into Practice</b> (Sections 5 to 13), takes the framework one area at a time. Sections 5 to 12 each cover what the area is, what is involved, common challenges and practical steps, and key takeaways. The Checklist (Section 14) gathers the actions, and the nine marked "Start here" are the ones to take first.</p>
  <div class="note"><b>The figures at a glance.</b> Each shows the same subject from a different angle.<ul style="margin:1.5mm 0 0;padding-left:5mm"><li><b>Figure 1 - The Framework:</b> the parts of AI adoption and how they relate.</li><li><b>Figure 2 - The Journey:</b> what an organisation builds up over time.</li><li><b>Figure 3 - The Operating Model:</b> how AI work is run and governed day to day.</li><li><b>The Route Map</b> (the last pages, to print and pin up): what to do next on one project, and the evidence needed to pass each gate.</li></ul></div>
  <p>This guide is not the final answer. The checklist and the other prompts raise questions for your own judgement. Working through them improves the chances of successful adoption, but does not guarantee it. The full book <i>"AI Adoption &amp; Delivery: The Handbook"</i> is available from Analytics8, goes deeper and adds worked templates and assessments.</p>
  <div class="note plain"><b>Guidance only, not legal advice.</b> This guide is an informational overview and does not offer legal advice. Anything relating to regulation, including how a law applies to your organisation or system, is guidance that must be confirmed and approved by a legal expert before you rely on it. Regulation, standards, products and adoption data change quickly, so treat the content as a snapshot as of 2026 and check primary sources before relying on anything time-sensitive.</div>
  <p class="small"><b>Authorship and use of AI.</b> This content was written and curated by Paul Clough, Lead Data Science and AI Consultant at Analytics8 and Emeritus Professor at the University of Sheffield. AI tools assisted with its design, drafting and build, and all content has been reviewed by the author.</p>
  <p class="small">Published by Analytics8 | Edition: ${EDITION}</p>
  <p class="small"><a href="https://creativecommons.org/licenses/by-nd/4.0/"><img src="${CCBY}" alt="Creative Commons Attribution-NoDerivatives 4.0 International License" style="height:8mm;vertical-align:middle;margin-right:2.5mm"></a> Licensed under <a href="https://creativecommons.org/licenses/by-nd/4.0/" style="color:inherit">CC BY-ND 4.0</a>.</p></section>
${guideDivider(PARTS_G[0])}
<section class="chapter"><div class="prose">${callouts(body)}</div></section>
${routeMapPages()}
${guideBack()}</body></html>`;
  return resolveFigKeys(html).replace(/Figure (\d+) \(page \{\{FIGPAGE:\d+\}\}\)/g, '<a class="xr" href="#fig$1">Figure $1</a>').replace(/\{\{FIGPAGE:(\d+)\}\}/g, (_, n) => FIGS[n] || '');
}

function build(pages, state) {
  if (REF) return buildRef(pages, state);
  let n = 0;
  const numOf = {};
  PARTS.forEach((p) => p.items.forEach((rel) => { numOf[rel] = ++n; }));
  APPENDICES.forEach((a, i) => { numOf[a.key] = String.fromCharCode(65 + i); });
  const nm = (rel) => (rel.startsWith('app') ? `Appendix ${numOf[rel]}` : `Chapter ${numOf[rel]}`);
  const ttl = (rel) => (rel.startsWith('app') ? APPENDICES.find((a) => a.key === rel).title : state.md[rel].title.replace(/ Briefing$/, ''));
  const pg = (rel) => (pages && pages[numOf[rel]] ? ` (p. ${pages[numOf[rel]]})` : '');
  const ref = (rel) => `<a class="xr" href="#${anchorOf[rel] || apIdx[rel]}">${nm(rel)}: ${esc(ttl(rel))}${pg(rel)}</a>`;

  let css = '';
  PARTS.forEach((p) => p.items.forEach((rel) => { css += pageRule(`c${numOf[rel]}`, `Chapter ${numOf[rel]}  |  ${ttl(rel)}`); }));
  APPENDICES.forEach((a, i) => { css += pageRule(`ap${i}`, `Appendix ${numOf[a.key]}  |  ${a.title}`, 'A4'); });
  css += pageRule('front', FOOT);

  const opener = (label, bignum, title, sub, lede, meta) => `
    <div class="bignum">${bignum}</div><div class="ch-no">${label}</div>
    <h1>${esc(title)}</h1>${sub ? `<div class="ch-sub">${esc(sub)}</div>` : ''}${lede ? `<p class="lede">${esc(lede)}</p>` : ''}
    ${meta ? `<div class="glance"><div class="loc">${locatorSvg(meta.hl)}</div>
      <dl><dt>Use it to</dt><dd>${esc(meta.use)}</dd><dt>Do this next</dt><dd>${esc(meta.next)}</dd>${meta.step ? `<dt>On the route</dt><dd>${esc(meta.step)}</dd>` : ''}<dt>Pairs with</dt><dd>${meta.pairs.map(ref).join('<br>')}</dd></dl></div>` : ''}`;

  // Italic chapter names in the text become links to that chapter, with its page number at the first mention in each chapter.
  const anchorOf = {};
  PARTS.forEach((p) => p.items.forEach((rel) => { anchorOf[rel] = `c${numOf[rel]}`; }));
  APPENDICES.forEach((a, i) => { if (a.rel) anchorOf[a.rel] = `ap${i}`; });
  const apIdx = Object.fromEntries(APPENDICES.map((a, i) => [a.key, `ap${i}`]));
  // A title with a subtitle after a colon ("AI Regulation Briefing: EU & UK Focus") also matches its short form.
  const titled = Object.keys(anchorOf).flatMap((rel) => { const t = state.md[rel].title; return t.includes(':') ? [[rel, t], [rel, t.split(':')[0]]] : [[rel, t]]; })
    .sort((x, y) => y[1].length - x[1].length);
  const xref = (html, self) => {
    const seen = new Set();
    return html.replace(/<em>([^<]{4,120})<\/em>/g, (m, t) => {
      const hit = titled.find(([, title]) => esc(title).toLowerCase() === t.trim().toLowerCase());
      if (!hit || hit[0] === self) return m;
      const [rel] = hit;
      const pageKey = numOf[rel] || numOf[APPENDICES.find((a) => a.rel === rel)?.key];
      const pgNo = pages && pages[pageKey];
      const first = !seen.has(rel); seen.add(rel);
      return `<a class="xr" href="#${anchorOf[rel]}"><em>${t}</em>${first && pgNo ? `<span class="xp"> (p. ${pgNo})</span>` : ''}</a>`;
    });
  };
  // A short list of the sections in long chapters, so readers can see the shape of the chapter before they start.
  const inChapter = (html) => {
    const hs = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => m[1].replace(/<[^>]+>/g, '').trim())
      .filter((h) => !/^(\d+\.\s*)?(Key references|Further resources|References and further reading|References|Full reference list|Where to find the sources)$/i.test(h));
    return hs.length >= 6 ? `<div class="inch"><div class="inch-h">In this chapter</div><ul>${hs.map((h) => `<li>${h}</li>`).join('')}</ul></div>` : '';
  };

  let pn = 0;
  const body = PARTS.map((p) => {
    pn++;
    const chs = p.items.map((rel) => {
      const c = state.md[rel], i = numOf[rel];
      return `<section class="chapter${TIGHT.has(String(i)) ? ' tight' : ''}" id="c${i}" style="page:c${i}">${opener(`Chapter ${i}`, String(i).padStart(2, '0'), ttl(rel), c.sub, null, META[rel])}${inChapter(c.html)}<div class="prose">${xref(c.html, rel)}</div></section>${rel === 'guides/putting-the-framework-into-action' ? routeMapPages('route-map-handbook') : ''}`;
    }).join('\n');
    const list = p.items.map((rel) => `${p.groups?.[rel] ? `<li class="grp">${esc(p.groups[rel])}</li>` : ''}<li><span>${numOf[rel]}</span>${esc(ttl(rel))}</li>`).join('');
    return `<section class="part bleed"><div class="pnum">${pn}</div><div class="pn">Part ${pn}</div><h1>${esc(p.name)}</h1><p>${esc(p.blurb)}</p><ul>${list}</ul></section>\n${chs}`;
  }).join('\n');

  const bp = state.bp;
  const apps = APPENDICES.map((a, i) => {
    const k = `ap${i}`, label = `Appendix ${numOf[a.key]}`;
    if (a.key === 'appA') return `<section class="chapter appx" id="${k}" style="page:${k}">${opener(label, numOf[a.key], a.title, 'Building an AI strategy and roadmap, step by step', 'Six steps for the consultant, with the outcome of each step and a suggested way to gather the information. They are iterative, not strictly sequential, and each can produce a rough first version that is refined later.', null)}<div class="prose">${state.stepsHtml}</div></section>`;
    if (a.key === 'appB') return `<section class="chapter appx" id="${k}" style="page:${k}">${opener(label, numOf[a.key], a.title, 'Activities for the organisation and for each AI project', 'Things to consider, not a sequence. Not everything applies to every organisation, and most of it starts rough and is refined as you go. "Start here" marks the foundations worth doing early.', null)}<div class="prose"><h2>For the organisation</h2><p>Mark what you have, what you will do, and what you will deliberately leave out. Doing these improves your chances of adopting AI well. It does not guarantee it.</p>${bp.org}<h2>Sign-off gates and typical evidence</h2>${bp.gt}<h2>For a single AI project, by lifecycle stage</h2><p>The same topics applied to one project, placed at the stage where each activity usually happens. Map these stages onto the lifecycle you already run.</p>${bp.grid}<div style="break-before:page"><h2>The route on one page</h2><p>The grid shows the same route as the route map, by phase and area of work, with the three checkpoints at the end of each phase. It can be printed on its own. The phases overlap and the order within each is flexible, so it shows what typically happens together and does not set dates.</p>${figure(journeySvg(chRefs((r) => numOf[r], true), { W: 600, CH: 100, GH: 84 }).replace('<svg ', '<svg style="max-height:196mm" '), 'An example adoption journey. Ch and Chs are chapter numbers, as on the contents page. The phases overlap.')}</div></div></section>`;
    const c = state.md[a.rel];
    return `<section class="chapter appx${TIGHT.has(numOf[a.key]) ? ' tight' : ''}" id="${k}" style="page:${k}">${opener(label, numOf[a.key], a.title, c.sub, null, null)}<div class="prose">${xref(c.html, a.rel)}</div></section>`;
  }).join('\n');

  const trow = (rel) => `<a class="tr" href="#${anchorOf[rel] || apIdx[rel]}"><span class="tn">${numOf[rel]}</span><span class="tt">${esc(ttl(rel))}</span><span class="tp">${pages ? pages[numOf[rel]] || '' : ''}</span></a>`;
  const toc = PARTS.map((p, i) => `<div class="tpart">Part ${i + 1}: ${esc(p.name)}</div>${p.items.map(trow).join('')}`).join('')
    + `<div class="tpart">Appendices</div>${APPENDICES.map((a) => trow(a.key)).join('')}`
    + `<div class="tpart">Back matter</div><a class="tr" href="#index"><span class="tn"></span><span class="tt">Index</span><span class="tp">${pages && pages.__idxpage ? pages.__idxpage : ''}</span></a>`;
  const pgList = (a) => { const out = []; let i = 0; while (i < a.length) { let j = i; while (j + 1 < a.length && a[j + 1] === a[j] + 1) j++; out.push(j > i ? `${a[i]}-${a[j]}` : `${a[i]}`); i = j + 1; } return out.join(', '); };
  const ixData = (pages && pages.__idx) || {};
  const ixKeys = Object.keys(ixData).sort((x, y) => x.replace(/[^a-z0-9 ]/gi, '').toLowerCase().localeCompare(y.replace(/[^a-z0-9 ]/gi, '').toLowerCase()));
  let ixHtml = '', ixLetter = '';
  for (const k of ixKeys) {
    const L = k.replace(/[^a-z0-9]/gi, '').charAt(0).toUpperCase();
    if (L !== ixLetter) { ixLetter = L; ixHtml += `<div class="ixl">${L}</div>`; }
    ixHtml += `<div class="ixe"><span>${esc(k)}</span><span class="ixp">${pgList(ixData[k])}</span></div>`;
  }
  const indexSection = `<section class="front" id="index" style="page:front"><h2>Index</h2><p class="small">Page numbers show where a term is discussed. For terms that appear on many pages, only the main pages are listed.</p><div class="index">${ixHtml}</div></section>`;
  const routeRow = (r) => `<tr><td>${esc(r[0])}</td><td>${r[1].map(ref).join('<br>')}</td><td>${ref(r[2])}</td></tr>`;
  const routeGroups = []; for (const r of ROUTES) { if (typeof r === 'string') routeGroups.push(`<tr class="rg"><td colspan="3">${esc(r)}</td></tr>`); else routeGroups[routeGroups.length - 1] += routeRow(r); }
  const routes = `<table class="routes"><thead><tr><th>If this is you</th><th>Start with</th><th>Then</th></tr></thead>${routeGroups.map((g) => `<tbody>${g}</tbody>`).join('')}</table>`;
  const tools = `<table class="routes"><thead><tr><th>You want to</th><th>Go to</th></tr></thead><tbody>${TOOLS.map(([s, r]) => `<tr><td>${esc(s)}</td><td>${ref(r)}</td></tr>`).join('')}</tbody></table>`;

  // The foreword is its own page after "About"; the text is in restyled/foreword.md.
  const foreword = marked.parse(read('internal/marketing/restyled/foreword.md'));
  let html = `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>AI Adoption and Delivery: The handbook</title><style>${BRAND}${COVER_CSS}${BOOK_CSS}${css}</style></head><body>
${coverDark()}
<section class="front" style="page:front"><h2>About</h2>
  <div class="author-box"><div class="ab-h">Meet the author</div><img src="${ASSET('paul-clough.jpg')}" alt="Paul Clough"><div><p><b>Paul Clough</b> is Lead Data Science and AI Consultant at Analytics8 and Emeritus Professor at the University of Sheffield.</p><p class="ab-links"><a href="https://www.linkedin.com/in/paul-clough-b974a84/"><svg viewBox="0 0 16 16" width="4mm" height="4mm"><rect width="16" height="16" rx="2.5" fill="#1d2125"/><text x="8" y="12.4" text-anchor="middle" font-family="Arial" font-weight="700" font-size="10.5" fill="#fff">in</text></svg>LinkedIn profile</a><a href="https://scholar.google.co.uk/citations?hl=en&amp;user=YF03sCUAAAAJ&amp;view_op=list_works&amp;sortby=pubdate"><svg viewBox="0 0 16 16" width="4mm" height="4mm"><rect width="16" height="16" rx="2.5" fill="#1d2125"/><path d="M8 2.8 14 6.4 8 10 2 6.4Z" fill="#fff"/><path d="M4.3 8.9V11c0 1.6 7.4 1.6 7.4 0V8.9L8 11.1Z" fill="#fff"/></svg>Google Scholar</a></p></div></div>
  <p class="lede">${FRONT.aboutLede}</p>
  <p>${FRONT.aboutBody1}</p>
  <p>${FRONT.aboutBody2}</p>
  <div class="note plain"><b>Guidance only, not legal advice.</b> This guide is an informational overview and does not offer legal advice. Anything relating to regulation, including how a law applies to your organisation or system, is guidance that must be confirmed and approved by a legal expert before you rely on it. Regulation, standards, products and adoption data change quickly, so treat the content as a snapshot as of 2026 and check primary sources before relying on anything time-sensitive.</div>
  <p class="small"><b>Use of AI.</b> AI tools assisted with design, drafting, editing and build. This editorial revision is a draft awaiting the author's approval; source checks do not replace author or specialist review.</p>
  <p class="small">Published by Analytics8. Edition: ${EDITION}. Some chapters are still being reviewed and may change.</p>
  <p class="small license"><a href="https://creativecommons.org/licenses/by-nd/4.0/"><img src="${CCBY}" alt="Creative Commons Attribution-NoDerivatives 4.0 International License" style="height:8mm;vertical-align:middle;margin-right:2.5mm"></a> Licensed under <a href="https://creativecommons.org/licenses/by-nd/4.0/" style="color:inherit">CC BY-ND 4.0</a>.</p></section>
<section class="front" style="page:front"><h2>Foreword</h2><div class="prose">${foreword}</div></section>
<section class="front toc" style="page:front"><h2>Contents</h2>${toc}</section>
<section class="front" style="page:front"><h2>How to use this book</h2>
  <p>${FRONT.guidesLede}</p>
  <figure class="fig" style="margin:1mm 0"><div style="width:80%;margin:0 auto">${bookMapSvg((r) => numOf[r === 'glossary' ? GLOSS : r], true)}</div><figcaption><b>Map of the book.</b> Ch and Chs are chapter numbers, as on the contents page. The framework itself is Figure 1 (Chapter 1).</figcaption></figure>
  <div style="break-inside:avoid"><h3>Where to find the tools</h3>${tools}</div></section>
<section class="front" style="page:front"><h2>Find your route</h2><p class="lede">${FRONT.routesLede}</p>${routes}</section>
${body}
${apps}
${indexSection}
<section class="back bleed"><img src="${IMG('logo-analytics8-white.png')}" style="width:52mm">
  <h2>Put the framework to work</h2>
  <p>Analytics8 helps organisations turn AI ambition into responsible, working capability. Six engagements, one for each part of the framework:</p>
  <ul><li>AI Readiness Assessment</li><li>AI Strategy and Roadmap</li><li>AI Literacy Programme</li><li>AI Adoption and Change Management</li><li>Responsible AI: Governance, Compliance and Ethics</li><li>AI Project Delivery: Trustworthy AI by Design</li></ul>
  <div class="cta">analytics8.co.uk</div></section></body></html>`;
  if (ONLY.length) {
    const ids = new Set(ONLY.map((k) => {
      k = k.replace(/\\/g, '/').replace(/^.*restyled\//, '').replace(/\.md$/, ''); // accept a file name, with or without folder and .md
      if (/^\d+$/.test(k)) return `c${k}`;
      if (/^[A-Z]$/i.test(k)) return `ap${k.toUpperCase().charCodeAt(0) - 65}`;
      const rel = Object.keys(anchorOf).find((r) => r.includes(k)) || APPENDICES.find((a) => (a.rel || a.key).includes(k))?.key;
      const id = anchorOf[rel] || apIdx[rel];
      if (!id) throw new Error(`BOOK_ONLY: nothing matches "${k}". Use a chapter number, an appendix letter or a file name.`);
      return id;
    }));
    const picked = [...html.matchAll(/<section class="chapter[^>]*id="(c\d+|ap\d+)"[\s\S]*?<\/section>(?:\s*<section class="routemap bleed">[\s\S]*?<\/section>)*/g)].filter((m) => ids.has(m[1])).map((m) => m[0]);
    if (!picked.length) throw new Error('BOOK_ONLY: no chapter found for ' + ONLY.join(', '));
    console.log('Building only: ' + [...ids].map((id) => { const rel = Object.keys(anchorOf).find((r) => anchorOf[r] === id) || Object.keys(apIdx).find((r) => apIdx[r] === id); return `${id} (${rel})`; }).join(', '));
    html = html.slice(0, html.indexOf('<body>') + 6) + picked.join('\n') + '</body></html>';
  }
  return resolveFigKeys(html).replace(/Figure (\d+) \(page \{\{FIGPAGE:\d+\}\}\)/g, '<a class="xr" href="#fig$1">Figure $1</a>').replace(/\{\{FIGPAGE:(\d+)\}\}/g, (_, n) => FIGS[n] || '');
}

// ---- covers -------------------------------------------------------------------------------
export function coverDark() {
  return `<section class="cover dark bleed">
  <img class="mark" src="${ASSET('mark-orange.png')}" alt="">
  <img class="logo" src="${IMG('logo-analytics8-white.png')}" alt="Analytics8">
  <h1>${TITLE.replace(" and ", "<br>and ")}</h1><div class="sub">${SUB}</div>
  <p class="strap">${STRAP}</p>
  <div class="author"><b>Paul Clough</b><span>Lead Data Science and AI Consultant, Analytics8</span></div>
  <div class="foot"><span>Strategy</span><span>Readiness</span><span>Literacy</span><span>Governance</span><span>Delivery</span></div>
</section>`;
}
export function coverLight() {
  return `<section class="cover light bleed">
  <img class="mark" src="${ASSET('mark-charcoal.png')}" alt="">
  <div class="band"></div>
  <img class="logo" src="${IMG('logo-analytics8-print.png')}" alt="Analytics8">
  <div class="eyebrow">Practitioner's guide</div>
  <h1>${TITLE.replace(" and ", "<br>and ")}</h1><div class="sub">${SUB}</div>
  <p class="strap">${STRAP}</p>
  <div class="author"><b>Paul Clough</b><span>Lead Data Science and AI Consultant, Analytics8</span></div>
  <div class="foot"><span>Strategy</span><span>Readiness</span><span>Literacy</span><span>Governance</span><span>Delivery</span></div>
</section>`;
}
export const COVER_CSS = `
.cover{width:210mm;height:297mm;position:relative;overflow:hidden;break-after:page}
.cover .logo{position:absolute;left:22mm;top:20mm;width:50mm;z-index:2}
.cover .eyebrow{position:absolute;left:22mm;font-size:9.5pt;letter-spacing:.24em;text-transform:uppercase;font-weight:700;z-index:2}
.cover h1{white-space:nowrap;position:absolute;left:20mm;margin:0;font-size:72pt;line-height:1.14;letter-spacing:-.03em;font-weight:800;z-index:2}
.cover .sub{position:absolute;left:22mm;font-size:26pt;font-weight:700;z-index:2}
.cover .strap{position:absolute;left:22mm;width:112mm;font-size:12pt;line-height:1.5;margin:0;z-index:2}
.cover .foot{display:none;position:absolute;right:22mm;top:25mm;gap:5mm;font-size:8.5pt;letter-spacing:.14em;text-transform:uppercase;font-weight:700;z-index:2}
.cover .author{position:absolute;left:22mm;top:236mm;width:62mm;z-index:2;font-size:11pt;line-height:1.5}
.cover .author b{display:block;font-size:14pt}
.cover.dark .author{color:#c9cdd1}.cover.dark .author b{color:#fff}
.cover.light .author{left:30mm;color:#3d4246}.cover.light .author b{color:#1d2125}
.cover.dark{background:#1d2125;color:#fff}
.cover.dark .mark{position:absolute;right:-62mm;top:176mm;height:200mm;z-index:1}
.cover.dark .eyebrow{top:74mm;color:#ff5c35}
.cover.dark h1{top:86mm}
.cover.dark .sub{top:156mm;color:#ff5c35}
.cover.dark .strap{top:174mm;color:#c9cdd1}
.cover.dark .foot{color:#98a0a6}
.cover.light{background:#fff;color:#1d2125}
.cover.light .band{position:absolute;left:0;top:0;bottom:0;width:14mm;background:#ff5c35}
.cover.light .mark{position:absolute;right:-62mm;top:176mm;height:200mm;z-index:1;opacity:.28}
.cover.light .logo{left:30mm}
.cover.light .eyebrow{left:30mm;top:74mm;color:#1d2125}
.cover.light h1{left:28mm;top:86mm}
.cover.light .sub{left:30mm;top:156mm;color:#ff5c35}
.cover.light .strap{left:30mm;top:174mm;color:#3d4246}
.cover.light .foot{color:#6b7278}
`;

// ---- book styles --------------------------------------------------------------------------
const BOOK_CSS = `
@page bleed{size:A4;margin:0}
.routemap{width:210mm;height:297mm;break-before:page;overflow:hidden}.routemap svg{width:210mm;height:297mm;display:block}
.bleed{page:bleed}
body{font-size:9.6pt;line-height:1.45;color:#1d2125}
.front,.chapter,.toc{break-before:page}
.front h2{font-size:26pt;margin:0 0 7mm;letter-spacing:-.01em;line-height:1.1}
.front h3{font-size:11.5pt}
.front .lede{font-size:12.5pt;line-height:1.45;color:#3d4246;margin:0 0 6mm}
.note{background:#f2f3f4;border:.4pt solid #b4b9be;padding:4mm 5mm;margin:6mm 0;font-size:9pt}
.small{font-size:8.5pt;color:#6b7278}
.author-box{float:right;width:42mm;margin:1mm 0 3mm 7mm;border:.4pt solid #b4b9be;border-top:2pt solid #1d2125;padding:2.5mm;font-size:7.6pt;line-height:1.3;break-inside:avoid}
.author-box img{display:block;width:100%;height:auto;margin:0 0 2.5mm}
.author-box p{margin:0 0 1.2mm;font-size:7.6pt}
.author-box .ab-links{display:flex;flex-direction:column;gap:1.2mm;margin-top:2mm}
.author-box .ab-links a{color:inherit;text-decoration-color:#6b7278;text-decoration-thickness:.5pt;text-underline-offset:1.3pt}
.author-box .ab-links svg{vertical-align:-.9mm;margin-right:1.5mm}
.front .note{clear:right}
.ab-h{font-weight:800;font-size:8pt;letter-spacing:.14em;text-transform:uppercase;color:#ff5c35;margin-bottom:2mm}
.devices{padding-left:0;list-style:none;counter-reset:d;margin:6mm 0}
.devices li{counter-increment:d;border-top:.6pt solid #1d2125;padding:3mm 0 3mm 11mm;position:relative}
.devices li::before{content:counter(d);position:absolute;left:0;top:2.4mm;font-weight:800;font-size:15pt;color:#ff5c35}
.toc .tpart{margin:5mm 0 1.5mm;font-weight:800;font-size:10.5pt;border-bottom:1.2pt solid #1d2125;padding-bottom:1.2mm}
.toc a.tr{color:inherit;text-decoration:none}.toc .tr{display:flex;gap:4mm;padding:.8mm 0;font-size:9.5pt;border-bottom:.4pt solid #d6d9dc}
.toc .tn{width:7mm;color:#ff5c35;font-weight:800}.toc .tt{flex:1}.toc .tp{color:#6b7278}
.routes{width:100%;border-collapse:collapse;font-size:8.8pt;margin:3mm 0 6mm}
.routes th{text-align:left;border-top:.8pt solid #1d2125;border-bottom:1.4pt solid #1d2125;padding:2mm 2mm 2mm 0;font-size:8pt;letter-spacing:.08em;text-transform:uppercase}
.routes td{border-bottom:.4pt solid #d6d9dc;padding:1.8mm 2mm 1.8mm 0;vertical-align:top}
.routes td:first-child{font-weight:700;width:30%}
.routes tbody{break-inside:avoid}
.routes tr{break-inside:avoid}
.routes tr.rg{break-after:avoid}
.routes tr.rg td{background:#f2f4f5;font-size:7.8pt;letter-spacing:.08em;text-transform:uppercase;font-weight:700;padding:1.4mm 2mm;border-bottom:none;width:auto}
.glancefig svg{width:100%;max-height:158mm;display:block;margin:0 auto}
.part{background:#1d2125;color:#fff;width:210mm;height:297mm;padding:58mm 22mm 0;position:relative;overflow:hidden;break-before:page}
.part .pnum{position:absolute;right:8mm;bottom:-34mm;font-size:420pt;font-weight:800;color:#ff5c35;line-height:1;letter-spacing:-.05em}
.part .pn{color:#ff5c35;letter-spacing:.24em;text-transform:uppercase;font-weight:700;font-size:9.5pt;position:relative}
.part h1{font-size:40pt;line-height:1.05;margin:4mm 0 0;letter-spacing:-.02em;max-width:130mm;position:relative}
.part p{font-size:12.5pt;color:#c9cdd1;max-width:105mm;margin:8mm 0 8mm;position:relative}
.part ul{list-style:none;padding:0;margin:0;font-size:10.5pt;position:relative;max-width:105mm}
.part li{padding:2mm 0;border-top:.5pt solid #4a5056}.part li.grp{border-top:none;padding:3mm 0 .5mm;font-size:8pt;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#ff5c35}.part li span{display:inline-block;width:8mm;color:#ff5c35;font-weight:800}
.chapter .bignum{font-size:80pt;font-weight:800;color:#ff5c35;line-height:.8;letter-spacing:-.05em;margin:4mm 0 3mm}
.chapter .ch-no{font-weight:700;letter-spacing:.24em;text-transform:uppercase;font-size:9pt;color:#6b7278}
.chapter h1{font-size:28pt;line-height:1.08;margin:2mm 0 2mm;letter-spacing:-.02em}
.chapter .ch-sub{font-size:12.5pt;color:#3d4246;margin-bottom:5mm}
.chapter .lede{font-size:12pt;line-height:1.45;color:#3d4246;margin:0 0 6mm}
.glance{border-top:2.2pt solid #1d2125;border-bottom:.5pt solid #1d2125;padding:3mm 0 2.5mm;margin:0 0 5mm;break-inside:avoid}
.glance .loc svg{width:100%;display:block;margin-bottom:2.5mm}
.glance dl{display:grid;grid-template-columns:24mm 1fr;gap:1.6mm 4mm;margin:0;font-size:8.8pt}
.glance dt{font-weight:800;text-transform:uppercase;letter-spacing:.1em;font-size:7.5pt;padding-top:.6mm;color:#6b7278}
.glance dd{margin:0}
.prose h2{font-size:15pt;margin:7mm 0 2.5mm;padding-top:2.5mm;border-top:1.2pt solid #1d2125;break-after:avoid;letter-spacing:-.01em}
.prose h3{font-size:11.5pt;margin:4.5mm 0 1.5mm;break-after:avoid}
.prose h4{font-size:9.5pt;margin:3mm 0 1mm;break-after:avoid;text-transform:uppercase;letter-spacing:.08em}
.prose p,.prose li{orphans:3;widows:3}
.prose a{color:inherit;text-decoration:underline;text-decoration-color:#ff5c35;text-decoration-thickness:.25pt;text-underline-offset:1.5pt;word-break:break-word}
.prose .url{display:block;font-size:6.8pt;color:#6b7278;word-break:break-all;margin:.3mm 0 1mm;line-height:1.3}
.prose hr{border:0;border-top:.5pt solid #d6d9dc;margin:4mm 0}
.prose blockquote{background:#f2f3f4;border:.4pt solid #b4b9be;margin:3.5mm 0;padding:2.8mm 4.5mm;break-inside:avoid;font-size:9.2pt}
.prose blockquote p{margin:1mm 0}
.prose ul,.prose ol{padding-left:5.5mm}
.prose li::marker{color:#ff5c35;font-weight:700}
.prose code{font-size:9pt;background:#f2f3f4;padding:0 1mm}
.index{column-count:2;column-gap:9mm;font-size:8.6pt;line-height:1.35}.ixl{font-weight:800;font-size:11pt;color:#ff5c35;margin:3mm 0 1mm;break-after:avoid}.ixe{display:flex;justify-content:space-between;gap:3mm;break-inside:avoid;border-bottom:.3pt dotted #c4c8cc;padding:.4mm 0}.ixp{color:#3d4246;text-align:right}
.fig img.tall{max-height:200mm}.fig img{width:100%;max-height:150mm;object-fit:contain;margin:0}.fig{margin:4mm 0;break-inside:avoid;text-align:center}.fig svg{width:100%;max-height:150mm}
.fig figcaption{font-size:8pt;color:#6b7278;margin-top:2mm}.figref{color:#3d4246}
.prose img{max-width:100%;max-height:110mm;display:block;margin:4mm auto}
.tw{margin:2.5mm 0}
.prose table{width:100%;border-collapse:collapse;font-size:8.5pt}
.prose th{text-align:left;font-weight:800;border-top:.8pt solid #1d2125;border-bottom:1.4pt solid #1d2125;padding:1.3mm 2.2mm 1.3mm 0;vertical-align:bottom}
.prose td{border-bottom:.4pt solid #d6d9dc;padding:1.1mm 2.2mm 1.1mm 0;vertical-align:top}
.prose thead{display:table-header-group}.prose tr{break-inside:avoid}
.cb{display:inline-block;width:3mm;height:3mm;border:.9pt solid #1d2125;margin-right:2mm;vertical-align:-.5mm}
.prose li:has(.cb){list-style:none;margin-left:-5.5mm}
.prose .checks li:has(.cb){margin-left:0}
.prose>hr:nth-last-child(2){break-before:avoid;break-after:avoid}.prose>p:last-child{break-before:avoid}
a.xr{color:inherit;text-decoration:none}svg a{text-decoration:none}.xp{color:#6b7278;font-size:.88em;white-space:nowrap}
.inch{margin:0 0 5mm;padding:2.5mm 0;border-top:.5pt solid #d6d9dc;border-bottom:.5pt solid #d6d9dc;font-size:8.4pt;line-height:1.35}
.inch-h{font-weight:700;letter-spacing:.14em;text-transform:uppercase;font-size:7.5pt;color:#6b7278;margin-bottom:1.2mm}
.inch ul{columns:2;column-gap:8mm;margin:0;padding-left:5mm}.inch li{break-inside:avoid;margin:0 0 .6mm}
.prose p.ref{font-size:8pt;line-height:1.45;margin:0 0 1.6mm}.prose p.disc{font-size:8.2pt;line-height:1.35;color:#4a5056}
.checks{list-style:none;padding-left:0!important}.checks li{padding:.8mm 0;border-bottom:.4pt solid #d6d9dc}
.start{display:inline-block;background:#ff5c35;color:#1d2125;font-size:6.5pt;letter-spacing:.08em;text-transform:uppercase;padding:.3mm 1.4mm;margin-right:2mm;vertical-align:.3mm}
.stepq{font-style:italic;color:#3d4246;margin:-1mm 0 2mm}table.stepx th{width:30mm;border-top:.6pt solid #d6d9dc;border-bottom:0;font-size:7.5pt;text-transform:uppercase;letter-spacing:.08em;color:#6b7278;padding-top:2mm}table.stepx td{border-top:.6pt solid #d6d9dc;border-bottom:0}table.stepx ul{margin:0;padding-left:4.5mm}
.back{background:#1d2125;color:#fff;width:210mm;height:297mm;padding:80mm 22mm 0;break-before:page}
.back h2{font-size:30pt;margin:14mm 0 4mm;letter-spacing:-.01em}.back p{color:#c9cdd1;font-size:12pt;max-width:130mm}
.back ul{padding-left:5mm;font-size:12pt;line-height:1.9}.back li::marker{color:#ff5c35}
.back .cta{margin-top:12mm;display:inline-block;background:#ff5c35;color:#1d2125;font-weight:800;padding:3mm 6mm;font-size:13pt}
`;

// ---- run ----------------------------------------------------------------------------------
mkdirSync(resolve(OUT, '_work'), { recursive: true });
const stepsData = JSON.parse(read('scripts/book/assets/strategy-steps.json'));
const stepsHtml = stepsData.steps.map((st, i) => `<h2>Step ${i + 1}: ${esc(st.focus)}</h2><p class="stepq">${esc(st.question)}</p>
<table class="stepx"><tbody><tr><th>Consultant tasks</th><td><ul>${st.tasks.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></td></tr>
<tr><th>Suggested way to gather</th><td>${esc(st.gather)}</td></tr>
<tr><th>Outcomes</th><td><ul>${st.outcomes.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></td></tr>
<tr><th>In the guide</th><td>${esc(st.guide)}</td></tr></tbody></table>`).join('') + `<blockquote><p>${esc(stepsData.note)}</p></blockquote>`;
const state = { md: {}, bp: blueprint(), stepsHtml };
for (const p of PARTS) for (const rel of p.items) state.md[rel] = loadMd(rel);
for (const a of APPENDICES) if (a.rel) state.md[a.rel] = loadMd(a.rel);

const htmlPath = resolve(OUT, '_work', REF ? (STYLED ? 'ref-author.html' : 'ref.html') : (STYLED ? 'book-author.html' : 'book.html'));
const pdfPath = resolve(OUT, (REF ? 'AI-Adoption-Concise-Guide' : 'AI-Adoption-Handbook') + (STYLED ? '' : '-original-voice') + (QUICK ? '-preview' : '') + '.pdf');
const finder = resolve(ROOT, 'scripts', 'book', 'pages.py');
const INDEX_TERMS = resolve(ROOT, 'scripts', 'book', 'index-terms.json');

let pages = null, prev = '', res = { pages: 0 };
for (let pass = 0; pass < (QUICK ? 1 : 6); pass++) {
  writeFileSync(htmlPath, build(pages, state));
  toPdf(htmlPath, null); // intermediate passes have no page numbers or index, so only the final one is published
  if (QUICK) { publishPdf(pdfPath); console.log('quick preview written: ' + pdfPath); process.exit(0); }
  writeFileSync(resolve(OUT, '_work', 'sections.json'), JSON.stringify(SECS));
  res = JSON.parse(execFileSync('python', [finder, resolve(OUT, '_work', 'print.tmp.pdf'), resolve(OUT, '_work', 'sections.json'), INDEX_TERMS]).toString());
  pages = REF ? { sec: res.sec || {}, rm: res.pages - 2 } : { ...res.ch, __idx: res.idx || {}, __idxpage: res.idxpage || 0 }; FIGS = res.figs || {};
  // Spacing is never squeezed to save a page: a nearly empty last page is accepted.
  const sig = JSON.stringify(pages) + [...TIGHT].join(',');
  console.log('pass', pass + 1, 'pages', res.pages);
  if (sig === prev) break;
  prev = sig;
}
publishPdf(pdfPath);
const total = PARTS.reduce((a, p) => a + p.items.length, 0);
if (REF || STYLED) { console.log('done' + (REF ? ' (reference)' : ' (author style)')); process.exit(0); }
writeFileSync(resolve(OUT, '_work', 'meta.json'), JSON.stringify({ pages: res.pages, chapters: total, appendices: APPENDICES.length }));

// Alternative cover and a cover image for the flyers.
const covHtml = (c) => `<!doctype html><meta charset="utf-8"><style>${BRAND}${COVER_CSS}@page{size:A4;margin:0}</style>${c}`;
writeFileSync(resolve(OUT, '_work', 'cover-dark.html'), covHtml(coverDark()));
writeFileSync(resolve(OUT, '_work', 'cover-light.html'), covHtml(coverLight()));
toPdf(resolve(OUT, '_work', 'cover-light.html'), resolve(OUT, 'Cover-option-B-light.pdf'));
toPng(resolve(OUT, '_work', 'cover-dark.html'), resolve(OUT, '_work', 'cover-dark.png'), 794, 1123);
console.log('done');
