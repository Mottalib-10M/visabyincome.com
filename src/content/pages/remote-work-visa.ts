import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'remote-work-visa', group: 'remote', order: 0, mini: 'remote', miniHref: 'home',
  related: ['spain-digital-nomad-visa', 'portugal-digital-nomad-visa', 'croatia-digital-nomad-visa', 'malaysia-digital-nomad-visa'],
  sources: ['esLey14', 'esSmi2026', 'ptMneResidency', 'itLondon', 'hrMup', 'myDeRantau', 'aeRemote', 'ecb'],
  en: {
    slug: 'remote-work-visa', nav: 'Remote work visa: compare', card: 'Six digital nomad visas against your income and household, in euros.',
    title: 'Remote Work Visa 2026: Six Digital Nomad Visas Compared',
    description: 'Remote work visa thresholds in 2026: Spain, Portugal, Italy, Croatia, Malaysia and the UAE compared in euros for your household. See which ones you reach.',
    h1: 'Remote work visa: which ones your income reaches',
    intro: 'Six countries with an official remote-work visa, one income: yours. Family add-ons are counted where the law gives them.',
    resume: (h) => {
      const { M, pt, hr, my, ae } = K(h);
      return `A remote work visa, or digital nomad visa, lets you live in a country while working for an employer or clients elsewhere. Their income thresholds differ widely. In 2026 one person needs ${h.m(M.esDnv('2026', 1).monthly)} a month in Spain, ${h.m(pt.rmmg['2026'] * pt.d8Multiple)} in Portugal, ${h.m(hr.monthly)} in Croatia and ${h.m(M.itDnvNeed())} a year, about ${h.m(M.itDnvNeed() / 12)} a month, in Italy. Malaysia asks US$${h.num(my.techUsd)} a year in tech, about ${h.m(M.toEur(my.techUsd / 12, 'USD'))} a month at the European Central Bank rate of ${h.date(h.P.fx.date)}, and the UAE asks a salary of US$${h.num(ae.remote.minSalaryUsd)} a month, about ${h.m(M.toEur(ae.remote.minSalaryUsd, 'USD'))}. For a family, Spain adds 75% of its base for the first member and 25% for each other, and Croatia adds 10% of its average net wage per member; the other official pages we read give one figure per applicant. The calculator compares your monthly income with each threshold for your household and sorts the visas you reach first.`;
    },
    faqs: (h) => {
      const { M } = K(h);
      return [
        { q: 'Which digital nomad visa has the lowest income requirement?', a: (() => { const r = M.match(0, 1, 'remote', 99).slice().sort((x: any, y: any) => x.need - y.need); return `Among the six we cover, for one person in 2026: ${r[0].country} (${h.m(r[0].need)} a month), then ${r[1].country} (${h.m(r[1].need)}) and ${r[2].country} (${h.m(r[2].need)}). Amounts set in dollars move with the exchange rate, and the family add-ons of Spain and Croatia change the order for a couple or a family. Run the calculator above with your own household to see the order that applies to you.`; })() },
        { q: 'Is the income for a remote work visa gross or net?', a: 'Most official pages say "income" without saying gross or net. Mexico, which we cover for residence, is explicit about net; for the nomad visas, show gross earnings with your tax documents. Where a threshold is close to your income, ask the consulate which figure it reads.' },
        { q: 'Can I hold a remote work visa and work for local clients?', a: 'Spain allows up to 20% of a freelancer\'s work for Spanish clients; Croatia and the UAE require the work to be for employers outside the country. Each page gives the rule. Read the rule before you sign a local client.' },
      ];
    },
    body: (h) => {
      const { M } = K(h);
      const remote = M.PROGRAMMES.filter((p: any) => p.kind === 'remote');
      const rows = remote.map((p: any) => [h.a(p.page, `${p.country}: ${p.name}`), h.m(p.monthlyEur(1)), h.m(p.monthlyEur(2)), h.m(p.monthlyEur(4)), p.note]);
      return `<h2>Remote Work Visa: thresholds by household</h2>
${h.table(['Visa', '1 person', 'Couple', 'Family of 4', 'How it is set'], rows, `Monthly, in euros; non-euro amounts at the European Central Bank rate of ${h.date(h.P.fx.date)}`, ['l', 'r', 'r', 'r', 'l'])}
<p>Sources: ${h.src('esLey14', 'Spain')}, ${h.src('ptMneResidency', 'Portugal')}, ${h.src('itLondon', 'Italy')}, ${h.src('hrMup', 'Croatia')}, ${h.src('myDeRantau', 'Malaysia')}, ${h.src('aeRemote', 'UAE')}, and the ${h.src('ecb', 'European Central Bank rates')}.</p>
<h2>Reading the table</h2>
<p>Where a country gives no family add-on, the figure stays flat: that does not mean a consulate will not ask for more for a family. Thailand's ${h.a('thailand-dtv-visa', 'DTV')} is not in the table because it tests a bank balance, not a monthly income.</p>
<h2>Beyond the threshold</h2>
<p>Experience (Spain, Italy), the age of the employer (Spain), health insurance (everywhere) and the type of contract all count. Read the page of each visa before you apply.</p>`;
    },
  },
});
