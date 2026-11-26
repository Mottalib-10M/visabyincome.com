import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'residence-card-in-spain', group: 'settle', order: 3, mini: 'es_tie', miniHref: 'residency-in-spain',
  related: ['residency-in-spain', 'spain-non-lucrative-visa', 'spain-digital-nomad-visa', 'spain-permanent-residence'],
  sources: ['esRd1155'],
  en: {
    slug: 'residence-card-in-spain', nav: 'Residence card in Spain (TIE)', card: 'The last day to ask for your foreigner identity card after you enter Spain.',
    title: 'Residence Card in Spain (TIE): Your Deadline After Entry',
    description: 'Residence card in Spain: the last day to ask the police for your TIE after entering on a residence visa, worked out from your entry date, and after renewal.',
    h1: 'Residence card in Spain: the last day to ask for your TIE',
    intro: 'Your visa lets you in. The card, called the TIE, is what proves your residence afterwards, and the clock starts at the border.',
    resume: (h) => {
      const { es } = K(h);
      return `Anyone who enters Spain on a residence visa, non-lucrative or other, must ask in person for the foreigner identity card, the TIE, within ${es.nlv.tieWithinMonths} month of entering. The request is made at the police station in charge of foreigners in the province where you live, usually after booking an appointment online. The month is counted from the day you crossed the border, so an entry on 15 January gives a deadline of 15 February, and an entry on 31 January ends on the last day of February. The same one-month rule applies again each time a permit is renewed, counted from the day you are notified of the renewal. The card is the document that shows your permit, its type and its end date. The calculator gives your last day from your entry date.`;
    },
    faqs: () => [
      { q: 'Is the month counted from the visa date or from entry?', a: 'From the day you enter Spain on the visa, not from the day the consulate issued it. Keep proof of your entry date, such as the stamp in your passport. Your passport stamp is the simplest proof; keep your boarding pass as well, in case the stamp is hard to read.' },
      { q: 'Do I need a new TIE when I renew my permit?', a: 'Yes. Within one month of being notified that the renewal was granted, you ask the police in person for the new card. The new card shows the new end date of your permit. The same rule, a personal request at the police within the month, applies after each renewal and when you move to long-term residence.' },
      { q: 'Where do I ask for the card?', a: 'In person, at the police station in charge of foreigners for the province where you live. The regulation asks for a personal appearance: nobody can file it for you. Book the appointment online as soon as you know your entry date.' },
    ],
    body: (h) => {
      const { M } = K(h);
      const rows = [['15 January 2026', '2026-01-15'], ['31 January 2026', '2026-01-31'], ['30 March 2026', '2026-03-30'], ['31 August 2026', '2026-08-31']].map(([l, d]) => [l, h.date(M.esTieDeadline(d))]);
      return `<h2>Residence Card in Spain: examples of deadlines</h2>
${h.table(['Entry into Spain', 'Ask for the TIE by'], rows, 'One calendar month from entry; a missing day becomes the last day of the month', ['l', 'r'])}
<p>The rule is in the ${h.src('esRd1155', 'Royal Decree 1155/2024')}, for the first card after entry and again after each renewal.</p>
<h2>The fee</h2>
<p>The card has a fee, paid with an official police form. We could not read its amount on the police website on ${h.date(h.P.retrieved_at)}, so it is not shown here rather than quoted second-hand.</p>
<h2>After the card</h2>
<p>The card shows the end date of your permit. ${h.a('residency-in-spain', 'Work out your renewal window')} from it.</p>`;
    },
  },
});
