import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'malaysia-digital-nomad-visa', group: 'remote', order: 5, mini: 'my_dr', miniHref: 'remote-work-visa',
  related: ['remote-work-visa', 'thailand-dtv-visa', 'croatia-digital-nomad-visa', 'dubai-residence-visa'],
  sources: ['myDeRantau', 'ecb'],
  en: {
    slug: 'malaysia-digital-nomad-visa', nav: 'Malaysia digital nomad visa', card: 'Tech or not, whether your income qualifies, and the fees for you and your family.',
    title: 'Malaysia Digital Nomad Visa 2026: DE Rantau Income and Fees',
    description: 'Malaysia digital nomad visa (DE Rantau) in 2026: US$36,000 a year in tech, US$60,000 outside tech, fees per person and the pass, for up to 48 months in all.',
    h1: 'Malaysia digital nomad visa: eligibility and cost',
    intro: 'Malaysia\'s DE Rantau Nomad Pass is run by MDEC, the state agency for the digital economy. Your sector sets the income bar.',
    resume: (h) => {
      const { my } = K(h);
      return `Malaysia's digital nomad visa is the DE Rantau Nomad Pass, managed by MDEC. Version 11.0 of its official FAQ, dated 1 November 2026, sets the minimum yearly income at US$${h.num(my.techUsd)} for tech talent and US$${h.num(my.nonTechUsd)} for other professions. The pass is a Professional Visit Pass valid for 3 to 12 months at first, with up to three renewals of 12 months, for a total of ${my.maxMonths} months, subject to continued eligibility. The main applicant must be over ${my.minAge}. A spouse, children and parents can come as dependants, but a spouse cannot work in Malaysia and each application is assessed separately. The processing fee is RM ${h.num(my.feeMain)} for the applicant and RM ${h.num(my.feeDependant)} per dependant, both including 8% sales and service tax and not refundable, and the immigration pass itself is paid on top for each person. You do not need to be in Malaysia to apply. The calculator checks your income against the bar for your sector and adds up the fees for your family.`;
    },
    faqs: (h) => {
      const { my } = K(h);
      return [
        { q: 'What counts as tech for DE Rantau?', a: 'The MDEC FAQ lists the roles that count as tech talent and those that count as non-tech. Your role decides whether the bar is US$36,000 or US$60,000 a year. If your job is on the tech list, the lower bar applies even if your employer is not a tech company.' },
        { q: 'Can my spouse work in Malaysia on a DE Rantau dependant pass?', a: 'No. The FAQ answers that a spouse cannot work in Malaysia under this pass. A spouse who wants to work remotely as well would need to qualify for a pass of their own, with their own income and processing fee.' },
        { q: 'How long can I stay in Malaysia as a digital nomad?', a: `Up to ${my.maxMonths} months in all: a first pass of 3 to 12 months, then up to three renewals of 12 months. Each renewal depends on continued eligibility, so your income must still reach the bar for your sector when you renew.` },
      ];
    },
    body: (h) => {
      const { my, M } = K(h);
      const rows = [[0, 12], [1, 12], [3, 12], [0, 6]].map(([d, mo]) => { const r = M.myDeRantau(true, my.techUsd, d, mo); return [`You + ${d}, ${mo} months`, h.m(r.processing, 'MYR'), h.m(r.pass, 'MYR'), h.m(r.total, 'MYR')]; });
      return `<h2>Malaysia Digital Nomad Visa: fees for a family</h2>
${h.table(['Applicants', 'Processing fees', 'Immigration pass', 'Total'], rows, 'MDEC, DE Rantau FAQ version 11.0', ['l', 'r', 'r', 'r'])}
<p>Source: the ${h.src('myDeRantau', 'DE Rantau Pass FAQ, version 11.0')}. The income bars are in US dollars; in euros at the ${h.src('ecb', 'European Central Bank rate')} of ${h.date(h.P.fx.date)}, US$${h.num(my.techUsd)} is ${h.m(M.toEur(my.techUsd, 'USD'))} a year.</p>
<h2>Who can come with you</h2>
<p>A husband, wife or common-law partner; children, adopted children and stepchildren under ${my.childUnderAge}; a child with special needs at any age; and the main holder's parents. At renewal, children over 18 can no longer be renewed as dependants.</p>
<h2>Approval is per person</h2>
<p>The approval of the main applicant does not guarantee the approval of the dependants: each file is assessed on its own, and processing fees are not refundable.</p>
<h2>Compare</h2>
<p>Thailand's ${h.a('thailand-dtv-visa', 'DTV')} looks at savings rather than income. ${h.a('remote-work-visa', 'Compare all the remote-work visas')}.</p>`;
    },
  },
});
