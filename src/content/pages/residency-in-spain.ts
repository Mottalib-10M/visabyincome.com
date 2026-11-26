import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'residency-in-spain', group: 'settle', order: 1, mini: 'es_renew', miniHref: 'spain-permanent-residence',
  related: ['spain-permanent-residence', 'residence-card-in-spain', 'spain-non-lucrative-visa', 'spain-digital-nomad-visa'],
  sources: ['esRd1155', 'esLey14'],
  en: {
    slug: 'residency-in-spain', nav: 'Residency in Spain: renewals', card: 'When your permit ends, when to renew, and when five years of residence are reached.',
    title: 'Residency in Spain 2026: Your Permit Renewal Calendar',
    description: 'Residency in Spain: when your non-lucrative or digital nomad permit ends, the window to renew, the late-filing grace period and when five years are reached.',
    h1: 'Residency in Spain: your renewal calendar',
    intro: 'Residency in Spain runs on a fixed calendar. Pick your permit and the month it started: the dates follow from the regulation.',
    resume: (h) => {
      const { es } = K(h);
      return `Residency in Spain on a non-lucrative or digital nomad permit runs on a fixed calendar. A non-lucrative permit is first granted for ${es.nlv.initialYears} year, then renewed for ${es.nlv.renewYears} years at a time. A digital nomad permit asked for from Spain lasts up to ${es.dnv.permitMaxYears} years and is renewed for ${es.dnv.renewYears} years. You can file the renewal in the ${es.nlv.renewWindowMonths} months before the permit ends; filing up to ${es.nlv.graceMonths} months late is still accepted, though it can bring a fine. While a renewal is pending on time, your permit is treated as extended. To renew a non-lucrative permit you must show the same means as at the start and have lived in Spain more than ${es.nlv.minDaysPerYear} days in the year. After ${es.longTerm.years} years of continuous legal residence, you can ask for long-term residence, which no longer depends on your income. The calculator gives each of these dates from the month your first permit started.`;
    },
    faqs: (h) => {
      const { es } = K(h);
      return [
        { q: 'Can I renew my Spanish residence permit after it has expired?', a: `Yes, within ${es.nlv.graceMonths} months after it ends. The file is accepted, but a fine for late filing can be imposed. Past that, you are no longer covered and may have to start again from your home country. File on time if you can.` },
        { q: 'Does time on a Spanish visa count towards the five years?', a: 'Legal residence counts from the start of your residence in Spain on the visa or permit. Keep the decision on your first permit and every renewal: the immigration office counts the five years for long-term residence from those documents, and gaps between permits can break the count.' },
        { q: 'Do I need to show money again at renewal?', a: 'Yes for the non-lucrative permit: the means are checked again for the new period, which is twice as long. For the digital nomad permit, you show that the remote work and the income still meet the conditions. Plan the savings for the renewal before it opens.' },
      ];
    },
    body: (h) => {
      const { es, M } = K(h);
      const r = M.esRenewal('2026-01-01', 'nlv');
      return `<h2>Residency in Spain: example: a non-lucrative permit from January 2026</h2>
${h.table(['Step', 'Date'], [['Permit starts', h.date('2026-01-01')], ['Renewal window opens', h.date(r.openFrom)], ['Permit ends', h.date(r.end1)], ['Late filing accepted until', h.date(r.graceUntil)], ['Renewed permit ends', h.date(r.end2)], ['Five years reached', h.date(r.longTerm)]], 'Dates worked out from Royal Decree 1155/2024', ['l', 'r'])}
<h2>Non-lucrative and digital nomad, side by side</h2>
<p>The non-lucrative permit has a short first step of one year, so the first renewal comes quickly. The digital nomad permit asked for in Spain covers up to three years at once, set by ${h.src('esLey14', 'Law 14/2013')}, and renewals last two years. Both lead to long-term residence after five years.</p>
<h2>What you file</h2>
<p>A renewal is filed online or at the immigration office of your province, with your passport, proof that the conditions still hold and the fee. The office has three months to answer; if it does not, the renewal counts as granted. The regulation that sets the windows is the ${h.src('esRd1155', 'Royal Decree 1155/2024')}.</p>
<h2>The trap of long absences</h2>
<p>Each renewal of a non-lucrative permit asks whether you lived in Spain more than ${es.nlv.minDaysPerYear} days a year. Absences also count against long-term residence: ${h.a('spain-permanent-residence', 'check your absences')} before you plan a long trip.</p>`;
    },
  },
});
