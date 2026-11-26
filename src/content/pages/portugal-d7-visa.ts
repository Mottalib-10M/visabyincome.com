import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'portugal-d7-visa', group: 'retire', order: 2, mini: 'pt_d7', miniHref: 'portugal-digital-nomad-visa',
  related: ['portugal-residency', 'portugal-digital-nomad-visa', 'best-places-to-retire-to-in-the-world', 'nhr-portugal'],
  sources: ['ptMneResidency', 'ptPortaria1563', 'ptRmmg', 'ptMneFees'],
  en: {
    slug: 'portugal-d7-visa', nav: 'Portugal D7 visa', card: 'Your pension or passive income against the 2026 minimum for you, your spouse and your children.',
    title: 'Portugal D7 Visa 2026: Pension or Passive Income Needed',
    description: 'Portugal D7 visa in 2026: €920 a month for you, 50% more for a spouse, 30% more per child, shown for 12 months. Check your pension, rents or dividends.',
    h1: 'Portugal D7 visa: does your passive income qualify?',
    intro: 'The D7 is Portugal\'s residence visa for retirees and for people living on rents, dividends or royalties.',
    resume: (h) => {
      const { pt, M, pct } = K(h);
      const D = pt.d7; const one = M.ptD7(0), two = M.ptD7(0, 1);
      return `Portugal's D7 visa is the residence visa for retirement and for people living on passive income. Retirees show the amount of their pension; others show income from movable or immovable property, intellectual property or financial assets, such as rents, dividends or royalties. The means are measured in Portuguese minimum wages, set at ${h.m(pt.rmmg['2026'])} a month from 1 January 2026. An ordinance of 2007 gives the scale: ${pct(D.pctFirstAdult)} of the minimum wage for the first adult, ${pct(D.pctOtherAdult)} for each further adult and ${pct(D.pctChild)} for each child under ${D.childUnderAge} or dependent adult child, to be shown for at least ${D.months} months. In 2026 that is ${h.m(one.need)} a month for one person, ${h.m(one.year)} over ${D.months} months, and ${h.m(two.need)} a month for a couple, ${h.m(two.year)} over ${D.months} months. These are legal minimums: a consulate can ask for more, so leave a margin. The national visa fee is ${h.m(pt.visaFee)}. The D7 does not suit income from work: if you earn a salary or freelance income remotely, the digital nomad visa, at ${pt.d8Multiple} times the minimum wage, is the one that applies.`;
    },
    faqs: (h) => {
      const { pt } = K(h);
      return [
        { q: 'What counts as passive income for the D7?', a: 'The visa portal lists income from movable and immovable property, intellectual property and financial assets, and, for retirees, the pension. Rents, dividends, interest and royalties all fall in these categories. Income from work, even remote, belongs with the digital nomad visa instead.' },
        { q: 'Can my spouse come with me on the D7?', a: `Yes. An accompanying family member applies for a residence visa with proof of the family link and of stable and regular means to cover them as well. The visa portal sends to the 2007 ordinance for the amount: ${Math.round(pt.d7.pctOtherAdult * 100)}% of the minimum wage for a second adult, so ${h.m(h.M.ptD7(0, 1).need)} a month for a couple in 2026, and ${Math.round(pt.d7.pctChild * 100)}% more for each child.` },
        { q: 'Does the D7 threshold change in 2027?', a: `It follows the minimum wage. The 2026 figure is ${h.m(pt.rmmg['2026'])}; the 2027 figure had not been published on ${h.date(h.P.retrieved_at)}. A rise in the minimum wage on 1 January lifts the amount for files decided after that date, so leave a margin if your appointment falls at the start of a year.` },
      ];
    },
    body: (h) => {
      const { pt, M } = K(h);
      const D = pt.d7;
      const rows = [[0, 0, 'You alone'], [1, 0, 'A couple'], [1, 1, 'A couple and one child'], [1, 2, 'A couple and two children']].map(([a, c, l]) => { const r = M.ptD7(0, a as number, c as number); return [l as string, h.m(r.need), h.m(r.year)]; });
      return `<h2>Portugal D7 Visa: the minimum by household, 2026</h2>
${h.table(['Household', 'Per month', `Over ${D.months} months`], rows, `Minimum wage of ${h.m(pt.rmmg['2026'])}: 100% for you, 50% per further adult, 30% per child`, ['l', 'r', 'r'])}
<p>The scale is in ${h.src('ptPortaria1563', 'Ordinance 1563/2007, articles 2 and 5')}, to which the ${h.src('ptMneResidency', 'visa portal of the Ministry of Foreign Affairs')} still refers; the minimum wage comes from ${h.src('ptRmmg', 'Decree-Law 139/2025')}; the visa fee, ${h.m(pt.visaFee)}, from the ${h.src('ptMneFees', 'fee page')}.</p>
<h2>Two limits of these figures</h2>
<p>We read the ordinance as it was published in the official gazette in 2007, not a consolidated version, so a later change could have escaped us. And the ordinance speaks of the minimum wage after social security contributions, a little lower than the full wage: we count the full wage, which is the cautious side. Confirm the amount for your household with the consulate.</p>
<h2>Retirement or rents</h2>
<p>A retiree shows a document certifying the amount of the pension. Someone living on rents or investments shows documents certifying that income. Savings alone are not listed as a category on the visa portal.</p>
<h2>Tax after the move</h2>
<p>A D7 holder who becomes resident is taxed in Portugal. The ${h.a('nhr-portugal', 'IFICI regime')} covers only certain professional income, not pensions.</p>`;
    },
  },
});
