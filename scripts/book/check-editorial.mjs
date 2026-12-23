// Local editorial regressions, not factual or legal certification.
// Usage: node scripts/book/check-editorial.mjs [--rendered]
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { marked } from 'marked';
import { ROOT, OUT } from './lib.mjs';

const read = (p) => readFileSync(resolve(ROOT, p), 'utf8').replace(/\r\n/g, '\n');
const build = read('scripts/book/build.mjs');
assert.ok(/text-decoration-color:#ff5c35;text-decoration-thickness:\.25pt/.test(build),
  'Text-link underlines should remain thin');
const structure = build.slice(build.indexOf('const PARTS = ['), build.indexOf('// The thread through the book:'));
const paths = [...new Set([...structure.matchAll(/['"]((?:guides|briefings|resources)\/[\w-]+)['"]/g)].map((m) => m[1]))];
const docs = paths.map((rel) => ({ rel, text: read(`internal/marketing/restyled/${rel}.md`) }));
const titles = new Set(docs.map((d) => d.text.match(/^title: "(.+)"$/m)?.[1]));
const oldTitles = ['AI by function and role', 'Assessing an AI strategy', 'Scaling AI', 'Evaluating AI systems', 'Deploying and using AI', 'Measuring AI success',
  'AI Change Management', 'Writing an AI strategy document',
  'Regulation at a glance for UK organisations', 'Framework and standards'];
let tables = 0;
const visit = (tokens, rel) => {
  for (const token of tokens) {
    if (token.type === 'table') {
      tables++;
      for (const row of token.rows) assert.equal(row.length, token.header.length, `${rel}: table width`);
    }
    if (token.tokens) visit(token.tokens, rel);
    if (token.items) for (const item of token.items) visit(item.tokens, rel);
  }
};
for (const { rel, text } of docs) {
  assert.ok(/^---\n[\s\S]*?\n---\n/.test(text), `${rel}: front matter`);
  const title = text.match(/^title: "(.+)"$/m)?.[1];
  assert.ok(title, `${rel}: title`);
  assert.ok(text.includes(`# ${title}\n`), `${rel}: title and H1 disagree`);
  for (const old of oldTitles) assert.ok(!text.includes(`*${old}*`), `${rel}: obsolete chapter reference ${old}`);
  for (const [, path] of text.matchAll(/!\[[^\]]*\]\((\/images\/[^)]+)\)/g)) {
    assert.ok(existsSync(resolve(ROOT, 'public', path.slice(1))), `${rel}: missing image ${path}`);
  }
  visit(marked.lexer(text.replace(/^---\n[\s\S]*?\n---\n/, '')), rel);
}
assert.equal(titles.size, docs.length, 'Chapter and appendix titles must be unique');

const doc = (rel) => docs.find((d) => d.rel === rel)?.text || '';
const contains = (rel, pattern, message) => assert.ok(pattern.test(doc(rel)), `${rel}: ${message}`);
const excludes = (rel, pattern, message) => assert.ok(!pattern.test(doc(rel)), `${rel}: ${message}`);
contains('guides/ai-foundations', /Learning is therefore not a requirement/, 'Do not exclude knowledge-based AI');
contains('briefings/readiness', /geometric mean/, 'Retain the stated scoring method');
contains('briefings/readiness', /Neither the ordinal scores nor the failure-mode ratings are validated probabilities/, 'Retain the scoring limitation');
excludes('briefings/readiness', /does not average|strong areas cannot mask/, 'Do not overstate the mean');
contains('briefings/literacy', /support the development of AI literacy/, 'Use amended Article 4 wording');
contains('briefings/regulation', /22A-22D/, 'Distinguish amended UK automated-decision rules');
contains('briefings/regulation', /5 February 2026/, 'Retain UK commencement date');
contains('briefings/regulation', /2 Dec 2027/, 'Retain verified Annex III deadline');
contains('briefings/regulation', /2 Aug 2028/, 'Retain verified Annex I deadline');
excludes('briefings/regulation', /every chatbot and every piece|MHRA classifies and certifies/, 'Avoid blanket legal claims');
contains('briefings/regulation', /points 2 to 8 generally use the Annex VI internal-control/, 'Retain Article 43 distinction');
excludes('briefings/project-lifecycle', /DPIA\) at minimum|assessment wherever personal data is used/, 'DPIA screening is risk-based');
contains('guides/human-centred-ai-adoption', /not a calibrated probability/, 'Do not equate LLM confidence and truth');
contains('guides/data-and-model-sovereignty', /an illustration only/, 'Keep the vendor table labelled as illustrative');
contains('briefings/compliance', /not an independent assessment of completeness/, 'A crosswalk is not certification evidence');
contains('guides/measuring-ai-success', /pseudonymous interaction identifiers/, 'Keep privacy safeguards for evaluation');
excludes('guides/measuring-ai-success', /\*\*Level 2: a causal analysis/, 'Regression alone does not establish cause');

// Independently recompute the two worked numerical examples from their stated assumptions.
const modelChoice = doc('guides/choosing-an-approach-and-a-model');
const numberRow = (label) => {
  const line = modelChoice.split('\n').find((l) => l.startsWith(`| ${label} |`));
  assert.ok(line, `Missing worked-example row: ${label}`);
  return line.split('|').slice(2, 4).map((cell) => Number(cell.replace(/GBP|%|minutes/g, '').trim()));
};
const attempts = numberRow('Model cost per attempt');
const reworkShares = numberRow('Share needing rework');
const reworkMinutes = numberRow('Rework time when needed');
const reviewCosts = numberRow('Review cost per task');
const totalCosts = numberRow('Cost per completed task');
for (let i = 0; i < 2; i++) {
  const calculated = attempts[i] + reviewCosts[i] + reworkShares[i] / 100 * reworkMinutes[i] * 0.5;
  assert.ok(Math.abs(calculated - totalCosts[i]) < 1e-10, 'Worked cost example is inconsistent');
}
assert.ok(Math.abs(0.99 ** 30 * 100 - 74) < 0.5, 'Rare-failure illustration must round to 74%');

if (process.argv.includes('--rendered')) {
  const html = readFileSync(resolve(OUT, '_work/book-author.html'), 'utf8');
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length, 'Rendered IDs must be unique');
  const targets = new Set(ids);
  const links = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
  for (const target of links) assert.ok(targets.has(target), `Missing rendered target #${target}`);
  assert.ok(!/\{\{FIGPAGE:/.test(html), 'Unresolved figure placeholder');
  assert.ok(/awaiting the author/.test(html), 'This revision is not yet author-approved');
  assert.ok(/<em>AI Regulation: EU &amp; UK Focus<\/em><span class="xp"> \(p\. \d+\)/.test(html),
    'Entity-containing chapter titles need links and first-mention page numbers');
  assert.ok(/<em>Glossary of AI terms<\/em><span class="xp"> \(p\. \d+\)/.test(html),
    'Appendix references need first-mention page numbers');
  console.log(`Rendered checks passed: ${links.length} internal links, ${ids.length} targets.`);
}
console.log(`Editorial checks passed: ${docs.length} chapter/appendix sources, ${tables} tables. These are regressions, not a full source audit.`);
