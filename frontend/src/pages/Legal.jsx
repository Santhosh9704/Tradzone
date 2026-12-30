import PageHeader from '../components/PageHeader.jsx';
import Reveal from '../components/Reveal.jsx';
import useSEO from '../hooks/useSEO.js';
import { siteConfig } from '../config/site.js';

function Block({ title, children }) {
  return (
    <div>
      <h2 className="font-display text-xl font-bold text-teal-900">{title}</h2>
      <div className="mt-2.5 space-y-3 text-[15px] leading-relaxed text-ink-600">{children}</div>
    </div>
  );
}

export function PrivacyPolicy() {
  useSEO('Privacy Policy — TradZone', 'How TradZone collects, uses and protects personal information submitted through enquiry forms and this website.');
  return (
    <>
      <PageHeader title="Privacy" highlight="Policy" description="How we handle the personal information you share with TradZone." />
      <section className="container-x max-w-4xl py-16">
        <Reveal className="space-y-10">
          <p className="text-sm text-ink-500">Last updated: {new Date().getFullYear()} · This is a placeholder policy — have it reviewed by a legal professional before publication.</p>

          <Block title="1. Who we are">
            <p>TradZone (“TradZone”, “we”, “us”) is a stock market education institute. This policy explains what personal information we collect through this website and how we use it.</p>
          </Block>

          <Block title="2. Information we collect">
            <p>When you submit an enquiry, we collect your full name, phone number, email address, course of interest, preferred learning mode and any message you include. Basic technical data (such as pages visited) may be collected by analytics tools if enabled.</p>
          </Block>

          <Block title="3. How we use your information">
            <p>We use your details to respond to your enquiry, share course, fee and batch information, provide education services you enrol in, and send relevant updates you have requested. We do not sell your personal information.</p>
          </Block>

          <Block title="4. Sharing">
            <p>Enquiry forms are processed through our backend and email service provider so your enquiry can be delivered to TradZone&apos;s business inbox. After the email is sent, you can choose to open WhatsApp with your details pre-filled — the WhatsApp message is only sent when you press Send, and WhatsApp&apos;s own privacy policy applies. We share information only with service providers needed to operate this website and deliver courses, or where required by law.</p>
          </Block>

          <Block title="5. Your rights">
            <p>You may ask us to access, correct or delete your personal information, or to stop contacting you, by reaching out via the contact details on the Contact page{siteConfig.email ? <> or at <a className="text-orange-700 underline decoration-orange/40 transition hover:text-orange-600" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></> : ''}. We will respond within a reasonable time.</p>
          </Block>

          <Block title="6. Cookies">
            <p>This website may use essential cookies for functionality. If analytics or marketing cookies are added, this policy and cookie controls will be updated accordingly.</p>
          </Block>

          <Block title="7. Changes">
            <p>We may update this policy from time to time. Material changes will be posted on this page with a revised date.</p>
          </Block>
        </Reveal>
      </section>
    </>
  );
}

export function Terms() {
  useSEO('Terms & Conditions — TradZone', 'Terms governing use of the TradZone website and stock market education services, including educational and financial-risk disclaimers.');
  return (
    <>
      <PageHeader title="Terms &" highlight="Conditions" description="The terms that govern use of this website and TradZone education services." />
      <section className="container-x max-w-4xl py-16">
        <Reveal className="space-y-10">
          <p className="text-sm text-ink-500">Last updated: {new Date().getFullYear()} · This is a placeholder document — have it reviewed by a legal professional before publication.</p>

          <Block title="1. Educational purpose only">
            <p>TradZone provides stock market education. Nothing on this website or in our courses constitutes investment advice, research, a recommendation, or a solicitation to buy or sell any security or derivative. You remain solely responsible for your own decisions.</p>
          </Block>

          <Block title="2. No guaranteed outcomes">
            <p>We do not promise guaranteed profits, passive income, assured returns or any specific outcome from education or market participation. Past performance of any concept or strategy discussed is not indicative of future results.</p>
          </Block>

          <Block title="3. Financial risk disclaimer">
            <p>Trading and investing in financial markets involve substantial risk, including possible loss of principal. Derivatives such as futures and options carry additional risks. Please consider your financial situation carefully, seek independent professional advice where appropriate, and never participate with funds you cannot afford to lose. <strong className="text-orange-700">Regulatory review flag:</strong> ensure all marketing claims comply with applicable SEBI advertising/intermediary norms before publication.</p>
          </Block>

          <Block title="4. Course information">
            <p>Course topics, levels and modes are described on this website. Fees, batch schedules and formats are confirmed at the time of enquiry/enrolment and may change. Any certification, if offered for a specific course, is confirmed in writing at enquiry.</p>
          </Block>

          <Block title="5. Website use">
            <p>You agree to provide accurate information in enquiry forms and not to misuse this website, attempt to disrupt it, or submit false or spam enquiries.</p>
          </Block>

          <Block title="6. Intellectual property">
            <p>All content on this website — including text, logo and illustrations — belongs to TradZone unless stated otherwise. You may not copy or redistribute it for commercial purposes without permission.</p>
          </Block>

          <Block title="7. Limitation of liability">
            <p>To the extent permitted by law, TradZone is not liable for losses arising from decisions you take based on educational content, or for interruptions to this website.</p>
          </Block>

          <Block title="8. Changes & contact">
            <p>We may update these terms from time to time. Questions about these terms can be sent via the Contact page.</p>
          </Block>
        </Reveal>
      </section>
    </>
  );
}
