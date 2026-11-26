import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'spain-permanent-residence', group: 'settle', order: 2, mini: 'es_lt', miniHref: 'residency-in-spain',
  related: ['residency-in-spain', 'residence-card-in-spain', 'spain-non-lucrative-visa', 'how-to-move-to-spain'],
  sources: ['esRd1155'],
  en: {
    slug: 'spain-permanent-residence', nav: 'Spain permanent residence', card: 'The date your five years are reached and whether your absences break them.',
    title: 'Spain Permanent Residence 2026: Five Years and Absences',
    description: 'Spain permanent (long-term) residence: when your five years are reached, when to apply, and whether time abroad stays within the 6 and 10-month limits.',
    h1: 'Spain permanent residence: your date and your absences',
    intro: 'Spain permanent residence, called long-term residence, comes after five years of legal residence, if your trips abroad stay within two limits.',
    resume: (h) => {
      const { es } = K(h);
      const L = es.longTerm;
      return `Spain grants long-term residence, often called permanent residence, after ${L.years} years of continuous legal residence. Continuity survives absences, within two limits: no single absence longer than ${L.maxContinuousAbsenceMonths} months, and no more than ${L.maxTotalAbsenceMonths} months away in all over the five years. When the absences were for work, the total limit rises to ${L.maxTotalAbsenceWorkMonths} months. You apply in the ${L.applyWindowMonths} months before your current permit ends, or after, while it is still being renewed. Time spent in Spain as a student counts only for half towards the EU version of long-term residence. The calculator takes the month your first permit started and your absences, and gives the date you can apply and whether your time abroad keeps the five years intact.`;
    },
    faqs: (h) => {
      const { es } = K(h);
      return [
        { q: 'Do absences count if I left Spain without my papers in order?', a: 'No. The tolerance for absences applies only to lawful exits. A trip made while your permit had lapsed without a renewal on file is treated differently. Keep your permit in order before any trip, and file renewals on time, so that every exit counts as a lawful one.' },
        { q: 'What happens if one trip lasted seven months?', a: `A single absence over ${es.longTerm.maxContinuousAbsenceMonths} months breaks continuity of residence, so the five years are not met on the date the calculator would otherwise give. Absences for work have a longer total limit, ${es.longTerm.maxTotalAbsenceWorkMonths} months, but the same rule for a single trip.` },
        { q: 'Does a renewal still pending count as legal residence?', a: 'Yes, if you filed on time or within the three months of grace: the regulation extends your previous permit until the decision. Keep the filing receipt with your other proofs. The time it takes the office to decide does not count against you.' },
      ];
    },
    body: (h) => {
      const { es } = K(h);
      const L = es.longTerm;
      return `<h2>Spain Permanent Residence: the two limits on absences</h2>
${h.table(['Rule', 'Limit'], [['Longest single absence', `${L.maxContinuousAbsenceMonths} months`], ['Total absences over 5 years', `${L.maxTotalAbsenceMonths} months`], ['Total, when the absences were for work', `${L.maxTotalAbsenceWorkMonths} months`], ['When to apply', `${L.applyWindowMonths} months before the permit ends`]], 'Long-term residence, Royal Decree 1155/2024', ['l', 'r'])}
<p>The rules are in the ${h.src('esRd1155', 'Royal Decree 1155/2024')}, the regulation of the immigration law.</p>
<h2>Counting your absences</h2>
<p>Keep your boarding passes and passport stamps: the immigration office counts days out of Spain on the evidence you give. Count each trip from the day you left to the day you came back. Short holidays add up: ten trips of a month each over five years reach the ${L.maxTotalAbsenceMonths}-month limit.</p>
<h2>The EU version</h2>
<p>The same five years can lead to long-term residence with an EU mention. For that version, time spent in Spain as a student, on a mobility scheme or as a volunteer counts for half its length, provided you hold a residence permit when you apply.</p>`;
    },
  },
});
