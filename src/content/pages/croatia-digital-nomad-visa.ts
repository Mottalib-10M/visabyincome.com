import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'croatia-digital-nomad-visa', group: 'remote', order: 4, mini: 'hr_dn', miniHref: 'remote-work-visa',
  related: ['remote-work-visa', 'italy-digital-nomad-visa', 'spain-digital-nomad-visa', 'portugal-digital-nomad-visa'],
  sources: ['hrMup'],
  en: {
    slug: 'croatia-digital-nomad-visa', nav: 'Croatia digital nomad visa', card: 'Money to show for your stay and family, and the state fees, in Croatia or at a consulate.',
    title: 'Croatia Digital Nomad Visa 2026: €3,622.50 a Month and Fees',
    description: 'Croatia digital nomad visa in 2026: €3,622.50 a month or the sum for your whole stay, +10% of the average wage per family member, up to 18 months, plus fees.',
    h1: 'Croatia digital nomad visa: what to show and what to pay',
    intro: 'Croatia lets digital nomads stay up to 18 months. The money can be shown as monthly income or as a lump sum.',
    resume: (h) => {
      const { hr, M } = K(h);
      return `Croatia grants temporary stay to digital nomads who work through technology for an employer or their own company registered outside Croatia, and do not work for Croatian employers. The Ministry of the Interior sets the means at ${hr.avgNetMultiple} times the average monthly net wage of the previous year: ${h.m(hr.monthly)} a month. Instead of a monthly income, you can show the whole sum for the stay in your account: ${h.m(hr.lump['12'])} for 12 months, ${h.m(hr.lump['18'])} for ${hr.maxMonths} months. Each family member adds 10% of the average net wage, ${h.m(M.hrNomad(12, 1).perMember)} a month. The stay lasts up to ${hr.maxMonths} months; a new digital nomad application can be made only ${hr.waitMonths} months after the previous stay ended. State fees depend on where you apply: at a police station in Croatia, ${h.m(M.hrFees(1, 'police').per)} per person; through an embassy or consulate, ${h.m(M.hrFees(1, 'mission').per)} with the long-stay visa. You also need health insurance covering Croatia.`;
    },
    faqs: (h) => {
      const { hr } = K(h);
      return [
        { q: 'Can I stay longer than 18 months as a digital nomad in Croatia?', a: `Not in one go: the stay lasts up to ${hr.maxMonths} months. You can apply again as a digital nomad ${hr.waitMonths} months after it ended. If you want to stay in Croatia for good, you need another residence ground, such as work for a Croatian employer or family reasons, which this site does not cover.` },
        { q: 'Do I pay tax in Croatia as a digital nomad?', a: 'The Ministry of the Interior page deals with residence. Tax questions belong to the Croatian tax administration, which we have not read for this page. Ask the tax administration, or an adviser, whether your stay makes you tax resident and how your foreign salary is treated before you apply.' },
        { q: 'Can I work for Croatian clients?', a: 'No. The status is for work done for an employer or your own company registered outside Croatia. The ministry page makes this a condition of the status itself: income from a Croatian employer or client does not count towards the threshold.' },
      ];
    },
    body: (h) => {
      const { hr, M } = K(h);
      const rows = [0, 1, 2, 3].map((n) => { const r = M.hrNomad(12, n); return [`You + ${n}`, h.m(r.monthly), h.m(r.lump)]; });
      const F = hr.fees;
      return `<h2>Croatia Digital Nomad Visa: means by household, 12-month stay</h2>
${h.table(['Household', 'Monthly income', 'Or lump sum for 12 months'], rows, `${hr.avgNetMultiple} × the average net wage, +10% of it per family member`, ['l', 'r', 'r'])}
<p>Source: ${h.src('hrMup', 'Ministry of the Interior, temporary stay of digital nomads')}.</p>
<h2>State fees per person</h2>
${h.table(['Item', 'In Croatia (police)', 'Abroad (embassy)'], [['Temporary stay', h.m(F.police.stay), h.m(F.mission.stay)], ['Long-stay visa (D)', '–', h.m(F.mission.visaD)], ['Residence card', h.m(F.police.card + F.police.cardAdmin), h.m(F.mission.card)], ['Total', h.m(M.hrFees(1, 'police').per), h.m(M.hrFees(1, 'mission').per)]], 'Fees published by the Ministry of the Interior', ['l', 'r', 'r'])}
<p>A faster residence card costs ${h.m(F.police.cardFast)} instead of ${h.m(F.police.card)} at the police.</p>
<h2>Compare</h2>
<p>See how Croatia stands against Spain, Portugal, Italy and Malaysia with the ${h.a('remote-work-visa', 'remote-work visa checker')}.</p>`;
    },
  },
});
