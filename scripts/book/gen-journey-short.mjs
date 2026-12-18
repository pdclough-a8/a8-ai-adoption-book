// Writes the concise guide's version of the adoption journey figure, with section numbers in place of chapter numbers.
// Usage: node scripts/book/gen-journey-short.mjs   (writes public/images/delivery-adoption-journey-short.svg)
import { writeFileSync } from 'node:fs';
import { journeySvg } from './diagrams.mjs';

const SECTION = {
  'briefings/strategy': 6, 'guides/finding-and-shortlisting-ai-use-cases': 6, 'guides/choosing-an-approach-and-a-model': 13,
  'guides/scaling-ai-operating-model-portfolio-and-cost': 9, 'guides/measuring-ai-success': 13, 'briefings/readiness': 7,
  'guides/using-the-readiness-assessment': 7, 'guides/evaluating-ai-systems': 13, 'guides/securing-ai-systems': 11,
  'briefings/literacy': 8, 'guides/human-centred-ai-adoption': 8, 'briefings/adoption-change-management': 8,
  'briefings/responsible-ai': 10, 'briefings/governance': 10, 'guides/governance-on-a-page': 10,
  'briefings/project-lifecycle': 13, 'guides/deploying-and-using-ai': 13, 'guides/framework-and-standards': 10,
  'briefings/regulation': 12, 'briefings/trustworthy-ai': 12,
};

// Section numbers in the practical-guide structure (draft): areas are Sections 5-12, scaling is in Section 13 (How to use this guide sits on the inside cover).
const SECTION_NEW = {
  'briefings/strategy': 5, 'guides/finding-and-shortlisting-ai-use-cases': 5, 'guides/choosing-an-approach-and-a-model': 12,
  'guides/scaling-ai-operating-model-portfolio-and-cost': 13, 'guides/measuring-ai-success': 12, 'briefings/readiness': 6,
  'guides/using-the-readiness-assessment': 6, 'guides/evaluating-ai-systems': 12, 'guides/securing-ai-systems': 11,
  'briefings/literacy': 7, 'guides/human-centred-ai-adoption': 8, 'briefings/adoption-change-management': 8,
  'briefings/responsible-ai': 9, 'briefings/governance': 11, 'guides/governance-on-a-page': 11,
  'briefings/project-lifecycle': 12, 'guides/deploying-and-using-ai': 12, 'guides/framework-and-standards': 10,
  'briefings/regulation': 10, 'briefings/trustworthy-ai': 12,
};
const NEW = process.argv[2] === 'new';

const refs = (rels) => {
  const n = [...new Set(rels.map((r) => (NEW ? SECTION_NEW : SECTION)[r]))].sort((a, b) => a - b);
  if (n.some((x) => x === undefined)) throw new Error('no section for ' + rels.join(', '));
  return `${n.length > 1 ? 'Secs' : 'Sec'} ${n.join(', ')}`;
};
const OUTFILE = NEW ? 'delivery-adoption-journey-new-short.svg' : 'delivery-adoption-journey-short.svg';
writeFileSync(new URL('../../public/images/' + OUTFILE, import.meta.url), journeySvg(refs, { W: 590, CH: 86, GH: 66 }));
console.log('wrote public/images/' + OUTFILE);
