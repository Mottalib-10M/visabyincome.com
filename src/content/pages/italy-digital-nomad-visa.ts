import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'italy-digital-nomad-visa', group: 'remote', order: 3, mini: 'it_dnv', miniHref: 'italy-elective-residence-visa',
  related: ['italy-elective-residence-visa', 'remote-work-visa', 'spain-digital-nomad-visa', 'croatia-digital-nomad-visa'],
  sources: ['itLondon'],
  en: {
    slug: 'italy-digital-nomad-visa', nav: 'Italy digital nomad visa', card: 'Whether your yearly income reaches three times the health-cost exemption level.',
    title: 'Italy Digital Nomad Visa 2026: €25,500 Yearly Income Test',
    description: 'Italy digital nomad visa in 2026: a yearly income of at least three times €8,500, so €25,500, plus six months of experience and a highly qualified profile.',
    h1: 'Italy digital nomad visa: the yearly income you need',
    intro: 'The Italy digital nomad visa sets its threshold as a multiple of the income level that exempts people from health-care charges.',
    resume: (h) => {
      const { it, M } = K(h);
      return `Italy's digital nomad visa is for highly qualified workers who work remotely, as employees or freelancers, using technology. The Consulate General of Italy in London states that the yearly income must be at least three times the minimum level for exemption from health-care cost sharing, which it gives as ${h.m(it.dnv.base)}: so ${h.m(M.itDnvNeed())} a year, about ${h.m(M.itDnvNeed() / 12)} a month. You need at least ${it.dnv.minExperienceMonths} months of experience in remote work and a profile that counts as highly qualified under the consulate's criteria. Health insurance covering all medical costs and proof of accommodation in Italy are required. The consulate says the procedure can take up to ${it.dnv.maxProcessingDays} days. The visa fee and the length of the permit are not stated on the page we read, so they are not shown here. Other Italian consulates publish their own lists, and amounts may be presented differently: check the page of the consulate for where you live.`;
    },
    faqs: (h) => {
      const { it, M } = K(h);
      return [
        { q: 'Is the Italian digital nomad income gross or net?', a: `The consulate page speaks of yearly income at least three times ${h.m(it.dnv.base)} without saying gross or net. Bring tax returns that show the amount clearly above ${h.m(M.itDnvNeed())}. A margin above the figure protects you if the consulate reads your documents strictly.` },
        { q: 'Can a freelancer get the Italy digital nomad visa?', a: 'Yes. The London consulate page is written for self-employed applicants; employees should read the page of their own consulate, which may set different documents. It asks for proof of the self-employed activity, six months of experience in remote work and a highly qualified profile, as well as health insurance and accommodation in Italy.' },
        { q: 'How long does Italy take to issue the nomad visa?', a: `The London consulate gives up to ${it.dnv.maxProcessingDays} days. Apply well ahead of your planned move. The visa fee and the length of the permit are not given on the London page we read, so check them with your own consulate.` },
      ];
    },
    body: (h) => {
      const { it, M } = K(h);
      return `<h2>Italy Digital Nomad Visa: the figure</h2>
${h.table(['Item', 'Amount'], [['Health-cost exemption level', h.m(it.dnv.base)], ['Multiple', '3'], ['Yearly income needed', h.m(M.itDnvNeed())], ['Per month', h.m(M.itDnvNeed() / 12)]], 'Consulate General of Italy in London', ['l', 'r'])}
<p>Source: the ${h.src('itLondon', 'digital nomad visa page of the London consulate')}.</p>
<h2>The other conditions</h2>
<ul><li>At least ${it.dnv.minExperienceMonths} months of experience in the remote work.</li><li>A highly qualified profile.</li><li>Health insurance covering all medical costs in Italy.</li><li>Proof of accommodation.</li></ul>
<h2>Not working? Elective residence</h2>
<p>If you live on a pension or investments and will not work, Italy's ${h.a('italy-elective-residence-visa', 'elective residence visa')} is the one, with a different threshold. To compare the nomad visas of several countries, use the ${h.a('remote-work-visa', 'remote-work visa checker')}.</p>`;
    },
  },
});
