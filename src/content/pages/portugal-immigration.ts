import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'portugal-immigration', group: 'settle', order: 7, mini: 'pt_cal', miniHref: 'nhr-portugal',
  related: ['nhr-portugal', 'portugal-residency', 'portugal-d7-visa', 'portugal-digital-nomad-visa'],
  sources: ['ptEbf58a', 'ptMneResidency'],
  en: {
    slug: 'portugal-immigration', nav: 'Portugal immigration and tax years', card: 'Which of your ten IFICI years remain if you spend some years resident elsewhere.',
    title: 'Portugal Immigration 2026: Your IFICI Years If You Leave',
    description: 'Portugal immigration and tax: the ten IFICI years run back to back from your registration. See how many remain if you live elsewhere for a year or more.',
    h1: 'Portugal immigration: your ten tax years and time away',
    intro: 'Many people who move to Portugal leave again for a while. The special tax period does not wait for them.',
    resume: (h) => {
      const { pt } = K(h);
      return `If you immigrate to Portugal and qualify for IFICI, the regime that replaced the non-habitual resident status, your special ${Math.round(pt.ifici.rate * 100)}% rate runs for ${pt.ifici.years} consecutive years from the year you register as a resident. Consecutive means that the clock does not stop: a year in which you are not tax resident in Portugal is simply lost. The law lets you pick the regime up again for the remaining years when you become resident again and return to an eligible activity, but it does not add the lost years at the end. Someone who becomes resident in 2026 therefore has until 2035, whatever happens in between. The same logic applies if you register late: the rate starts with the year of registration and still ends ${pt.ifici.years} years after the start of the legal period. The calculator shows how many years at the special rate remain after time spent abroad, from the year you became resident.`;
    },
    faqs: (h) => {
      const { pt } = K(h);
      return [
        { q: 'If I leave Portugal for two years, do I get them back later?', a: `No. The ${pt.ifici.years} years are consecutive. You can use the years that remain when you return, but the period still ends on the same date. Two years away out of ten leave eight years at the special rate, ending in the same year as before.` },
        { q: 'Do I keep my residence visa while I am away?', a: 'Residence permits have their own rules on absences, set by the immigration agency, AIMA. We could not read them on 26 November 2026, so they are not covered here. Check them with AIMA before a long absence, because losing the permit and losing the tax years are separate risks.' },
        { q: 'Does the IFICI calendar start with the visa?', a: 'No, with the year you register as a tax resident. The visa is an immigration document; the tax period follows your tax residence. Tax residence follows article 16 of the Portuguese income tax code, to which the IFICI article refers, so the date you arrive and the date you register can fall in different years.' },
      ];
    },
    body: (h) => {
      const { pt } = K(h);
      const rows = [[2026, 0], [2026, 2], [2027, 3]].map(([y, a]) => [String(y), String(a), `${y} to ${y + pt.ifici.years - 1}`, String(pt.ifici.years - a)]);
      return `<h2>Portugal Immigration: examples</h2>
${h.table(['Resident from', 'Years away', 'Period', 'Years at 20%'], rows, 'Article 58-A of the Tax Benefits Statute', ['r', 'r', 'r', 'r'])}
<p>The rule is in ${h.src('ptEbf58a', 'article 58-A, paragraphs 2 to 5')}.</p>
<h2>Visa first, tax second</h2>
<p>The visa you come on, ${h.a('portugal-d7-visa', 'D7')} or ${h.a('portugal-digital-nomad-visa', 'digital nomad')}, does not decide your tax. IFICI depends on the activity you carry out, not on the visa. The ${h.src('ptMneResidency', 'visa portal')} lists the visas.</p>
<h2>What we do not cover</h2>
<p>Renewals of the Portuguese residence permit and permanent residence are handled by AIMA. Its website could not be read on ${h.date(h.P.retrieved_at)}; until it is, we give no dates for them rather than second-hand ones.</p>`;
    },
  },
});
