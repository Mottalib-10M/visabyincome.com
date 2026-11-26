import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'italy-elective-residence-visa', group: 'retire', order: 3, mini: 'it_erv', miniHref: 'italy-digital-nomad-visa',
  related: ['italy-digital-nomad-visa', 'best-places-to-retire-to-in-the-world', 'spain-non-lucrative-visa', 'portugal-d7-visa'],
  sources: ['itAdelaide', 'itLondonErv'],
  en: {
    slug: 'italy-elective-residence-visa', nav: 'Italy elective residence visa', card: 'Whether your pensions and rents reach €31,000 a year, the work income that does not count.',
    title: 'Italy Elective Residence Visa 2026: €31,000 Passive Income',
    description: 'Italy elective residence visa in 2026: at least €31,000 a year of passive income per applicant, no work allowed, a registered lease. What counts and what not.',
    h1: 'Italy elective residence visa: the income that counts',
    intro: 'Elective residence is Italy\'s visa for people who live on their own means and will not work in Italy.',
    resume: (h) => {
      const { it } = K(h);
      return `Italy's elective residence visa lets someone settle in Italy on regular income that does not come from work. The checklist of the Italian consulate in Adelaide, dated 14 August 2026, asks for at least ${h.m(it.erv.minYearPerApplicant)} a year per applicant, from property, stable economic activities or other sources, shown on at least three months of bank statements. The visa allows no work in Italy at all, and the consulate says plainly that you cannot fund your stay through any kind of work. You also need proof of accommodation, a deed of purchase or a lease registered with the Italian tax agency (an invitation letter does not count), and travel insurance covering at least ${h.m(it.erv.minInsurance)} of emergency hospital costs and repatriation. Pensions, rents and dividends count; a salary, even from abroad, does not. Other consulates publish their own lists and may ask more for a spouse and children; the Adelaide checklist gives only the figure per applicant, which is the one the calculator uses.`;
    },
    faqs: (h) => {
      const { it } = K(h);
      return [
        { q: 'Does remote work count for the Italian elective residence visa?', a: 'No. The visa allows no work, and the Adelaide consulate states that the stay cannot be funded by any kind of work. If you work remotely, look at the Italian digital nomad visa. The two visas test different money: passive income for elective residence, work income for the nomad visa.' },
        { q: 'How much for a couple on the elective residence visa?', a: `The checklist we read gives ${h.m(it.erv.minYearPerApplicant)} per applicant. The checklist says nothing about a spouse or children applying with you, and the London consulate only asks for adequate means to support them; we have read no official figure for a family, so ask your consulate. A spouse applying on their own income would need to show the same amount.` },
        { q: 'Can I stay in a hotel or with friends?', a: 'No. The consulate asks for a deed of purchase or a lease registered with the tax agency. An invitation letter does not meet the requirement. Owning a yacht or another boat does not meet the requirement either. Sign the lease and register it before the appointment, because the consulate looks at the registered document.' },
      ];
    },
    body: (h) => {
      const { it } = K(h);
      return `<h2>Italy Elective Residence Visa: what counts and what does not</h2>
${h.table(['Income', 'Counts?'], [['Pension, annuity', 'Yes'], ['Rents from property', 'Yes'], ['Income from investment funds', 'Yes'], ['Salary from an employer', 'No'], ['Any other work in Italy', 'Not allowed']], `At least ${h.m(it.erv.minYearPerApplicant)} a year per applicant`, ['l', 'l'])}
<p>Sources: the amount comes from the ${h.src('itAdelaide', 'elective residence checklist of the Italian consulate in Adelaide')}, ${h.date(h.P.sources.itAdelaide.published)}; the kinds of income from the ${h.src('itLondonErv', 'elective residence page of the consulate in London')}, which names pensions, annuities, income from properties and investment funds, and sets aside income from employment.</p>
<h2>The documents</h2>
<ul><li>The visa form with a recent photo.</li><li>A passport valid at least three months beyond the visa.</li><li>A return ticket booking and a detailed itinerary.</li><li>A deed of purchase or a registered lease.</li><li>Bank statements over at least three months showing the regular income.</li><li>Travel insurance of at least ${h.m(it.erv.minInsurance)}.</li></ul>
<h2>Compare</h2>
<p>Spain's ${h.a('spain-non-lucrative-visa', 'non-lucrative visa')} and Portugal's ${h.a('portugal-d7-visa', 'D7')} serve the same purpose. ${h.a('best-places-to-retire-to-in-the-world', 'See which your pension opens')}.</p>`;
    },
  },
});
