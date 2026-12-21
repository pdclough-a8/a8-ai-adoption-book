// Brand-restrained SVG diagrams for the book: charcoal line work, flat A8 orange for emphasis, no pastels.
const INK = '#1d2125', ORANGE = '#ff5c35', SOFT = '#f2f3f4', MUTE = '#6b7278', TINT = '#ffd9cf';
// Greys for figures: the book's diagrams are greyscale for printing; orange stays on page furniture (locator, map).
const GFILL = '#c9cdd0', GTINT = '#e9ebed';
const F = 'font-family="Arial, Helvetica, sans-serif"';

const on = (hl, ...ids) => hl === 'all' || ids.some((i) => hl.includes(i));
const esc = (s) => s.replace(/&/g, '&amp;');
const t = (x, y, s, size, opts = '') => `<text x="${x}" y="${y}" font-size="${size}" ${F} ${opts}>${esc(s)}</text>`;
const arrow = (x, y1, y2) => `<path d="M${x} ${y1}V${y2 - 6}" stroke="${INK}" stroke-width="1.4" fill="none"/><path d="M${x - 4.5} ${y2 - 7}L${x} ${y2}L${x + 4.5} ${y2 - 7}Z" fill="${INK}"/>`;
const harrow = (y, x1, x2) => `<path d="M${x1} ${y}H${x2 - 6}" stroke="${INK}" stroke-width="1.4" fill="none"/><path d="M${x2 - 7} ${y - 4.5}L${x2} ${y}L${x2 - 7} ${y + 4.5}Z" fill="${INK}"/>`;
function box(x, y, w, h, hl, { dash = false, fill = '#fff', sw = 1.2 } = {}) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${hl ? ORANGE : fill}" stroke="${INK}" stroke-width="${sw}"${dash ? ' stroke-dasharray="5 4"' : ''}/>`;
}
const label = (x, y, s) => t(x, y, s.toUpperCase(), 9.5, `font-weight="700" letter-spacing="1.6" fill="${MUTE}"`);

// `refs` is optional: { strategy, readiness, ... } gives the text (for example 'Section 6') to print on each box.
export function frameworkSvg(hl = '', refs = null) {
  const rf = (id, x, y, anchor = 'middle') => (refs && refs[id] ? t(x, y, refs[id], 9.5, `text-anchor="${anchor}" font-weight="700" fill="${ORANGE}"`) : '');
  const top = [['strategy', 'AI strategy', 'Define the vision'], ['readiness', 'AI readiness', 'Assess the gaps'], ['literacy', 'AI literacy', 'Build the skills'], ['adoption', ['AI change', 'management'], 'Change how people work']];
  let s = `<svg viewBox="0 0 640 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The AI Adoption Framework">`;
  s += label(20, 22, 'Enterprise capability') + t(620, 22, 'Standing activities, not a sequence', 10, `text-anchor="end" font-style="italic" fill="${MUTE}"`);
  top.forEach(([id, n, d], i) => {
    const x = 20 + i * 154, h = on(hl, id);
    const two = Array.isArray(n);
    s += box(x, 34, 142, 62, h) + (two ? t(x + 71, 56, n[0], 14, 'font-weight="700" text-anchor="middle"') + t(x + 71, 71, n[1], 14, 'font-weight="700" text-anchor="middle"') : t(x + 71, 62, n, 14, 'font-weight="700" text-anchor="middle"')) + t(x + 71, two ? 88 : 80, d, 10.5, `text-anchor="middle" fill="${h ? INK : MUTE}"`);
    s += `<path d="M${x + 71} 96V132" stroke="${INK}" stroke-width="1.4" fill="none"/>` + rf(id, x + 77, 118, 'start');
  });
  s += `<rect x="20" y="132" width="600" height="250" fill="${on(hl, 'responsible') ? TINT : SOFT}" stroke="${INK}" stroke-width="1.2"/>`;
  s += t(36, 157, 'RESPONSIBLE AI', 12, 'font-weight="700" letter-spacing="1.6"') + t(36, 174, 'Ethics, compliance and governance, working together', 10.5, `fill="${MUTE}"`);
  s += box(36, 192, 170, 174, on(hl, 'ethics')) + t(121, 224, 'AI ethics', 14, 'font-weight="700" text-anchor="middle"') + t(121, 242, 'The ethical pillar', 10.5, `text-anchor="middle" fill="${on(hl, 'ethics') ? INK : MUTE}"`) + t(121, 290, 'Is it the right', 10.5, 'text-anchor="middle"') + t(121, 304, 'thing to do?', 10.5, 'text-anchor="middle"') + rf('ethics', 121, 354);
  s += box(216, 192, 170, 174, on(hl, 'compliance')) + t(301, 224, 'AI compliance', 14, 'font-weight="700" text-anchor="middle"') + t(301, 242, 'The lawful pillar', 10.5, `text-anchor="middle" fill="${on(hl, 'compliance') ? INK : MUTE}"`) + t(301, 290, 'Does it meet the', 10.5, 'text-anchor="middle"') + t(301, 304, 'law and standards?', 10.5, 'text-anchor="middle"') + rf('compliance', 301, 354);
  const g = on(hl, 'governance');
  s += box(396, 192, 208, 174, g) + t(500, 218, 'AI governance', 14, 'font-weight="700" text-anchor="middle"');
  ['AI risk', 'Controls', 'Assurance'].forEach((n, i) => {
    const y = 232 + i * 42;
    s += `<rect x="416" y="${y}" width="168" height="30" fill="#fff" stroke="${INK}" stroke-width="1"/>` + t(500, y + 20, n, 12, 'font-weight="700" text-anchor="middle"');
    if (i < 2) s += arrow(500, y + 30, y + 42);
  });
  s += rf('governance', 500, 358);
  s += arrow(320, 382, 424);
  s += label(170, 414, 'Project delivery').replace('x="170"', 'x="170"');
  s += box(170, 424, 300, 62, on(hl, 'project')) + t(320, 452, 'AI project', 14, 'font-weight="700" text-anchor="middle"') + t(320, 470, 'Deliver the system with AI checks built in', 10.5, `text-anchor="middle" fill="${on(hl, 'project') ? INK : MUTE}"`) + rf('project', 462, 479, 'end');
  s += arrow(320, 486, 522);
  s += box(210, 522, 220, 62, on(hl, 'trustworthy'), { sw: 2.4 }) + t(320, 550, 'Trustworthy AI', 14, 'font-weight="700" text-anchor="middle"') + t(320, 568, 'A property of each system', 10.5, `text-anchor="middle" fill="${on(hl, 'trustworthy') ? INK : MUTE}"`) + rf('trustworthy', 422, 550, 'end');
  return s + '</svg>';
}

export function levelsSvg() {
  let s = `<svg viewBox="0 0 640 440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three levels of responsibility">`;
  s += label(10, 22, 'Enterprise');
  ['AI strategy', 'AI readiness', 'AI literacy', ['AI change', 'management']].forEach((n, i) => {
    s += box(10, 34 + i * 96, 118, 78, false) + (Array.isArray(n) ? t(69, 72 + i * 96, n[0], 12.5, 'font-weight="700" text-anchor="middle"') + t(69, 88 + i * 96, n[1], 12.5, 'font-weight="700" text-anchor="middle"') : t(69, 78 + i * 96, n, 12.5, 'font-weight="700" text-anchor="middle"'));
  });
  s += harrow(215, 128, 150);
  s += `<rect x="150" y="10" width="360" height="418" fill="#fff" stroke="${INK}" stroke-width="1.2" stroke-dasharray="5 4"/>` + t(164, 30, 'GOVERNMENT, LEGAL, SECTOR', 10, `font-weight="700" letter-spacing="1.4" fill="${MUTE}"`) + t(164, 45, 'External regulation: a boundary the organisation does not design', 9.5, `fill="${MUTE}"`);
  s += `<rect x="162" y="58" width="336" height="358" fill="${SOFT}" stroke="${INK}" stroke-width="1.2"/>` + t(176, 80, 'RESPONSIBLE AI', 11, 'font-weight="700" letter-spacing="1.4"') + t(176, 94, 'Ethics, compliance and governance at every level', 9.5, `fill="${MUTE}"`);
  s += `<rect x="174" y="106" width="312" height="298" fill="#fff" stroke="${INK}" stroke-width="1.2"/>` + t(188, 128, 'ENTERPRISE', 11, 'font-weight="700" letter-spacing="1.4"') + t(188, 142, 'Sets the ethics, compliance and governance framework', 9.5, `fill="${MUTE}"`);
  s += `<rect x="186" y="154" width="288" height="238" fill="${SOFT}" stroke="${INK}" stroke-width="1.2"/>` + t(200, 176, 'PROJECT', 11, 'font-weight="700" letter-spacing="1.4"') + t(200, 190, 'Applies it to one specific system, with evidence at each gate', 9.5, `fill="${MUTE}"`);
  s += `<rect x="198" y="204" width="264" height="176" fill="${GTINT}" stroke="${INK}" stroke-width="1.2" stroke-dasharray="5 4"/>` + t(212, 226, 'INDIVIDUAL', 11, 'font-weight="700" letter-spacing="1.4"') + t(212, 240, 'Anyone working on or with AI', 9.5, `fill="${INK}"`);
  ['- You are accountable for what you', '  build, approve, send or act on', '- Verify before you rely on it', '- Decide what goes into a prompt', '- Be real human oversight'].forEach((l, i) => { s += t(212, 266 + i * 18, l, 10.5, 'xml:space="preserve"'); });
  s += harrow(215, 510, 532);
  s += box(532, 160, 100, 110, false, { sw: 2, fill: GFILL }) + t(582, 212, 'Trustworthy', 12.5, 'font-weight="700" text-anchor="middle"') + t(582, 228, 'AI', 12.5, 'font-weight="700" text-anchor="middle"');
  ['A property of', 'each system, not', 'an organisational', 'achievement'].forEach((l, i) => { s += t(582, 292 + i * 13, l, 9.5, `text-anchor="middle" font-style="italic" fill="${MUTE}"`); });
  return s + '</svg>';
}

// A one-row locator that shows where a chapter sits in the framework.
export function locatorSvg(hl = '') {
  const cells = [
    ['strategy', 'Strategy', 56], ['readiness', 'Readiness', 62], ['literacy', 'Literacy', 52], ['adoption', 'Change', 58],
    ['ethics', 'Ethics', 50], ['compliance', 'Compliance', 70], ['governance', 'Governance', 70],
    ['project', 'AI project', 62], ['trustworthy', 'Trustworthy AI', 92],
  ];
  const groups = { strategy: 'ENTERPRISE CAPABILITY', ethics: 'RESPONSIBLE AI', project: 'DELIVERY' };
  let x = 0, s = `<svg viewBox="0 0 640 56" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Where this chapter sits in the framework">`;
  cells.forEach(([id, n, w], i) => {
    const gap = id === 'ethics' || id === 'project' ? 16 : 4;
    if (i) x += gap;
    if (groups[id]) s += t(x, 9, groups[id], 7.5, `font-weight="700" letter-spacing="1.2" fill="${MUTE}"`);
    const h = on(hl, id);
    s += `<rect x="${x}" y="16" width="${w}" height="34" fill="${h ? (hl === 'all' ? TINT : ORANGE) : '#fff'}" stroke="${INK}" stroke-width="1"/>` + t(x + w / 2, 37, n, 9.5, `text-anchor="middle" font-weight="${h ? 700 : 400}"`);
    x += w;
  });
  return s + '</svg>';
}

// Seven-stage use case funnel: stages down the left, typical idea volumes as bars on the right.
export function useCaseFlowSvg() {
  const stages = [
    ['Frame', 'Lenses and ground rules', null], ['Gather', 'Raw ideas, each with a source', [150, '60-150', 'raw ideas']],
    ['Capture', 'Consistent idea cards', null], ['Consolidate', 'One long list, with a parking lot', [80, '40-80', 'after merging']],
    ['Screen', 'Screened list and "not now" list', [30, '20-30', 'after screening']], ['Prioritise', 'Tiered shortlist', [12, '8-12', 'shortlist']],
    ['Hand off', 'Shortlist for the roadmap and a live register', null],
  ];
  const h = 44, top = 30;
  let s = `<svg viewBox="0 0 640 ${top + stages.length * h + 16}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="From a long list of AI ideas to a shortlist">`;
  s += label(20, 18, 'Stage and output') + label(400, 18, 'Typical number of ideas');
  stages.forEach(([n, out, v], i) => {
    const y = top + i * h;
    s += `<line x1="20" y1="${y}" x2="620" y2="${y}" stroke="${INK}" stroke-width="${i ? 0.4 : 1.4}"/>`;
    s += `<circle cx="34" cy="${y + 22}" r="11" fill="${GFILL}"/>` + t(34, y + 26.5, String(i + 1), 12.5, 'font-weight="700" text-anchor="middle"');
    s += t(56, y + 20, n, 14, 'font-weight="700"') + t(56, y + 36, out, 10.5, `fill="${MUTE}"`);
    if (v) {
      const w = Math.max(14, Math.round(v[0] / 150 * 130));
      s += `<rect x="400" y="${y + 9}" width="${w}" height="26" fill="${INK}"/>` + t(400 + w + 8, y + 26, v[1], 12.5, 'font-weight="700"');
    }
  });
  s += `<line x1="20" y1="${top + stages.length * h}" x2="620" y2="${top + stages.length * h}" stroke="${INK}" stroke-width="1.4"/>`;
  return s + '</svg>';
}

// "Which rules apply to a UK organisation?": three questions, each with a yes and a no outcome.
export function ukRulesTreeSvg() {
  const rows = [
    ['Any EU connection?', ['EU customers, users or offices,', 'or outputs used in the EU'],
      ['EU AI Act applies. Duties depend on your role;', 'AI literacy (Article 4) and transparency (Article 50)', 'apply, and high-risk duties follow in later phases'],
      ['The EU AI Act is a benchmark, not a legal duty.', 'Many UK organisations use it as one']],
    ['A regulated sector?', ['FCA, PRA, MHRA, Ofcom, CMA,', 'SRA, BSB and similar bodies'],
      ['Sector rules apply to AI as to any tool.', 'Check your regulator\'s AI guidance'],
      ['No sector rules beyond the general law']],
    ['A public body?', ['Central government, local authorities,', 'NHS bodies and their suppliers'],
      ['Follow the AI Playbook, the Service Standard', 'and algorithmic transparency recording where it applies'],
      ['The AI Playbook is a useful benchmark']],
  ];
  const top = 118, h = 134;
  let s = `<svg viewBox="0 0 640 ${top + rows.length * h + 74}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Which AI rules apply to a UK organisation">`;
  s += `<rect x="20" y="14" width="600" height="84" fill="${INK}"/>` + t(36, 40, 'EVERY UK ORGANISATION THAT USES OR BUILDS AI', 10.5, 'font-weight="700" letter-spacing="1.4" fill="#ffffff"')
    + t(36, 62, 'UK GDPR and the Data Protection Act where personal data is involved, the Equality Act,', 11, 'fill="#ffffff"')
    + t(36, 78, 'consumer protection, and copyright, confidentiality and contract law all apply. No AI-specific statute exists.', 11, 'fill="#ffffff"');
  rows.forEach(([q, sub, yes, no], i) => {
    const y = top + i * h;
    s += arrow(320, y - 14, y + 2);
    s += `<rect x="20" y="${y}" width="210" height="${h - 14}" fill="#fff" stroke="${INK}" stroke-width="1.4"/>`;
    s += t(32, y + 26, q, 12.5, 'font-weight="700"') + t(32, y + 46, sub[0], 9.5, `fill="${MUTE}"`) + t(32, y + 60, sub[1], 9.5, `fill="${MUTE}"`);
    s += harrow(y + 32, 230, 250) + harrow(y + 92, 230, 250);
    s += `<rect x="250" y="${y}" width="370" height="64" fill="${GTINT}" stroke="${INK}" stroke-width="1.2"/>` + t(260, y + 14, 'YES', 8.5, `font-weight="700" letter-spacing="1.2" fill="${MUTE}"`);
    yes.forEach((l, k) => { s += t(260, y + 28 + k * 12, l, 9.5); });
    s += `<rect x="250" y="${y + 70}" width="370" height="${h - 84}" fill="${SOFT}" stroke="${INK}" stroke-width="1.2"/>` + t(260, y + 84, 'NO', 8.5, `font-weight="700" letter-spacing="1.2" fill="${MUTE}"`);
    no.forEach((l, k) => { s += t(260, y + 98 + k * 12, l, 9.5); });
  });
  const y = top + rows.length * h - 14;
  s += `<rect x="20" y="${y + 4}" width="600" height="46" fill="#fff" stroke="${INK}" stroke-width="1.2" stroke-dasharray="5 4"/>`
    + t(36, y + 24, 'Voluntary, but often asked for: ISO/IEC 42001 and the NIST AI RMF.', 11, 'font-weight="700"')
    + t(36, y + 40, 'Customers, insurers and procurement teams may require them by contract.', 10, `fill="${MUTE}"`);
  return s + '</svg>';
}

// Formats chapter numbers for a list of chapters: 'Ch 5', 'Chs 5-7, 9' or 'Appendix B'. `num(rel)` gives the chapter number or appendix letter.
export function chRefs(num, link = false) {
  // With `link` each number becomes an internal link (chapter c<n>, appendix ap<index>) so the figure is clickable in the PDF.
  const A = (n) => (!link ? `${n}` : typeof n === 'number' ? `<a href="#c${n}">${n}</a>` : `<a href="#ap${n.charCodeAt(0) - 65}">${n}</a>`);
  return (rels) => {
    const ns = rels.map(num), nums = ns.filter((v) => typeof v === 'number').sort((a, b) => a - b), apps = ns.filter((v) => typeof v === 'string');
    const out = []; let i = 0;
    while (i < nums.length) { let j = i; while (j + 1 < nums.length && nums[j + 1] === nums[j] + 1) j++; out.push(j > i ? `${A(nums[i])}-${A(nums[j])}` : A(nums[i])); i = j + 1; }
    const label = (nums.length + apps.length) > 1 || out.some((x) => x.includes('-')) ? 'Chs' : 'Ch';
    return (nums.length ? `${label} ${out.join(', ')}` : 'Appendix') + (apps.length ? `${nums.length ? '; ' : ' '}${apps.length > 1 ? 'Appendices' : 'Appendix'} ${apps.map(A).join(', ')}` : '');
  };
}

// Map of the book: where each group of chapters sits. `num(rel)` gives the chapter number or appendix letter.
export function bookMapSvg(num, link = false) {
  const chs = chRefs(num, link);
  const card = (x, y, w, h, title, sub, nums, o = {}) => {
    const lines = Array.isArray(title) ? title : [title];
    let s = box(x, y, w, h, false, { fill: o.fill || '#fff' });
    lines.forEach((l, i) => { s += t(x + w / 2, y + 20 + i * 15, l, 13, 'font-weight="700" text-anchor="middle"'); });
    const base = y + 20 + (lines.length - 1) * 15;
    if (sub) s += t(x + w / 2, base + 16, sub, 10, `text-anchor="middle" fill="${MUTE}"`);
    return s + t(x + w / 2, y + h - 9, nums, 10.5, `text-anchor="middle" font-weight="700" fill="${ORANGE}"`);
  };
  let s = `<svg viewBox="0 0 640 540" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Map of the book: the big picture, enterprise capability, Responsible AI, delivering one system, and working material, with chapter numbers">`;
  s += `<rect x="20" y="6" width="600" height="30" fill="${SOFT}" stroke="${INK}" stroke-width="1"/>` + t(34, 25, 'THE BIG PICTURE', 9.5, `font-weight="700" letter-spacing="1.4" fill="${MUTE}"`)
    + `<text x="150" y="25" font-size="10.5" ${F}><tspan font-weight="700" fill="${ORANGE}">${chs(['guides/overview', 'guides/ai-foundations', 'briefings/maturity-and-adoption', 'guides/why-ai-adoption-succeeds-and-fails'])}</tspan><tspan>: the framework, foundations, maturity and what the evidence says</tspan></text>`;
  s += label(20, 56, 'What the organisation needs: standing activities');
  const top = [
    ['Strategy', 'Vision, use cases, roles', ['briefings/strategy', 'guides/finding-and-shortlisting-ai-use-cases', 'guides/ai-by-function-and-role', 'guides/writing-an-ai-strategy-document', 'guides/assessing-an-ai-strategy']],
    ['Readiness', 'Gaps and assessment', ['briefings/readiness', 'guides/using-the-readiness-assessment']],
    ['Literacy', 'Skills and training', ['briefings/literacy']],
    ['Change', 'Adoption, design, scaling', ['briefings/adoption-change-management', 'guides/human-centred-ai-adoption', 'guides/scaling-ai-operating-model-portfolio-and-cost']],
  ];
  top.forEach(([n, d, r], i) => { s += card(20 + i * 154, 64, 142, 70, n, d, chs(r)); });
  s += arrow(320, 134, 154);
  s += `<rect x="20" y="154" width="600" height="116" fill="${SOFT}" stroke="${INK}" stroke-width="1.2"/>` + t(36, 174, 'RESPONSIBLE AI', 11, 'font-weight="700" letter-spacing="1.4"')
    + t(160, 174, `${chs(['briefings/responsible-ai'])}: ethics, compliance and governance together`, 10, `fill="${MUTE}"`);
  s += card(36, 186, 170, 72, 'Ethics', 'Is it the right thing to do?', chs(['briefings/ethics']));
  s += card(216, 186, 170, 72, 'Compliance', 'Law and standards', chs(['briefings/compliance', 'briefings/regulation', 'guides/uk-regulation-at-a-glance', 'guides/framework-and-standards']));
  s += card(396, 186, 208, 72, 'Governance', 'Roles, risk, security, sovereignty', chs(['briefings/governance', 'guides/securing-ai-systems', 'guides/data-and-model-sovereignty']));
  s += arrow(320, 270, 292);
  s += label(20, 306, 'Deliver one AI system') + `<text x="620" y="306" font-size="9.5" ${F} text-anchor="end" font-style="italic" fill="${MUTE}">Lifecycle and gates: <tspan font-weight="700" fill="${ORANGE}">${chs(['briefings/project-lifecycle'])}</tspan>. Who does what: the figure in <tspan font-weight="700" fill="${ORANGE}">${chs(['guides/scaling-ai-operating-model-portfolio-and-cost'])}</tspan></text>`;
  ['Initiate', 'Design', 'Deploy', 'Operate', 'Decommission'].forEach((n, i) => {
    const x = 20 + i * 122;
    s += `<rect x="${x}" y="314" width="112" height="26" fill="#fff" stroke="${INK}" stroke-width="1"/>` + t(x + 56, 331, n, 11, 'font-weight="700" text-anchor="middle"');
    if (i < 4) s += harrow(327, x + 112, x + 122);
  });
  s += card(20, 352, 142, 76, ['Choose approach', 'and model'], null, chs(['guides/choosing-an-approach-and-a-model']));
  s += card(174, 352, 142, 76, ['Evaluate and', 'measure success'], null, chs(['guides/evaluating-ai-systems', 'guides/measuring-ai-success']));
  s += card(328, 352, 142, 76, ['Use AI you', 'did not build'], null, chs(['guides/deploying-and-using-ai', 'guides/microsoft-copilot-case-study']));
  s += card(482, 352, 138, 76, ['Trustworthy AI', 'and evidence'], null, chs(['briefings/trustworthy-ai']));
  s += label(20, 452, 'Working material');
  s += card(20, 460, 142, 64, ['Governance on', 'a page'], null, chs(['guides/governance-on-a-page']));
  s += card(174, 460, 142, 64, 'Templates', null, chs(['guides/templates']));
  s += card(328, 460, 142, 64, ['Smaller', 'organisations'], null, chs(['guides/smaller-organisations']));
  s += card(482, 460, 138, 64, ['Appendices', 'and glossary'], null, (link ? `<a href="#ap0">A</a>-<a href="#ap${num('glossary').charCodeAt(0) - 65}">${num('glossary')}</a>` : `A-${num('glossary')}`));
  return s + '</svg>';
}

// The adoption journey: how adoption tends to unfold, in three overlapping phases. `refs(rels)` formats the chapter or section references for a cell.
const JOURNEY_PHASES = [['Phase 1: Foundations', 'typically 0 to 6 months'], ['Phase 2: Scale', 'typically 6 to 18 months'], ['Phase 3: Embed', 'typically 18 to 36 months']];
const R = (n) => (n.includes('/') ? n : `guides/${n}`);
const SC = 'scaling-ai-operating-model-portfolio-and-cost';
const JOURNEY_ROWS = [
  [['Direction and', 'use cases'], [
    ['Agree why AI is used and what is out of scope; gather and screen use cases', ['briefings/strategy', 'finding-and-shortlisting-ai-use-cases']],
    ['Choose a first wave; decide build, buy or partner; plan the path to production', ['finding-and-shortlisting-ai-use-cases', 'choosing-an-approach-and-a-model', SC]],
    ['Refresh the portfolio; scale, change or retire each use case on evidence', [SC, 'measuring-ai-success']]]],
  [['Readiness and', 'foundations'], [
    ['Baseline readiness; start an inventory of the AI in use; check data for the first cases', ['briefings/readiness', 'using-the-readiness-assessment']],
    ['Fix the pillar that holds the rest back; shared tools for evaluation and monitoring', ['using-the-readiness-assessment', 'evaluating-ai-systems']],
    ['Re-assess every 6 to 12 months; extend the platform; agents once foundations hold', ['using-the-readiness-assessment', 'securing-ai-systems']]]],
  [['People and', 'change'], [
    ['Acceptable-use policy; literacy for all staff; consult people whose work will change', ['briefings/literacy', 'human-centred-ai-adoption']],
    ['Role-based training; peer champions; a change lead for each project; trials with real users', ['briefings/adoption-change-management', 'human-centred-ai-adoption']],
    ['Skills built into role profiles; measure sustained use, not only launch', ['briefings/literacy', 'briefings/adoption-change-management']]]],
  [['Responsible AI', 'and security'], [
    ['Accountable executive and committee; principles; risk tiers; DPIA check for personal data', ['briefings/responsible-ai', 'briefings/governance', 'governance-on-a-page']],
    ['Risk-tiered checks in delivery; supplier checks; security testing before release', ['briefings/project-lifecycle', 'securing-ai-systems', 'deploying-and-using-ai']],
    ['Internal audit; ISO/IEC 42001 path if needed; evidence for regulatory dates', ['briefings/governance', 'framework-and-standards', 'briefings/regulation']]]],
  [['Delivery and', 'evidence'], [
    ['First pilots, often bought tools; agree success measures and take baselines', ['deploying-and-using-ai', 'measuring-ai-success']],
    ['Evals and the success model at each lifecycle stage; hand over to the run team', ['evaluating-ai-systems', 'measuring-ai-success', 'briefings/project-lifecycle']],
    ['Quarterly portfolio review; cost per outcome; retire with a plan', [SC, 'briefings/trustworthy-ai']]]],
];
const JOURNEY_GATES = [
  ['Ready to pilot:', 'owner named, policy in place, risk tier set, baseline recorded', ['briefings/project-lifecycle']],
  ['Ready to scale:', 'benefit owner, cost forecast and controls shown to work', [SC, 'measuring-ai-success']],
  ['Continue, change or stop:', 'a periodic review, then the next plan', [SC]],
];
// `o` is optional: { W, CH, GH } give a narrower viewBox with taller cells, so the text is larger when the figure is scaled to the page width.
export function journeySvg(refs, o = {}) {
  const W = o.W || 680, LAB = 108, GAP = 6, COL = (W - 16 - LAB - 2 * GAP) / 3, X0 = [0, 1, 2].map((i) => 8 + LAB + i * (COL + GAP));
  const wrap = (txt, n) => { const out = []; let cur = ''; for (const w of txt.split(' ')) { if (cur && (cur + ' ' + w).length > n) { out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; } out.push(cur); return out; };
  const lines = (cx, cy, ls, size, opts, lh = 13) => ls.map((l, i) => t(cx, +(cy - (ls.length - 1) * lh / 2 + i * lh).toFixed(1), l, size, `text-anchor="middle" dominant-baseline="central" ${opts}`)).join('');
  const r = (x, y, w, h, fill, stroke, sw = 1, dash) => `<rect x="${x.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const chars = Math.floor(COL / 5.4), CH = o.CH || 74, CY = o.CH ? Math.round(o.CH * 0.39) : 29;
  let y = 8, s = '';
  JOURNEY_PHASES.forEach(([a, b], i) => { s += r(X0[i], y, COL, 38, '#555', INK, 1.2) + lines(X0[i] + COL / 2, y + 13, [a], 12, 'font-weight="700" fill="#fff"') + lines(X0[i] + COL / 2, y + 28, [b], 10, 'fill="#eee"'); });
  y += 48;
  s += `<path d="M${X0[0]} ${y}H${W - 18}" stroke="${INK}" stroke-width="1.2" fill="none"/><path d="M${W - 19} ${y - 4.5}L${W - 12} ${y}L${W - 19} ${y + 4.5}Z" fill="${INK}"/>` + t(8, y + 3.5, 'Time', 10, `fill="${MUTE}"`);
  y += 10;
  for (const [lab, cells] of JOURNEY_ROWS) {
    s += r(8, y, LAB, CH, '#fff', INK, 1.2) + lines(8 + LAB / 2, y + CH / 2, lab, 10.5, 'font-weight="700"');
    cells.forEach(([txt, rels], i) => {
      s += r(X0[i], y, COL, CH, GTINT, '#555', 0.9);
      const ls = wrap(txt, chars);
      s += lines(X0[i] + COL / 2, y + CY, ls, 10.5, `fill="${INK}"`);
      s += t(X0[i] + COL / 2, y + CH - 9, refs(rels.map(R)), 9.5, `text-anchor="middle" font-weight="700" fill="${ORANGE}"`);
    });
    y += CH + 6;
  }
  const GH = o.GH || 60;
  s += r(8, y, LAB, GH, INK, INK) + lines(8 + LAB / 2, y + GH / 2, ['Gate at the', 'end of each phase'], 10, 'font-weight="700" fill="#fff"');
  JOURNEY_GATES.forEach(([h, rest, rels], i) => {
    s += r(X0[i], y, COL, GH, '#fff', INK, 1.4);
    s += lines(X0[i] + COL / 2, y + 12, [h], 10, `font-weight="700" fill="${INK}"`);
    const ls = wrap(rest, chars + 4);
    s += lines(X0[i] + COL / 2, y + 26 + (ls.length - 1) * 6, ls, 10, `fill="${INK}"`, 12);
    s += t(X0[i] + COL / 2, y + GH - 8, refs(rels.map(R)), 9.5, `text-anchor="middle" font-weight="700" fill="${ORANGE}"`);
  });
  y += GH + 10;
  s += r(8, y, W - 16, 30, '#fff', '#555', 1, '4 3') + lines(W / 2, y + 15, wrap('Repeat: re-assess readiness every 6 to 12 months and review the strategy at least annually. What is found reshapes the plan.', Math.floor((W - 40) / 4.9)), 10.5, `fill="${INK}"`);
  y += 36;
  return `<svg viewBox="0 0 ${W} ${y}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="An example adoption journey in three overlapping phases, Foundations, Scale and Embed, with five rows of activity, a gate at the end of each phase and a repeating cycle of reassessing readiness and reviewing the strategy. Each cell names the chapters that cover it."><rect width="${W}" height="${y}" fill="#fff"/>${s}</svg>`;
}

// Concise-guide version of Figure 1: Responsible AI is drawn as an outline (a state) around the enterprise pillars, the AI project
// and the individual level; the two outcomes sit outside it, with value and impact feeding back to the capabilities.
// AI governance has four parts: structure and accountability, then a cycle of AI risk, controls and assurance.
export function frameworkSvgRef(refs = null) {
  const rf = (id, x, y, anchor = 'middle') => (refs && refs[id] ? t(x, y, refs[id], 9.5, `text-anchor="${anchor}" font-weight="700" fill="${ORANGE}"`) : '');
  const top = [['strategy', 'AI strategy', 'Define the vision'], ['readiness', 'AI readiness', 'Assess the gaps'], ['literacy', 'AI literacy', 'Build the skills'], ['adoption', ['AI change', 'management'], 'Change how people work']];
  const lvl = (y, s) => t(36, y, s, 10, `font-style="italic" fill="${MUTE}"`);
  const D = 30; // extra height for the fourth governance part
  let s = `<svg viewBox="0 0 664 ${612 + D}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The AI Adoption Framework">`;
  s += label(20, 22, 'Enterprise capability') + t(620, 22, 'Standing activities, not a sequence', 10, `text-anchor="end" font-style="italic" fill="${MUTE}"`);
  top.forEach(([id, n, d], i) => {
    const x = 20 + i * 154, two = Array.isArray(n);
    s += box(x, 34, 142, 62, false) + (two ? t(x + 71, 56, n[0], 14, 'font-weight="700" text-anchor="middle"') + t(x + 71, 71, n[1], 14, 'font-weight="700" text-anchor="middle"') : t(x + 71, 62, n, 14, 'font-weight="700" text-anchor="middle"')) + t(x + 71, two ? 88 : 80, d, 10.5, `text-anchor="middle" fill="${MUTE}"`);
    s += `<path d="M${x + 71} 96V132" stroke="${INK}" stroke-width="1.4" fill="none"/>` + rf(id, x + 77, 118, 'start');
  });
  s += `<rect x="20" y="132" width="600" height="${368 + D}" fill="${SOFT}" stroke="${INK}" stroke-width="1.2"/>`;
  s += t(36, 154, 'RESPONSIBLE AI', 12, 'font-weight="700" letter-spacing="1.6"') + t(36, 170, 'A result, not a process: what an organisation has when the three pillars, each extending existing practice, work together', 10, `fill="${MUTE}"`);
  s += lvl(194, 'Enterprise level: sets the rules');
  const py = 200, ph = 142 + D;
  s += box(36, py, 170, ph, false) + t(121, py + 26, 'AI ethics', 14, 'font-weight="700" text-anchor="middle"') + t(121, py + 42, 'The ethical pillar', 10.5, `text-anchor="middle" fill="${MUTE}"`) + t(121, py + 94, 'Is it the right', 10.5, 'text-anchor="middle"') + t(121, py + 108, 'thing to do?', 10.5, 'text-anchor="middle"') + rf('ethics', 121, py + ph - 8);
  s += box(216, py, 170, ph, false) + t(301, py + 26, 'AI compliance', 14, 'font-weight="700" text-anchor="middle"') + t(301, py + 42, 'The lawful pillar', 10.5, `text-anchor="middle" fill="${MUTE}"`) + t(301, py + 94, 'Does it meet the', 10.5, 'text-anchor="middle"') + t(301, py + 108, 'law and standards?', 10.5, 'text-anchor="middle"') + rf('compliance', 301, py + ph - 8);
  s += box(396, py, 208, ph, false) + t(500, py + 20, 'AI governance', 14, 'font-weight="700" text-anchor="middle"') + t(500, py + 33, 'Extends existing governance and risk', 9.5, `text-anchor="middle" fill="${MUTE}"`);
  s += `<rect x="416" y="${py + 40}" width="168" height="22" fill="${GTINT}" stroke="${INK}" stroke-width="1"/>` + t(500, py + 55, 'Structure and accountability', 10.5, 'font-weight="700" text-anchor="middle"');
  const y0 = py + 74, step = 31;
  ['AI risk', 'Controls', 'Assurance'].forEach((n, i) => {
    const y = y0 + i * step;
    s += `<rect x="416" y="${y}" width="168" height="22" fill="#fff" stroke="${INK}" stroke-width="1"/>` + t(500, y + 16, n, 12, 'font-weight="700" text-anchor="middle"');
    if (i < 2) s += arrow(500, y + 22, y + step);
  });
  // return arrow: assurance feeds back into risk (improvement)
  const yr = y0 + 11, ya = y0 + 2 * step + 11;
  s += `<path d="M584 ${ya}H596V${yr}H590" stroke="${INK}" stroke-width="1.2" fill="none"/><path d="M591 ${yr - 3.5}L585 ${yr}L591 ${yr + 3.5}Z" fill="${INK}"/>`;
  s += rf('governance', 500, py + ph - 4);
  s += lvl(358 + D, 'Project level: applies the rules to one system, with evidence at each gate');
  s += box(170, 366 + D, 300, 54, false) + t(320, 390 + D, 'AI project', 14, 'font-weight="700" text-anchor="middle"') + t(320, 407 + D, 'Deliver the system with AI checks built in', 10.5, `text-anchor="middle" fill="${MUTE}"`) + rf('project', 462, 382 + D, 'end');
  s += lvl(442 + D, 'Individual level: judgement and accountability within the rules');
  s += `<rect x="170" y="${450 + D}" width="300" height="38" fill="${GTINT}" stroke="${INK}" stroke-width="1.2" stroke-dasharray="5 4"/>` + t(320, 474 + D, 'Anyone building or using AI', 12, 'font-weight="700" text-anchor="middle"');
  s += arrow(210, 500 + D, 530 + D) + arrow(450, 500 + D, 530 + D);
  s += box(70, 530 + D, 280, 62, false, { sw: 2.4 }) + t(210, 558 + D, 'Trustworthy AI', 14, 'font-weight="700" text-anchor="middle"') + t(210, 576 + D, 'A property of each system', 10.5, `text-anchor="middle" fill="${MUTE}"`) + rf('trustworthy', 340, 558 + D, 'end');
  s += box(370, 530 + D, 250, 62, false, { sw: 2.4 }) + t(495, 558 + D, 'Value and impact', 14, 'font-weight="700" text-anchor="middle"') + t(495, 576 + D, 'Benefits and risks, measured', 10.5, `text-anchor="middle" fill="${MUTE}"`) + rf('value', 610, 558 + D, 'end');
  s += `<path d="M620 ${561 + D}H644V65H630" stroke="${INK}" stroke-width="1.4" fill="none" stroke-dasharray="5 4"/><path d="M631 60.5L624 65L631 69.5Z" fill="${INK}"/>`;
  s += `<text transform="translate(656 330) rotate(-90)" font-size="10" ${F} font-style="italic" text-anchor="middle" fill="${MUTE}">Measure, learn and adjust</text>`;
  return s + '</svg>';
}

// Where AI sits against the enterprise data hierarchy: what AI needs from each layer and what it does for it.
export function aiDataHierarchySvg() {
  const rows = [
    ['Data science', 'AI, machine learning', ['Models and their testing'], ['Assistants and AutoML speed', 'up modelling work'], '#e9ebed'],
    ['Reporting and BI', 'Dashboards, KPIs', ['Measures that show whether', 'the AI is working'], ['Questions in plain language,', 'automatic summaries'], '#dcdfe1'],
    ['Governance', 'Data quality, stewardship', ['Trusted, owned data that is', 'fit to use'], ['Automated quality checks', 'and cataloguing'], '#cfd3d6'],
    ['Data engineering', 'Pipelines, storage', ['Pipelines that feed models', 'and retrieval'], ['AI-assisted pipeline code', 'and testing'], '#c2c7ca'],
    ['Data acquisition', 'Systems, documents, devices', ['Source data to train and', 'ground the AI'], ['Extracting text and fields from', 'documents and images'], '#b5bbbf']];
  let s = `<svg viewBox="0 0 640 462" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Where AI fits in the enterprise data hierarchy"><rect width="640" height="462" fill="#fff"/>`;
  s += `<rect x="10" y="10" width="620" height="52" fill="#fff" stroke="${INK}" stroke-width="2"/>` + t(320, 32, 'AI applications', 14, 'font-weight="700" text-anchor="middle"') + t(320, 50, 'Assistants, agents, retrieval-based tools, prediction: what the whole stack supports', 10.5, `text-anchor="middle" fill="${MUTE}"`);
  s += `<path d="M320 62V82" stroke="${INK}" stroke-width="1.4"/>` + label(10, 96, 'Data hierarchy') + label(280, 96, 'AI needs from the layer') + label(460, 96, 'AI does for the layer');
  rows.forEach(([n, d, need, help, f], i) => {
    const y = 106 + i * 66, w = 150 + i * 25, x = 10 + (250 - w) / 2;
    s += `<rect x="${x}" y="${y}" width="${w}" height="58" fill="${f}" stroke="${INK}" stroke-width="1.2"/>` + t(x + w / 2, y + 25, n, 12.5, 'font-weight="700" text-anchor="middle"') + t(x + w / 2, y + 42, d, 9.5, 'text-anchor="middle"');
    s += `<rect x="280" y="${y}" width="170" height="58" fill="#fff" stroke="${INK}" stroke-width="1"/><rect x="460" y="${y}" width="170" height="58" fill="#fff" stroke="${INK}" stroke-width="1" stroke-dasharray="5 4"/>`;
    need.forEach((l, j) => { s += t(290, y + 25 + j * 14, l, 10); });
    help.forEach((l, j) => { s += t(470, y + 25 + j * 14, l, 10); });
  });
  return s + t(320, 452, 'The weakest layer limits what the AI above it can do reliably.', 10.5, `text-anchor="middle" font-style="italic" fill="${MUTE}"`) + '</svg>';
}

// The current era of AI: predictive and generative AI, the foundation models that now serve both, and what is built on them.
export function modernAiSvg() {
  const box = (x, y, w, h, f, dash = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${INK}" stroke-width="1.3"${dash}/>`;
  const mid = (x, y, a, b, c) => t(x, y, a, 13, 'font-weight="700" text-anchor="middle"') + t(x, y + 17, b, 10, 'text-anchor="middle"') + (c ? t(x, y + 31, c, 10, `text-anchor="middle" fill="${MUTE}"`) : '');
  let s = `<svg viewBox="0 0 640 372" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The current era of AI"><rect width="640" height="372" fill="#fff"/>`;
  s += box(10, 8, 620, 46, '#fff') + t(320, 29, 'AI: the goal', 14, 'font-weight="700" text-anchor="middle"') + t(320, 45, 'Machines that can mimic human intelligence', 10.5, 'text-anchor="middle"');
  s += arrow(160, 54, 78) + arrow(480, 54, 78);
  s += box(10, 78, 300, 92, '#e9ebed') + mid(160, 100, 'Predictive AI', 'Predictions, decisions, classification, vision', 'Classical: regression, decision trees, random forests');
  s += t(160, 150, 'Deep learning: convolutional and recurrent networks', 10, `text-anchor="middle" fill="${MUTE}"`);
  s += box(330, 78, 300, 92, '#e9ebed') + mid(480, 100, 'Generative AI', 'Text, images, audio, video, code', 'Classical: Markov chains, n-gram models');
  s += t(480, 150, 'Deep learning: GANs, diffusion models', 10, `text-anchor="middle" fill="${MUTE}"`);
  s += arrow(160, 170, 196) + arrow(480, 170, 196);
  s += box(10, 196, 620, 84, '#dcdfe1');
  s += label(24, 214, 'The major shift in modern AI') + t(320, 238, 'Foundation models', 15, 'font-weight="700" text-anchor="middle"');
  s += t(320, 256, 'One model performs both predictive and generative tasks from a single architecture', 10.5, 'text-anchor="middle"');
  s += t(320, 271, 'Large language models and multimodal models, built on the transformer architecture and scale', 10, `text-anchor="middle" fill="${MUTE}"`);
  s += arrow(160, 280, 304) + arrow(480, 280, 304);
  s += box(10, 304, 300, 50, '#fff') + t(160, 325, 'AI systems', 13, 'font-weight="700" text-anchor="middle"') + t(160, 342, 'Models deployed for specific applications', 10, 'text-anchor="middle"');
  s += box(330, 304, 300, 50, '#fff') + t(480, 325, 'AI agents', 13, 'font-weight="700" text-anchor="middle"') + t(480, 342, 'AI systems that act on their own: autonomy, not a new technology', 10, 'text-anchor="middle"');
  return s + '</svg>';
}
