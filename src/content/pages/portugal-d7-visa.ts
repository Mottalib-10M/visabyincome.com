import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'portugal-d7-visa', group: 'retire', order: 2, mini: 'pt_d7', miniHref: 'portugal-digital-nomad-visa',
  related: ['portugal-residency', 'portugal-digital-nomad-visa', 'best-places-to-retire-to-in-the-world', 'nhr-portugal'],
  sources: ['ptMneResidency', 'ptRmmg', 'ptMneFees'],
  en: {
    slug: 'portugal-d7-visa', nav: 'Portugal D7 visa', card: 'Your pension or passive income against the 2026 minimum wage, the unit the rule uses.',
    title: 'Portugal D7 Visa 2026: Pension or Passive Income Needed',
    description: 'Portugal D7 visa in 2026 for retirees and passive income: means are measured in minimum wages of €920 a month. Check your pension, rents or dividends.',
    h1: 'Portugal D7 visa: does your passive income qualify?',
    intro: 'The D7 is Portugal\'s residence visa for retirees and for people living on rents, dividends or royalties.',
    resume: (h) => {
      const { pt } = K(h);
      return `Portugal's D7 visa is the residence visa for retirement and for people living on passive income. Retirees show the amount of their pension; others show income from movable or immovable property, intellectual property or financial assets, such as rents, dividends or royalties. The means are measured in Portuguese minimum wages, set at ${h.m(pt.rmmg['2026'])} a month from 1 January 2026, under an ordinance of 2007 that gives the percentages for the applicant and for each family member. We compare your income with one full minimum wage for the applicant, but we could not read that ordinance on the official gazette on ${h.date(h.P.retrieved_at)}: confirm the exact amount, and the amount for your family, with the consulate before you apply. The national visa fee is ${h.m(pt.visaFee)}. The D7 does not suit income from work: if you earn a salary or freelance income remotely, the digital nomad visa, at four times the minimum wage, is the one that applies.`;
    },
    faqs: (h) => {
      const { pt } = K(h);
      return [
        { q: 'What counts as passive income for the D7?', a: 'The visa portal lists income from movable and immovable property, intellectual property and financial assets, and, for retirees, the pension. Rents, dividends, interest and royalties all fall in these categories. Income from work, even remote, belongs with the digital nomad visa instead.' },
        { q: 'Can my spouse come with me on the D7?', a: 'Yes. An accompanying family member applies for a residence visa with proof of the family link and of stable and regular means to cover them as well. The amount for a spouse is set by the 2007 ordinance, which we could not read: ask the consulate what it expects for your family.' },
        { q: 'Does the D7 threshold change in 2027?', a: `It follows the minimum wage. The 2026 figure is ${h.m(pt.rmmg['2026'])}; the 2027 figure had not been published on ${h.date(h.P.retrieved_at)}. A rise in the minimum wage on 1 January lifts the amount for files decided after that date, so leave a margin if your appointment falls at the start of a year.` },
      ];
    },
    body: (h) => {
      const { pt } = K(h);
      return `<h2>Portugal D7 Visa: the yardstick</h2>
${h.table(['Item', 'Amount'], [['Minimum monthly wage, 2026', h.m(pt.rmmg['2026'])], ['Over 12 months', h.m(pt.rmmg['2026'] * 12)], ['National visa fee', h.m(pt.visaFee)]], 'Decree-Law 139/2025 and the visa portal', ['l', 'r'])}
<p>The categories of income come from the ${h.src('ptMneResidency', 'visa portal of the Ministry of Foreign Affairs')}; the minimum wage from ${h.src('ptRmmg', 'Decree-Law 139/2025')}; the fee from the ${h.src('ptMneFees', 'fee page')}.</p>
<h2>What we could not read</h2>
<p>The percentages of the minimum wage asked for the applicant, a spouse and each child are set by Ordinance 1563/2007. Its text did not open on the official gazette when we checked. Rather than repeat figures found on agents' websites, the tool compares your income with one minimum wage and says so. Leave a margin.</p>
<h2>Retirement or rents</h2>
<p>A retiree shows a document certifying the amount of the pension. Someone living on rents or investments shows documents certifying that income. Savings alone are not listed as a category on the visa portal.</p>
<h2>Tax after the move</h2>
<p>A D7 holder who becomes resident is taxed in Portugal. The ${h.a('nhr-portugal', 'IFICI regime')} covers only certain professional income, not pensions.</p>`;
    },
  },
});
