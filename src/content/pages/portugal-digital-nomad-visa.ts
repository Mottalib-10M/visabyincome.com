import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'portugal-digital-nomad-visa', group: 'remote', order: 2, mini: 'pt_d8', miniHref: 'portugal-d7-visa',
  related: ['portugal-residency', 'portugal-d7-visa', 'nhr-portugal', 'remote-work-visa'],
  sources: ['ptMneResidency', 'ptPortaria1563', 'ptRmmg', 'ptMneFees'],
  en: {
    slug: 'portugal-digital-nomad-visa', nav: 'Portugal digital nomad visa', card: 'Whether your last three months of income reach four times the 2026 minimum wage.',
    title: 'Portugal Digital Nomad Visa 2026: Your 3-Month Average',
    description: 'Portugal digital nomad visa in 2026: your average income over the last three months must reach four times the minimum wage, so €3,680. Check your own figures.',
    h1: 'Portugal digital nomad visa: your last three months',
    intro: 'For the Portugal digital nomad visa, the state does not look at a yearly salary: it averages what you earned in the last three months.',
    resume: (h) => {
      const { pt } = K(h);
      const need = pt.rmmg['2026'] * pt.d8Multiple;
      return `Portugal's digital nomad visa, the residence visa for professional activity done remotely, asks for proof of an average monthly income over the last ${pt.d8MonthsAveraged} months of at least ${pt.d8Multiple} times the Portuguese minimum monthly wage. With the minimum wage at ${h.m(pt.rmmg['2026'])} from 1 January 2026, the threshold is ${h.m(need)} a month. The income must come from a work contract, a company contract or service contracts with entities abroad, and an employee proves the link with the contract or a declaration from the employer. You also give a document showing where you are tax resident. The national visa fee is ${h.m(pt.visaFee)}, with exemptions for children under ${pt.visaFeeFreeUnderAge}. Because the test is an average, one strong month can make up for a weak one, but a fall in your income in the months before the appointment can bring you under the line. The 2027 minimum wage was not yet published on ${h.date(h.P.retrieved_at)}; when it rises, the threshold rises with it.`;
    },
    faqs: (h) => {
      const { pt } = K(h);
      return [
        { q: 'Is the Portugal digital nomad threshold gross or net?', a: 'The visa portal speaks of average monthly income without saying gross or net. Show your gross earnings with your tax documents and expect the consulate to look at what is actually paid to you. Leave a margin above it, since the average is checked on your recent statements.' },
        { q: 'Can freelancers get the Portugal digital nomad visa?', a: 'Yes. A freelancer shows a company contract, service contracts or documents proving services provided to one or more clients, instead of a work contract. The average over the last three months is worked out the same way as for an employee, and the documents must show where the income comes from.' },
        { q: 'How much is the Portugal digital nomad visa fee?', a: `The fee for a national visa is ${h.m(pt.visaFee)}, according to the visa portal of the Ministry of Foreign Affairs. Children under ${pt.visaFeeFreeUnderAge} are exempt. Other costs, such as translations, health insurance and the criminal record certificate, come on top and depend on your country.` },
      ];
    },
    body: (h) => {
      const { pt } = K(h);
      const need = pt.rmmg['2026'] * pt.d8Multiple;
      const rows = [[3000, 3000, 3000], [4500, 3000, 3600], [3700, 3700, 3600], [5000, 2500, 3600]].map((r) => { const x = h.M.ptD8(r); return [r.map((n) => h.m(n)).join(' / '), h.m(x.avg), x.ok ? 'Yes' : 'No']; });
      return `<h2>Portugal Digital Nomad Visa: examples of three-month averages</h2>
${h.table(['Months 1 / 2 / 3', 'Average', `Reaches ${h.m(need)}?`], rows, `Threshold: ${pt.d8Multiple} × ${h.m(pt.rmmg['2026'])}`, ['l', 'r', 'r'])}
<p>The rule is on the ${h.src('ptMneResidency', 'visa portal of the Ministry of Foreign Affairs')}; the minimum wage comes from ${h.src('ptRmmg', 'Decree-Law 139/2025')}; the fee from the ${h.src('ptMneFees', 'fee page')}.</p>
<h2>The documents</h2>
<p>For employees: the work contract, or a declaration from the employer confirming the working relationship. For freelancers: a company contract, service contracts, or documents proving services to one or more clients. In both cases: proof of the average income, and a document on your tax residence.</p>
<h2>Family members</h2>
<p>Family members who come with you apply for a residence visa as accompanying family and show the family link and the means to support them. For those means the visa portal sends to ${h.src('ptPortaria1563', 'Ordinance 1563/2007')}: ${Math.round(pt.d7.pctOtherAdult * 100)}% of the minimum wage for a further adult, ${Math.round(pt.d7.pctChild * 100)}% for a child. It does not say how that adds to the four minimum wages of the main applicant: ask the consulate for the total it expects.</p>
<h2>Nomad visa or D7</h2>
<p>If your money comes from a pension, rents or investments rather than from work, the ${h.a('portugal-d7-visa', 'D7 visa')} is the one to ask for. ${h.a('portugal-residency', 'Compare both on your income')}.</p>`;
    },
  },
});
