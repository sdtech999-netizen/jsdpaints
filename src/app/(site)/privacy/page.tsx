import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "@/components/legal/LegalShell";
import { fullAddress, site } from "@/data/site";

const LAST_UPDATED = "28 December 2026";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How JSD Paints (Jaskan SD Technologies India Pvt Ltd) collects, uses, shares, stores and protects personal information across its website, store, Meta and WhatsApp channels, AI assistant and CRM.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalShell
      eyebrow="Privacy & trust"
      title="Privacy Policy"
      description="How JSD Paints collects, uses, shares and protects personal information across our website, online store, messaging channels, Meta Lead Ads, AI assistant and CRM."
      updated={LAST_UPDATED}
      currentPath="/privacy"
    >
      <div className="prose-editorial">
        <p>
          This Privacy Policy explains how <strong>{site.legalName}</strong> (&ldquo;JSD Paints&rdquo;,
          &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;) handles personal information when you use{" "}
          <a href={site.url}>jsdpaints.com</a>, our online store at{" "}
          <a href="https://store.jsdpaints.com">store.jsdpaints.com</a>, our Facebook, Instagram and WhatsApp
          channels, our Meta Lead Ads, our customer support and CRM systems, and any other service that links to
          this policy.
        </p>
        <p>
          By using our website or contacting us through these channels, you acknowledge this policy. If you do not
          agree with it, please do not submit personal information through our forms or messaging channels.
        </p>

        <h2>1. Who we are and how to contact us</h2>
        <p>
          This website and the related business activities are operated by {site.legalName}, trading as JSD Paints.
        </p>
        <ul>
          <li>Registered / office address: {fullAddress}</li>
          <li>GST: {site.gst}</li>
          <li>CIN: {site.cin}</li>
          <li>Sales &amp; WhatsApp: {site.whatsapp.display}</li>
          <li>
            Other contact numbers: {site.phones.slice(1).map((phone) => phone.display).join(", ")}
          </li>
          <li>
            Contact page: <Link href="/contact">jsdpaints.com/contact</Link>
          </li>
          <li>
            Data deletion requests: <Link href="/data-deletion">jsdpaints.com/data-deletion</Link>
          </li>
        </ul>

        <h2>2. Personal information we collect</h2>
        <h3>Website enquiries and lead forms</h3>
        <p>When you submit an enquiry, callback request, dealer enquiry or business plan enquiry, we collect:</p>
        <ul>
          <li>
            Your name, mobile / WhatsApp number and city, plus an email address if you choose to provide one.
          </li>
          <li>
            The product, business plan, dealer details or subject you select, and any message or requirement you
            write.
          </li>
          <li>Your consent choice and the time it was recorded.</li>
          <li>
            Campaign information from the link you used to reach us (such as UTM source, medium and campaign),
            the first page you landed on, the referring website, page path, and click identifiers such as gclid or
            fbclid where present.
          </li>
          <li>
            A salted, shortened fingerprint of your network address (not the raw IP address), a truncated browser
            user-agent string, a submission identifier and timestamps used for security, spam prevention and
            duplicate detection.
          </li>
        </ul>

        <h3>Online store and e-commerce</h3>
        <p>
          Our online store at <a href="https://store.jsdpaints.com">store.jsdpaints.com</a> is operated for JSD
          Paints using WooCommerce. When you create an account, place an order, track an order or contact us about
          a purchase, we collect your name, phone number, email address, billing and shipping address, PIN code,
          order details, delivery information and communications with us.
        </p>
        <p>
          Payment information is entered on the payment gateway&rsquo;s systems where online payment is offered. We
          do not store full card numbers or UPI credentials; we may receive payment status, transaction references
          and limited payment details needed to confirm, refund or reconcile an order.
        </p>

        <h3>Facebook, Instagram and WhatsApp</h3>
        <p>
          If you interact with our Facebook or Instagram pages, submit a Meta Lead Ads form, click a WhatsApp link,
          message us on WhatsApp, or connect with us through a Meta platform, we may receive:
        </p>
        <ul>
          <li>Your profile name, contact details and any information you choose to share.</li>
          <li>The answers you provide in a lead form or message.</li>
          <li>Campaign, ad, form or page identifiers and related lead metadata provided by Meta.</li>
          <li>The content of your messages and our replies, including attachments you send.</li>
        </ul>
        <p>
          WhatsApp click-to-chat links open WhatsApp and send a pre-filled message from your own account. Messages
          you send through WhatsApp are also processed by WhatsApp / Meta under their own terms and privacy
          policies.
        </p>

        <h3>Customer relationship management (CRM)</h3>
        <p>
          We maintain a Frappe CRM system on infrastructure controlled by us for sales and customer follow-up. CRM
          records may include your name, contact details, enquiry details, product or plan interest, campaign
          source, assigned salesperson, follow-up notes, status and communications. We may also hold business
          contact information collected from public business listings, business directories or business
          interactions for B2B outreach.
        </p>

        <h3>JSD Paints Assistant and AI-assisted support</h3>
        <p>
          When you use the website chat assistant, we process the messages you type, your selected language and the
          conversation history needed to answer your query. The assistant may operate in a rule-based mode or, when
          enabled, use a third-party AI model (Google Gemini) to generate a response. Before text is sent to the AI
          model, we apply automated checks and redact certain personal identifiers where possible. Chat responses
          are for information only and do not create a quotation, order or contract.
        </p>
        <p>
          We keep basic usage counters (such as rate-limit windows and daily AI budget counts) keyed by a salted
          hash of your network address or a random visitor identifier. Non-personal frequently asked questions may
          be cached in memory to improve response times. We do not use chat messages to build advertising profiles.
        </p>

        <h3>Cookies, analytics and similar technologies</h3>
        <p>
          Please see section 6 below. In short, essential storage is used to remember your consent choice and
          campaign attribution. Analytics and advertising tools load only where configured and only if you choose
          &ldquo;Accept all&rdquo;.
        </p>

        <h2>3. How we use personal information</h2>
        <p>We use personal information for the following purposes:</p>
        <ul>
          <li>To respond to your enquiry, provide product or business plan information and prepare quotations.</li>
          <li>To confirm, process, pack, deliver, track and support orders placed through our online store.</li>
          <li>To manage customer relationships, sales follow-up, service requests, warranty claims, returns and refunds.</li>
          <li>To communicate with you by phone, WhatsApp, SMS, email or other messaging channels about your enquiry or order.</li>
          <li>To send marketing or promotional communications where you have consented or where permitted by law, and to honour opt-out requests.</li>
          <li>To measure advertising and campaign performance and improve our website, products, store and assistant, using aggregated or consent-based data where required.</li>
          <li>To verify identity and process data access, correction, deletion or consent-withdrawal requests.</li>
          <li>To protect our website, store, CRM and customers against fraud, spam, abuse, unauthorised access and security incidents.</li>
          <li>To comply with legal, tax, accounting, consumer protection and regulatory obligations and to establish or defend legal claims.</li>
        </ul>
        <p>
          We do not sell personal information. We do not use enquiry details for unrelated marketing without an
          appropriate basis, and you can ask us to stop marketing messages at any time.
        </p>

        <h2>4. Legal bases under Indian law</h2>
        <p>
          We handle personal data in accordance with applicable Indian law, including the Information Technology
          Act, 2000, the Information Technology (Reasonable Security Practices and Procedures and Sensitive
          Personal Data or Information) Rules, 2011, and the Digital Personal Data Protection Act, 2023, to the
          extent applicable, together with applicable consumer protection law.
        </p>
        <p>
          Depending on the context, we rely on your consent, the need to take steps at your request before
          entering into a contract, performance of a contract, compliance with a legal obligation, and legitimate
          uses permitted under applicable law. Where we rely on consent, you may withdraw it at any time as
          described in section 9.
        </p>

        <h2>5. How we share personal information</h2>
        <p>We share personal information only as needed for the purposes described in this policy:</p>
        <ul>
          <li>
            <strong>Hosting and infrastructure providers:</strong> Hostinger hosts this website and provides CDN
            and server infrastructure. Our CRM is hosted on infrastructure controlled by us.
          </li>
          <li>
            <strong>Meta platforms:</strong> Facebook, Instagram and WhatsApp process interactions, lead forms and
            messages you send through their services, and provide advertising and lead-management tools to us.
          </li>
          <li>
            <strong>Google:</strong> Google Gemini may process message text to generate AI assistant replies when
            AI mode is enabled. Google Maps is embedded on our contact page. Google analytics or advertising
            tools, if enabled, receive data only in accordance with your consent choices.
          </li>
          <li>
            <strong>Store service providers:</strong> Our payment gateway, courier / logistics partners, email
            and messaging providers process information needed to fulfil and support online store orders.
          </li>
          <li>
            <strong>Our team and authorised administrators:</strong> Authorised JSD staff, salespersons and
            administrators access CRM, order and enquiry records for their roles.
          </li>
          <li>
            <strong>Professional advisers and authorities:</strong> We may disclose information to professional
            advisers, auditors, or government / law-enforcement authorities where required by law or necessary to
            protect legal rights.
          </li>
        </ul>
        <p>
          Service providers are expected to process information only for the services they provide to us and to
          apply appropriate safeguards. We do not sell personal information.
        </p>

        <h2>6. Cookies, analytics and advertising tracking</h2>
        <p>
          When analytics or advertising tools are enabled on this website, we ask you to choose between
          &ldquo;Accept all&rdquo; and &ldquo;Essential only&rdquo;. Your choice is stored in your browser.
        </p>
        <ul>
          <li>
            <strong>Essential storage:</strong> your consent choice (stored in browser local storage) and
            session / visit data used to keep campaign attribution for your visit. This is needed for the website
            and forms to work and is not used for advertising.
          </li>
          <li>
            <strong>Analytics (only with consent):</strong> Google Tag Manager and Google Analytics 4, where
            configured, to understand which pages are visited.
          </li>
          <li>
            <strong>Advertising (only with consent):</strong> Meta Pixel and Google Ads conversion measurement,
            where configured, to measure campaign performance.
          </li>
        </ul>
        <p>
          If you choose &ldquo;Essential only&rdquo;, analytics and advertising scripts are not loaded. You can
          change your choice at any time by clearing this site&rsquo;s data or cookies in your browser; the
          consent banner will then appear again on your next visit. You can also use browser controls, and where
          available the opt-out controls provided by Google and Meta, to limit interest-based advertising.
        </p>

        <h2>7. Data security</h2>
        <p>
          We use reasonable technical and organisational safeguards to protect personal information. These include
          HTTPS with HSTS on this website, server-side validation of form submissions, rate limiting and duplicate
          / spam protection, password-protected staff areas that are excluded from search indexing, and
          role-based access to CRM and order records. No method of transmission or storage is completely secure,
          so please do not send passwords, one-time passcodes, full card numbers or other sensitive secrets
          through forms, chat or WhatsApp.
        </p>

        <h2>8. Data retention</h2>
        <p>
          We retain personal information only for as long as reasonably needed for the purposes described in
          this policy, including responding to your enquiry, managing the customer or business relationship,
          fulfilling orders and warranty or return obligations, resolving disputes, preventing fraud, and meeting
          legal, tax, accounting and regulatory requirements.
        </p>
        <p>
          Retention depends on the type of record and the applicable legal or contractual requirement; we do not
          apply a single blanket retention period to all data. When information is no longer needed, we delete or
          anonymise it, subject to any records we must retain by law. Backup copies may remain for a limited
          period until they are overwritten in the ordinary course of backup operations.
        </p>

        <h2>9. Your rights, consent withdrawal and choices</h2>
        <p>Subject to applicable law, you may ask us to:</p>
        <ul>
          <li>Confirm whether we hold personal information about you and provide access to it.</li>
          <li>Correct, update or complete inaccurate personal information.</li>
          <li>Delete or anonymise personal information that is no longer needed or was collected without a lawful basis, subject to legal retention exceptions.</li>
          <li>Withdraw consent for future processing, including marketing communications.</li>
          <li>Stop or restrict certain communications or disconnect a connected integration.</li>
          <li>Raise a grievance about how we handle your personal information.</li>
        </ul>
        <p>
          To make a request, use the request form on our{" "}
          <Link href="/data-deletion">User Data Deletion Instructions</Link> page, or contact us by WhatsApp,
          phone, contact form or post using the details in section 1. We may ask for reasonable information to
          verify your identity before acting on a request so that we do not disclose or delete the wrong
          person&rsquo;s data. We will acknowledge and process verified requests within a reasonable time and
          within any timelines required by applicable law.
        </p>
        <p>
          If you are not satisfied with our response, you may have the right to complain to the Data Protection
          Board of India or another competent authority under applicable law.
        </p>

        <h2>10. Current and planned integrations</h2>
        <p>
          To be transparent, the table below distinguishes integrations that are currently active from those that
          are planned or not currently active. We will update this policy if a planned integration goes live in a
          way that changes how personal information is handled.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
            <h3 className="!mt-0 text-base">Active now</h3>
            <ul className="mt-2">
              <li>jsdpaints.com website, product catalogue and enquiry forms, with lead records stored for protected admin review.</li>
              <li>Hosting and CDN by Hostinger; CRM hosted on infrastructure controlled by JSD Paints.</li>
              <li>Phone contact and WhatsApp click-to-chat for customer enquiries and support.</li>
              <li>Meta advertising and Meta Lead Ads forms for lead generation; lead details may be exported or imported into our CRM for follow-up.</li>
              <li>Frappe CRM for lead, sales follow-up and customer relationship records.</li>
              <li>JSD Paints Assistant on the website (rule-based, with Google Gemini used when AI mode is enabled).</li>
              <li>Our online store at store.jsdpaints.com (WooCommerce) for product browsing, accounts, orders, delivery and checkout payment options where enabled.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-ink/10 bg-cream p-4">
            <h3 className="!mt-0 text-base">Planned or not currently active</h3>
            <ul className="mt-2">
              <li>Real-time Meta Lead Ads webhook ingestion into our CRM and Meta Conversions API event sharing.</li>
              <li>WhatsApp Business API automated messaging from our CRM.</li>
              <li>Automated CRM email, SMS or telephony campaigns.</li>
              <li>Website analytics and advertising tags beyond those loaded through the consent-controlled setup (Google Analytics 4, Google Ads and Meta Pixel are loaded only if configured and after you accept).</li>
              <li>AI execution features within the CRM.</li>
              <li>A standalone JSD Paints mobile application. We do not currently offer one; if we launch a mobile app, we will update this policy before it collects personal information.</li>
            </ul>
          </div>
        </div>

        <h2>11. Children&rsquo;s privacy</h2>
        <p>
          Our website, store and business services are intended for adults and business users. We do not
          knowingly collect personal information from children under 18. If you believe a child has provided
          personal information to us, please contact us and we will take appropriate steps to delete it.
        </p>

        <h2>12. Third-party links and services</h2>
        <p>
          Our website and communications may link to third-party services such as WhatsApp, Facebook, Instagram,
          Google Maps, our WooCommerce store and payment or delivery providers. Those services are governed by
          their own terms and privacy policies. We are not responsible for their privacy practices.
        </p>

        <h2>13. Changes to this policy</h2>
        <p>
          We may update this Privacy Policy when our services, integrations, forms, tracking or legal
          requirements change. The updated version will be posted on this page with a revised &ldquo;Last
          updated&rdquo; date. Where required by law, we will provide additional notice or seek fresh consent.
        </p>

        <h2>14. Contact us</h2>
        <p>
          For privacy questions, data requests or grievances, use the{" "}
          <Link href="/data-deletion">data deletion request form</Link>, our{" "}
          <Link href="/contact">contact page</Link>, WhatsApp at {site.whatsapp.display}, phone at{" "}
          {site.phones[0].display}, or write to {site.legalName}, {fullAddress}.
        </p>
      </div>
    </LegalShell>
  );
}
