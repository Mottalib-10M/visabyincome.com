import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'spain-beckham-law', group: 'settle', order: 4, mini: 'es_beckham', miniHref: 'spain-digital-nomad-visa',
  related: ['spain-digital-nomad-visa', 'how-to-move-to-spain', 'nhr-portugal', 'residency-in-spain'],
  sources: ['esIrpf'],
  en: {
    slug: 'spain-beckham-law', nav: 'Spain Beckham law', card: 'Whether you qualify, the six tax years covered and the tax on your salary under the regime.',
    title: 'Spain Beckham Law 2026: Years Covered and Tax at 24%',
    description: 'Spain Beckham law, the special regime for workers who move to Spain: who qualifies, the six tax years covered, and the 24% and 47% rates applied to your salary.',
    h1: 'Spain Beckham law: your years and your tax',
    intro: 'Under the Spain Beckham law, newcomers who move to Spain to work can be taxed like non-residents for six years, at a flat rate on their salary.',
    resume: (h) => {
      const { es } = K(h);
      const B = es.beckham;
      return `The Beckham law is the nickname of Spain's special tax regime for workers who move to Spain. If you have not been tax resident in Spain in the ${B.priorNonResidentYears} tax years before your move, you can choose to be taxed under the rules for non-residents, while still counting as a Spanish taxpayer, for the year you arrive and the ${B.extraYears} years after. Employment income is then taxed at ${Math.round(B.rateLow * 100)}% up to ${h.m(B.threshold)} a year and ${Math.round(B.rateHigh * 100)}% above. The law names employees who work remotely from Spain with the international telework visa among those who qualify, which links it directly to the digital nomad visa. Company directors and some entrepreneurs and highly qualified professionals can qualify too. The regime has to be opted into with the tax agency; it does not apply on its own. The calculator tells you the years covered and the tax the two rates give on your salary.`;
    },
    faqs: (h) => {
      const { es } = K(h);
      return [
        { q: 'Does the Beckham law apply to digital nomads?', a: 'Employees who hold the Spanish international telework visa are expressly covered by the law. Freelancers on that visa fall under other parts of the rule, which set their own conditions. Check which category you fall in before you choose the regime, because the conditions differ.' },
        { q: 'How many years does the Beckham regime last?', a: `The tax year in which you become resident and the ${es.beckham.extraYears} following years: six tax years in all, if the conditions still hold. If you arrive late in a year, that first year still counts as one of the six, so moving in January gives the regime the most time.` },
        { q: 'What does the regime do to income from abroad?', a: 'Under the regime you are taxed like a non-resident, which in general means on income arising in Spain, with employment income counted as Spanish in full. Check how your other income is treated before opting in. For someone with large investment income abroad, that can be the main gain.' },
      ];
    },
    body: (h) => {
      const { es, M } = K(h);
      const rows = [40000, 80000, 200000, 700000].map((s) => { const b = M.esBeckham(2026, 0, s); return [h.m(s), h.m(b.tax), `${(b.rate * 100).toFixed(1)}%`]; });
      return `<h2>Spain Beckham Law: tax on a salary under the regime</h2>
${h.table(['Yearly salary', 'Tax under the regime', 'Average rate'], rows, '24% up to €600,000, 47% above; article 93 of the income tax law', ['r', 'r', 'r'])}
<p>The conditions and the rates are in ${h.src('esIrpf', 'article 93 of the personal income tax law')}.</p>
<h2>The conditions</h2>
<p>No Spanish tax residence in the ${es.beckham.priorNonResidentYears} tax years before the move. The move must follow from a job in Spain, a remote job held with the international telework visa, a post as company director, or certain entrepreneurial and highly qualified activities. The precise procedure for opting in is set by the Finance Ministry.</p>
<h2>What the calculator does not do</h2>
<p>It does not work out the ordinary Spanish tax you would pay without the regime, because that depends on your region, your family and your deductions. Compare both with a tax adviser before choosing: for a modest salary, the ordinary scale can be lower.</p>
<h2>Wealth tax</h2>
<p>The law says that people under the regime are subject to wealth tax only on their assets in Spain.</p>`;
    },
  },
});
