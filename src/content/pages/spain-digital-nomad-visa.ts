import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'spain-digital-nomad-visa', group: 'remote', order: 1, mini: 'es_dnv', miniHref: 'spain-non-lucrative-visa',
  related: ['how-to-move-to-spain', 'spain-beckham-law', 'residency-in-spain', 'remote-work-visa'],
  sources: ['esLey14', 'esUge', 'esSmi2026', 'esSmi2027', 'esCanberra'],
  en: {
    slug: 'spain-digital-nomad-visa', nav: 'Spain digital nomad visa', card: 'Income your household needs in 2026 and 2027, worked out from the minimum wage.',
    title: 'Spain Digital Nomad Visa 2026: Income for Your Household',
    description: 'Spain digital nomad visa income in 2026 and 2027: 200% of the minimum wage, plus 75% and 25% per family member, fee, permit length and the conditions to meet.',
    h1: 'Spain digital nomad visa: the income your household needs',
    intro: 'The Spain digital nomad visa is officially the visa for international telework. Its threshold moves with the minimum wage, so it changes every year.',
    resume: (h) => {
      const { es, M, pct } = K(h);
      const one = M.esDnv('2026', 1), two = M.esDnv('2026', 2), next = M.esDnv('2027', 1);
      return `Spain's digital nomad visa, officially the visa for international telework, asks for a monthly income of at least ${pct(es.dnv.pctMain)} of the Spanish minimum wage for the applicant, ${pct(es.dnv.pctFirst)} more for the first family member and ${pct(es.dnv.pctOther)} more for each further one. With the 2026 minimum wage of ${h.m(es.smi['2026'].month14)} a month paid 14 times, one person needs ${h.m(one.monthly)} a month and a couple ${h.m(two.monthly)}. The 2027 minimum wage is already published, ${h.m(es.smi['2027'].month14)}, which lifts the single threshold to ${h.m(next.monthly)} for applications from January 2027. The income must come from work done remotely for a company outside Spain; a freelancer may take Spanish clients for up to ${es.dnv.maxSpainSharePct}% of the work. You also need a degree or ${es.dnv.minExperienceYears} years of experience, a working relationship of at least ${es.dnv.minRelationMonths} months, and an employer or client active for at least ${es.dnv.minCompanyYears} year. The application fee read on the ministry's page is ${h.m(es.dnv.fee)} per person.`;
    },
    faqs: (h) => {
      const { es, M } = K(h);
      return [
        { q: 'Does Spain count the minimum wage over 12 or 14 months for the nomad visa?', a: `The decree sets the minimum wage per month, paid 14 times a year: ${h.m(es.smi['2026'].month14)} in 2026. The Large Companies Unit applies the percentages to that monthly figure. Some consulates spread the yearly wage over 12 months instead, which gives ${h.m(M.esDnv('2026', 1, 'month12').monthly)} for one person. The calculator shows both, so you can see the worst case.` },
        { q: 'Which figure does the Spanish embassy in Canberra use?', a: `Its page computes ${h.m(es.dnv.canberra.monthly)} a month from a minimum wage of ${h.m(es.dnv.canberra.smiBasis)} over 12 months: that is the ${es.dnv.canberra.smiYear} wage. It has not been updated for 2026, so applying with exactly that income could leave you short. Use the current figure.` },
        { q: 'How long does the Spanish digital nomad visa last?', a: `The visa is valid for up to ${es.dnv.visaMaxMonths} months. Within ${es.dnv.applyBeforeVisaEndDays} days before it ends you can ask, from Spain, for a residence permit of up to ${es.dnv.permitMaxYears} years, renewable for ${es.dnv.renewYears} years at a time while the conditions still hold.` },
      ];
    },
    body: (h) => {
      const { es, M } = K(h);
      const rows = [1, 2, 3, 4, 5].map((n) => [`${n} ${n === 1 ? 'person' : 'people'}`, h.m(M.esDnv('2026', n).monthly), h.m(M.esDnv('2027', n).monthly), h.m(M.esDnv('2026', n, 'month12').monthly)]);
      return `<h2>Spain Digital Nomad Visa: threshold by household size, 2026 and 2027</h2>
${h.table(['Household', '2026', '2027', '2026, wage over 12 months'], rows, 'Monthly income, worked out from Royal Decrees 126/2026 and 1013/2026', ['l', 'r', 'r', 'r'])}
<p>The percentages come from the ${h.src('esUge', 'FAQ of the Large Companies Unit')}, which handles these permits. The minimum wage comes from the ${h.src('esSmi2026', '2026 decree')} and the ${h.src('esSmi2027', '2027 decree')}.</p>
<h2>Who can apply</h2>
<p>A national of a country outside the European Union who works at a distance, only through computers and telecommunications, for a company based outside Spain. An employee must have worked for that company for at least ${es.dnv.minRelationMonths} months; a freelancer must have had a commercial contract with foreign clients for as long. The company must have been really active for at least ${es.dnv.minCompanyYears} year. Holders of a non-lucrative permit cannot switch by claiming they already worked remotely: that permit never allowed work.</p>
<h2>Social security and health cover</h2>
<p>An employee is registered with Spanish social security through the foreign employer, unless an agreement between Spain and the home country keeps him in the home system, proved by a certificate. A freelancer registers as self-employed in Spain; the agreement route does not apply to him. Private health insurance must be equivalent to the public system: travel insurance or policies with waiting periods or co-payments are refused.</p>
<h2>Visa from abroad, or permit from Spain</h2>
<p>From abroad you ask the consulate for the visa, valid for up to ${es.dnv.visaMaxMonths} months, which lets you live and work remotely in Spain. Already in Spain legally, you ask the Large Companies Unit directly for the residence permit of up to ${es.dnv.permitMaxYears} years. Both routes are set by ${h.src('esLey14', 'Law 14/2013')}.</p>
<h2>Why the income test is stricter than it looks</h2>
<p>The threshold is a floor for income from work, and the consulate looks at your recent statements. An income that just reaches ${h.m(M.esDnv('2026', 1).monthly)} in 2026 will fall short if your appointment slips into 2027, when the wage, and so the threshold, rises.</p>`;
    },
  },
});
