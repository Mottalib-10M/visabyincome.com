import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'spain-non-lucrative-visa', group: 'retire', order: 1, mini: 'es_nlv', miniHref: 'residency-in-spain',
  related: ['how-to-move-to-spain', 'spain-digital-nomad-visa', 'residency-in-spain', 'best-places-to-retire-to-in-the-world'],
  sources: ['esRd1155', 'esIprem', 'esLondonNlv'],
  en: {
    slug: 'spain-non-lucrative-visa', nav: 'Spain non-lucrative visa', card: 'Savings or income to show for you and each family member, first year or renewal.',
    title: 'Spain Non-Lucrative Visa 2026: Money to Show, Per Person',
    description: 'Spain non-lucrative visa in 2026: 400% of the IPREM for you, 100% per family member, what that means per month and per year, and the rules on work and stays.',
    h1: 'Spain non-lucrative visa: the money you must show',
    intro: 'The Spain non-lucrative visa is for people who live in Spain without working there: on a pension, on rents, or on savings.',
    resume: (h) => {
      const { es, M } = K(h);
      const one = M.esNlv(0), two = M.esNlv(1);
      return `Spain's non-lucrative visa grants residence to someone who can support themselves and their family without working in Spain. The regulation of 2024 sets the means at 400% of the IPREM, Spain's public income index, for the applicant, and 100% more for each family member in their care. The budget law for 2023 set the IPREM at ${h.m(es.iprem.month)} a month, and we found no later law changing it, so one person needs ${h.m(one.monthly)} a month, ${h.m(one.total)} for the first year, and a couple ${h.m(two.monthly)} a month, ${h.m(two.total)} a year. The money can be savings in a bank or a regular income such as a pension or rents. The first permit lasts ${es.nlv.initialYears} year; renewals last ${es.nlv.renewYears} years, and at renewal the means are counted again for the new period. No work at all is allowed, in Spain or remotely for anyone abroad, which is what separates this visa from the digital nomad visa.`;
    },
    faqs: (h) => {
      const { es, M } = K(h);
      return [
        { q: 'Is the IPREM for the non-lucrative visa €600 or €8,400 a year?', a: `Both figures exist. The monthly IPREM is ${h.m(es.iprem.month)}; over 12 months that is ${h.m(es.iprem.year12)}, and the yearly figure with two extra payments is ${h.m(es.iprem.year14)}. The regulation uses the monthly figure, so one person needs ${h.m(M.esNlv(0).monthly)} a month, ${h.m(M.esNlv(0).total)} for a year. Some consulates quote a different total: ask which base they use.` },
        { q: 'Can I work remotely on a Spanish non-lucrative visa?', a: 'No. The permit is for people who do not carry out any work or professional activity. If your income comes from remote work, the digital nomad visa is the one to ask for. Switching later from non-lucrative residence to a work permit is possible only under the conditions of the regulation, so choose the right visa from the start.' },
        { q: 'How many days a year must I spend in Spain to renew?', a: `To renew, you must have stayed in Spain more than ${es.nlv.minDaysPerYear} days in the year. Long stays abroad can cost you the renewal. That rule makes the non-lucrative visa a poor fit for people who want to split the year between two countries. Count your days each year and keep proof of your stays.` },
      ];
    },
    body: (h) => {
      const { es, M } = K(h);
      const rows = [0, 1, 2, 3].map((n) => [`You + ${n} family member${n === 1 ? '' : 's'}`, h.m(M.esNlv(n).monthly), h.m(M.esNlv(n).total), h.m(M.esNlv(n, 24).total)]);
      return `<h2>Spain Non-Lucrative Visa: the amounts by household</h2>
${h.table(['Household', 'Per month', 'First year (12 months)', 'Renewal (24 months)'], rows, 'IPREM of €600 a month; 400% for you, 100% for each family member', ['l', 'r', 'r', 'r'])}
<p>The percentages are in the ${h.src('esRd1155', 'Royal Decree 1155/2024')}. The IPREM comes from the ${h.src('esIprem', 'budget law for 2023')}; we found no later law changing it on ${h.date(h.P.retrieved_at)}, but check the figure with your consulate.</p>
<h2>Savings or income</h2>
<p>The rule asks for means for the whole period of the permit. A balance in a bank account, a pension, rents, dividends: any of them can count as long as you can document it. A pension that reaches the monthly amount on its own spares you from tying up savings. A mix is usual: a pension of part of the amount, savings covering the rest.</p>
<h2>What the consulate checks besides money</h2>
<p>Health insurance, no criminal record that threatens public order, and the fee paid. At renewal, the regulation also asks that school-age children in your care go to school in Spain. The ${h.src('esLondonNlv', 'Spanish consulate in London')} publishes its own list, which is a good example of the paperwork; other consulates differ in detail.</p>
<h2>After you arrive</h2>
<p>Within ${es.nlv.tieWithinMonths} month of entering Spain you ask for your residence card (TIE). You can renew from ${es.nlv.renewWindowMonths} months before the permit ends, and up to ${es.nlv.graceMonths} months after, with a fine. After ${es.longTerm.years} years of legal residence you can ask for long-term residence. ${h.a('residency-in-spain', 'Work out your renewal dates')}.</p>`;
    },
  },
});
