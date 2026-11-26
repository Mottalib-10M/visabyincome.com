import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'portugal-residency', group: 'settle', order: 6, mini: 'pt_route', miniHref: 'portugal-digital-nomad-visa',
  related: ['portugal-digital-nomad-visa', 'portugal-d7-visa', 'portugal-immigration', 'how-to-move-to-spain'],
  sources: ['ptMneResidency', 'ptPortaria1563', 'ptRmmg'],
  en: {
    slug: 'portugal-residency', nav: 'Portugal residency: which visa', card: 'Which residence visa fits your income, remote work or passive, and the monthly minimum.',
    title: 'Portugal Residency 2026: D7 or Digital Nomad Visa for You?',
    description: 'Portugal residency without investing: the D7 for pensions and passive income, the digital nomad visa for remote work. Which one fits your income in 2026.',
    h1: 'Portugal residency: D7 or digital nomad visa?',
    intro: 'Two residence visas cover most people moving to Portugal on their own money. Where the money comes from decides which.',
    resume: (h) => {
      const { pt } = K(h);
      return `For residency in Portugal without an investment, the choice is usually between two residence visas. The D7, for retirees and people living on passive income, asks one Portuguese minimum wage for the applicant, ${h.m(pt.rmmg['2026'])} a month in 2026, plus half of it for a spouse. The digital nomad visa, for professional activity done remotely, asks for an average income over the last three months of ${pt.d8Multiple} times the minimum wage, ${h.m(pt.rmmg['2026'] * pt.d8Multiple)} a month. The source of the money decides: a pension, rents, dividends or royalties lead to the D7; a salary from a foreign employer or freelance income from clients abroad leads to the nomad visa. Both are asked for at the Portuguese consulate for your place of residence, with the same general documents, and both lead to a residence permit granted in Portugal by the immigration agency, AIMA. The calculator tells you which route your income points to and whether it reaches the minimum.`;
    },
    faqs: (h) => {
      const { pt } = K(h);
      return [
        { q: 'Can I combine a pension and remote work for Portuguese residency?', a: 'Each visa looks at its own kind of income. If most of your money comes from remote work, the nomad visa threshold applies to that work income; a pension can strengthen a D7 file but does not count towards the nomad average.' },
        { q: 'Which is cheaper to apply for, the D7 or the digital nomad visa?', a: `Both are national visas with the same fee, ${h.m(pt.visaFee)}. The real difference is the income asked: one minimum wage for the applicant under the D7, against four times the minimum wage, averaged over three months, for the remote work visa. Translations and insurance cost the same for both.` },
        { q: 'Who grants the residence permit once I am in Portugal?', a: 'AIMA, the Agency for Integration, Migrations and Asylum. We could not read its pages on renewals and permanent residence on 26 November 2026, so they are not covered here. Check the AIMA website for your appointment and the documents to bring.' },
      ];
    },
    body: (h) => {
      const { pt } = K(h);
      return `<h2>Portugal Residency: the two visas side by side</h2>
${h.table(['', 'D7', 'Digital nomad'], [['Income from', 'Pension, rents, dividends, royalties', 'Salary or freelance work for clients abroad'], ['Measure', '1 minimum wage, +50% per further adult, +30% per child', `${pt.d8Multiple} × the minimum wage, average of ${pt.d8MonthsAveraged} months`], ['Monthly figure for one person, 2026', h.m(h.M.ptD7(0).need), h.m(pt.rmmg['2026'] * pt.d8Multiple)], ['Visa fee', h.m(pt.visaFee), h.m(pt.visaFee)]], 'Visa portal of the Ministry of Foreign Affairs; Decree-Law 139/2025', ['l', 'l', 'l'])}
<p>Sources: the ${h.src('ptMneResidency', 'visa portal')}, ${h.src('ptPortaria1563', 'Ordinance 1563/2007')} and ${h.src('ptRmmg', 'Decree-Law 139/2025')}.</p>
<h2>Documents common to both</h2>
<p>The application form, two photos, a passport valid three months beyond your planned return, travel insurance covering medical costs and repatriation, and a criminal record certificate.</p>
<h2>Details of each route</h2>
<p>See the ${h.a('portugal-d7-visa', 'D7 page')} and the ${h.a('portugal-digital-nomad-visa', 'digital nomad page')}. For tax after the move, see ${h.a('nhr-portugal', 'IFICI')}.</p>`;
    },
  },
});
