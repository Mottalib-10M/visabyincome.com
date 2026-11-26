import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'thailand-dtv-visa', group: 'remote', order: 6, mini: 'th_dtv', miniHref: 'thailand-retirement-visa',
  related: ['thailand-retirement-visa', 'thailand-elite-visa', 'malaysia-digital-nomad-visa', 'remote-work-visa'],
  sources: ['thDtv', 'ecb'],
  en: {
    slug: 'thailand-dtv-visa', nav: 'Thailand DTV visa', card: 'Whether your bank balance reaches 500,000 baht, the figure every DTV applicant shows.',
    title: 'Thailand DTV Visa 2026: The 500,000 Baht Bank Balance Test',
    description: 'Thailand DTV visa: a bank balance of at least 500,000 baht over three months, income proof, and the same balance for a spouse or child. Check your balance.',
    h1: 'Thailand DTV visa: your bank balance',
    intro: 'The Destination Thailand Visa looks at savings first: one balance, the same for every applicant in the family.',
    resume: (h) => {
      const { th, M } = K(h);
      return `Thailand's Destination Thailand Visa, the DTV, covers remote workers, digital nomads, freelancers and foreign talent, as well as people coming for Thai "soft power" activities such as Muay Thai, cooking courses or medical treatment. The checklist of the Royal Thai Embassy in Kuala Lumpur asks every applicant for a bank statement over the last ${th.dtv.proofMonths} months with an ending balance of at least ${h.m(th.dtv.minBalance, 'THB')}, about ${h.m(M.toEur(th.dtv.minBalance, 'THB'))} at the European Central Bank rate of ${h.date(h.P.fx.date)}. Remote workers also show salary slips or income for the last six months, a foreign employment contract and the employer's registration, both authenticated, and a portfolio. Proof of a stay of at least six months in Thailand, such as a lease, is required. A spouse and children under ${th.dtv.childMaxAge} can apply as dependants, and each of them shows the same ${h.m(th.dtv.minBalance, 'THB')} balance. The calculator checks your balance against that figure. The length of stay and the fee vary by embassy and are not shown here.`;
    },
    faqs: (h) => {
      const { th } = K(h);
      return [
        { q: 'Does my spouse need their own 500,000 baht for the DTV?', a: `The Kuala Lumpur checklist asks a spouse or child applying as a dependant for a bank statement with the same ending balance of ${h.m(th.dtv.minBalance, 'THB')}, together with the main holder's income proof. For a couple, plan on two balances in two accounts.` },
        { q: 'Can I show the DTV balance in another currency?', a: `The Kuala Lumpur checklist accepts the equivalent in ringgit (${h.num(th.dtv.myrEquivalent)} MYR). Other embassies state their own equivalents; the balance in baht is the reference. If your savings are in euros or dollars, check how your embassy converts them and keep a margin for exchange-rate moves between your statement and your appointment.` },
        { q: 'Is the DTV a digital nomad visa?', a: 'Partly. Its "workcation" category covers digital nomads, remote workers, foreign talent and freelancers; another category covers soft-power activities and medical treatment. A remote worker applies under the workcation category, with the employment contract and the employer\'s registration, both authenticated, and proof of income over the last six months.' },
      ];
    },
    body: (h) => {
      const { th } = K(h);
      return `<h2>Thailand DTV Visa: what each applicant shows</h2>
${h.table(['Document', 'Workcation', 'Dependant'], [['Bank balance, last 3 months', h.m(th.dtv.minBalance, 'THB'), h.m(th.dtv.minBalance, 'THB')], ['Income, last 6 months', 'Own salary slips', 'Main holder\'s'], ['Employment contract, authenticated', 'Yes', 'No'], ['Proof of a 6-month stay', 'Yes', 'Yes']], 'Royal Thai Embassy in Kuala Lumpur, DTV checklist', ['l', 'l', 'l'])}
<p>Source: the ${h.src('thDtv', 'DTV checklist of the Royal Thai Embassy in Kuala Lumpur')}, published in ${h.date(h.P.sources.thDtv.published).split(' ').slice(1).join(' ')} and still online on ${h.date(h.P.retrieved_at)}. We found no later official text: check with your embassy that nothing has changed. Euro amounts use the ${h.src('ecb', 'European Central Bank reference rate')}.</p>
<h2>Documents in English or Thai</h2>
<p>Every document must be in English or Thai. The passport must be valid at least six months from the date of travel.</p>
<h2>Over 50?</h2>
<p>The ${h.a('thailand-retirement-visa', 'O-A retirement visa')} is built for retirees, with an income or deposit test and compulsory health insurance.</p>`;
    },
  },
});
