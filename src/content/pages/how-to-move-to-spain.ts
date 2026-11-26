import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'how-to-move-to-spain', group: 'settle', order: 0, mini: 'es_route', miniHref: 'spain-digital-nomad-visa',
  related: ['spain-digital-nomad-visa', 'spain-non-lucrative-visa', 'residence-card-in-spain', 'spain-beckham-law'],
  sources: ['esLey14', 'esRd1155', 'esSmi2026', 'esIprem'],
  en: {
    slug: 'how-to-move-to-spain', nav: 'How to move to Spain', card: 'Which of the two income visas fits what you live on, and the threshold for your household.',
    title: 'Move to Spain Without a Job Offer: Which Visa Fits in 2026',
    description: 'How to move to Spain without a Spanish employer: the digital nomad visa for remote work, the non-lucrative visa for pensions and savings, and their income.',
    h1: 'How to move to Spain without a job offer',
    intro: 'To move to Spain without a job offer from a Spanish employer, two visas cover most people: one for remote work, one for a pension or savings.',
    resume: (h) => {
      const { M } = K(h);
      return `To move to Spain without a job offer from a Spanish employer, most people use one of two visas, chosen by where their money comes from. If you work remotely for an employer or clients abroad, the digital nomad visa, officially the international telework visa, asks for twice the Spanish minimum wage: ${h.m(M.esDnv('2026', 1).monthly)} a month for one person in 2026 and ${h.m(M.esDnv('2026', 2).monthly)} for a couple. If you live on a pension, rents or savings and will not work at all, the non-lucrative visa asks for four times the IPREM index: ${h.m(M.esNlv(0).monthly)} a month for one person and ${h.m(M.esNlv(1).monthly)} for a couple. The first is set by the law on entrepreneurs, the second by the immigration regulation. Both start with an application at the Spanish consulate for your place of residence, and both are followed in Spain by a residence card and, after five years, long-term residence. The calculator tells you which route fits your source of income and whether the amount reaches it.`;
    },
    faqs: (h) => {
      const { M } = K(h);
      return [
        { q: 'Which is easier: the non-lucrative or the digital nomad visa?', a: `It depends on your money, not on difficulty. For one person, the nomad visa asks ${h.m(M.esDnv('2026', 1).monthly)} a month from remote work, the non-lucrative ${h.m(M.esNlv(0).monthly)} from any non-work source. You cannot pick the non-lucrative visa if you plan to keep working.` },
        { q: 'Can I apply for the digital nomad permit from inside Spain?', a: 'Yes, if you are already in Spain legally, for example as a visitor. The non-lucrative visa, by contrast, must be asked for at a consulate abroad. In that case the Large Companies Unit grants a permit of up to three years directly, without going back to a consulate.' },
        { q: 'Do I need to speak Spanish to move to Spain?', a: 'Neither visa sets a language test. The consulate may ask for documents to be translated: check its own list. Learning Spanish still matters for daily life and for the appointments with the immigration office and the police, which are usually held in Spanish.' },
      ];
    },
    body: (h) => {
      const { M } = K(h);
      const rows = [1, 2, 3, 4].map((n) => [`${n} ${n === 1 ? 'person' : 'people'}`, h.m(M.esDnv('2026', n).monthly), h.m(M.esNlv(n - 1).monthly)]);
      return `<h2>Move to Spain without a job offer: the two thresholds, by household</h2>
${h.table(['Household', 'Digital nomad visa', 'Non-lucrative visa'], rows, 'Monthly amounts in 2026', ['l', 'r', 'r'])}
<p>The nomad figure uses the ${h.src('esSmi2026', '2026 minimum wage')} and the percentages of ${h.src('esLey14', 'Law 14/2013')}; the non-lucrative figure uses the ${h.src('esIprem', 'IPREM')} and the ${h.src('esRd1155', 'Royal Decree 1155/2024')}.</p>
<h2>Remote work</h2>
<p>A salary from a company outside Spain, or freelance work mostly for clients abroad. See the ${h.a('spain-digital-nomad-visa', 'digital nomad visa')} for the conditions on experience and on the employer, and the ${h.a('spain-beckham-law', 'Beckham regime')} for tax.</p>
<h2>Pension, rents or savings</h2>
<p>Income that does not come from work, or savings that cover the whole period. See the ${h.a('spain-non-lucrative-visa', 'non-lucrative visa')}.</p>
<h2>Once in Spain</h2>
<p>Ask for the ${h.a('residence-card-in-spain', 'residence card')} within a month, follow the ${h.a('residency-in-spain', 'renewal calendar')}, and watch your absences for ${h.a('spain-permanent-residence', 'long-term residence')}.</p>`;
    },
  },
});
