import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'best-places-to-retire-to-in-the-world', group: 'retire', order: 0, mini: 'retire', miniHref: 'home',
  related: ['spain-non-lucrative-visa', 'portugal-d7-visa', 'thailand-retirement-visa', 'mexico-permanent-residency'],
  sources: ['esRd1155', 'esIprem', 'ptMneResidency', 'itAdelaide', 'mxPerm', 'thOa', 'aeRetired', 'ecb'],
  en: {
    slug: 'best-places-to-retire-to-in-the-world', nav: 'Best places to retire: visas', card: 'The retirement and passive-income visas your pension opens, by age and household.',
    title: 'Best Places to Retire to in the World: Visas by Pension',
    description: 'Best places to retire to in the world, by visa: Spain, Portugal, Italy, Mexico, Thailand and more. Enter your pension and age to see which visas you can get.',
    h1: 'Best places to retire to: the visas your pension opens',
    intro: 'The best places to retire to in the world are the ones that will let you stay: start with the retirement visas your pension and age reach.',
    resume: (h) => {
      const { M, pt, it, th, mx, ae } = K(h);
      return `Before comparing climates and costs, the best places to retire to in the world are the ones whose residence rules you can meet. In Europe, Spain's non-lucrative visa asks ${h.m(M.esNlv(0).monthly)} a month for one person and ${h.m(M.esNlv(1).monthly)} for a couple in 2026, with no age limit. Portugal's D7 asks one minimum wage, ${h.m(pt.rmmg['2026'])} a month, and ${h.m(M.ptD7(0, 1).need)} for a couple. Italy's elective residence asks ${h.m(it.erv.minYearPerApplicant)} a year of passive income per applicant. Further away, Mexico grants permanent residence directly to official retirees or people aged ${mx.perm.minAge} and over with a pension of ${h.m(mx.perm.minIncome, 'MXN')} a month at its Washington consulate, Thailand's O-A visa opens at ${th.oa.minAge} with ${h.m(th.oa.minIncomeMonth, 'THB')} a month, and the UAE's five-year retirement visa starts at ${ae.retired.minAge} after ${ae.retired.minWorkYears} years of work. The calculator checks your pension and age against each of these and sorts the ones you reach first.`;
    },
    faqs: (h) => {
      const { M, th } = K(h);
      return [
        { q: 'What is the cheapest country to retire to with a visa?', a: `On the official thresholds we read, Thailand's O-A (${h.m(M.toEur(th.oa.minIncomeMonth, 'THB'))} a month in euros) and Portugal's D7 have the lowest income bars. Cost of living is a separate question. Rents, health insurance and the exchange rate weigh as much as the visa bar, so treat these figures as the entry ticket, not the budget.` },
        { q: 'Which retirement visas have no minimum age?', a: 'Spain\'s non-lucrative visa, Portugal\'s D7 and Italy\'s elective residence set no age: they look only at means. Mexico (62 or retired), Thailand (50) and the UAE (55) set one. For a couple in their fifties, that leaves the European routes and Mexico\'s temporary residence, which also sets no age.' },
        { q: 'Does a retirement visa let me work part-time?', a: 'Usually not locally. Spain\'s non-lucrative visa forbids any work, and Italy\'s elective residence does not allow work in Italy. If you plan to keep some freelance work, look at the digital nomad visas instead: they are built for income from work done for clients abroad, and their thresholds are on the remote work page.' },
      ];
    },
    body: (h) => {
      const { M } = K(h);
      const ret = M.PROGRAMMES.filter((p: any) => p.kind === 'passive');
      const rows = ret.map((p: any) => [h.a(p.page, `${p.country}: ${p.name}`), p.minAge ? `${p.minAge}+` : 'None', h.m(p.monthlyEur(1)), h.m(p.monthlyEur(2)), p.note]);
      return `<h2>Best Places to Retire to in the World: retirement visas side by side</h2>
${h.table(['Visa', 'Minimum age', '1 person, €/month', 'Couple, €/month', 'How it is set'], rows, `Non-euro amounts at the European Central Bank rate of ${h.date(h.P.fx.date)}`, ['l', 'l', 'r', 'r', 'l'])}
<p>Sources: ${h.src('esRd1155', 'Spain')}, ${h.src('ptMneResidency', 'Portugal')}, ${h.src('itAdelaide', 'Italy')}, ${h.src('mxPerm', 'Mexico')}, ${h.src('thOa', 'Thailand')}, and the ${h.src('ecb', 'European Central Bank rates')}. The UAE retirement visa is in dirhams: see the ${h.a('dubai-residence-visa', 'Dubai page')} and its ${h.src('aeRetired', 'official source')}.</p>
<h2>Pension or savings</h2>
<p>Spain accepts savings covering the whole period as well as a pension. Mexico accepts a bank balance instead of a pension. Thailand accepts a deposit instead of income. Italy and Portugal look at regular income.</p>
<h2>Not covered here</h2>
<p>Panama, Costa Rica, the Philippines, Malaysia's MM2H and Greece have retirement programmes too. We could not read their official thresholds on a government page on ${h.date(h.P.retrieved_at)}, so they have no figure here yet.</p>`;
    },
  },
});
