import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "@/components/legal/LegalShell";
import { DataDeletionForm } from "@/components/forms/DataDeletionForm";
import { fullAddress, site } from "@/data/site";

const LAST_UPDATED = "28 December 2026";

export const metadata: Metadata = {
  title: "User Data Deletion Instructions",
  description:
    "How Facebook, Instagram, WhatsApp, website and online store users can request deletion of personal information held by JSD Paints, including the request form, identity verification and processing process.",
  alternates: { canonical: "/data-deletion" },
  robots: { index: true, follow: true },
};

export default function DataDeletionPage() {
  return (
    <LegalShell
      eyebrow="Privacy requests"
      title="User Data Deletion Instructions"
      description="How Facebook, Instagram, WhatsApp, website and online store users can ask JSD Paints to delete personal information, withdraw consent or disconnect an integration."
      updated={LAST_UPDATED}
      currentPath="/data-deletion"
    >
      <div className="prose-editorial">
        <div className="rounded-2xl border border-cobalt/15 bg-cloud/70 p-4 text-sm leading-relaxed text-ink-soft">
          <strong className="font-bold text-ink">For Meta platform users:</strong> This page explains how users of
          Facebook, Instagram and WhatsApp can request deletion of personal information collected by{" "}
          {site.legalName} (JSD Paints). It also covers requests from users of jsdpaints.com and our online store at
          store.jsdpaints.com.
        </div>

        <h2>1. Who this page applies to</h2>
        <p>
          These instructions apply to personal information held by {site.legalName} (&ldquo;JSD Paints&rdquo;,
          &ldquo;we&rdquo;, &ldquo;us&rdquo;) in connection with:
        </p>
        <ul>
          <li>Our website at <a href={site.url}>jsdpaints.com</a> and its enquiry forms.</li>
          <li>Our online store at <a href="https://store.jsdpaints.com">store.jsdpaints.com</a>.</li>
          <li>Our Facebook and Instagram pages, Meta advertising and Meta Lead Ads forms.</li>
          <li>WhatsApp click-to-chat links and messages you send to us on WhatsApp.</li>
          <li>Our customer relationship management (CRM), support and sales follow-up records.</li>
        </ul>
        <p>
          We do not currently offer a standalone JSD Paints mobile application. If we launch one, this page and our{" "}
          <Link href="/privacy">Privacy Policy</Link> will be updated before the app collects personal information.
        </p>

        <h2>2. How to submit a deletion request</h2>
        <h3>Option A: Use the secure request form on this page</h3>
        <p>
          Complete the <a href="#request-form">deletion request form</a> below. When you submit the form, it is
          recorded for review by an authorised JSD Paints administrator and you will receive a reference number.
          The form is a request-recording tool, not an automatic deletion tool; an administrator will review and
          may contact you to verify your identity before processing the request.
        </p>
        <h3>Option B: Contact us by WhatsApp, phone or post</h3>
        <ul>
          <li>WhatsApp / phone: {site.whatsapp.display}</li>
          <li>
            Other phone numbers: {site.phones.slice(1).map((phone) => phone.display).join(", ")}
          </li>
          <li>
            Contact form: <Link href="/contact">jsdpaints.com/contact</Link>
          </li>
          <li>
            Postal address: {site.legalName}, {fullAddress}
          </li>
        </ul>
        <p>
          If you submit through one of these channels, tell us clearly that you are requesting deletion of personal
          information and include the details listed in section 3 so we can identify the right records.
        </p>

        <h3>Disconnecting Facebook, Instagram or WhatsApp</h3>
        <p>
          You can also disconnect our app or integration from your Meta account settings:
        </p>
        <ul>
          <li>
            <strong>Facebook:</strong> go to Settings &amp; privacy &rarr; Settings &rarr; Apps and Websites, select
            any JSD Paints app or integration and remove it.
          </li>
          <li>
            <strong>Instagram:</strong> go to Settings &rarr; Website permissions &rarr; Apps and websites, and
            remove any JSD Paints connection.
          </li>
          <li>
            <strong>WhatsApp:</strong> you can delete the chat or block the number in WhatsApp. Deleting or
            blocking on WhatsApp does not automatically delete the copy of messages or lead details held in our
            CRM, so please also submit a request through this page.
          </li>
        </ul>

        <h2>3. Information to include</h2>
        <p>To help us locate your records, please provide:</p>
        <ul>
          <li>Your full name.</li>
          <li>A mobile / WhatsApp number or email address that you used when contacting us or ordering.</li>
          <li>The platform or service concerned (Facebook, Instagram, WhatsApp, website, online store or other).</li>
          <li>Where available, your Facebook or Instagram profile name / user ID, lead form reference, enquiry reference or order number.</li>
          <li>Whether you want all personal data deleted, only specific data deleted, consent withdrawn or an integration disconnected, and any relevant details.</li>
        </ul>

        <h2>4. Identity verification</h2>
        <p>
          We take your privacy seriously and do not want to delete or disclose the wrong person&rsquo;s data.
          Before acting on a request, we may ask you to verify your identity using information already associated
          with your records, such as confirming a phone number, email address, order reference, lead reference or
          message thread. We will not ask you to send passwords, one-time passcodes, full card numbers or bank
          credentials. If we cannot verify your identity after reasonable steps, we will explain why and what
          alternative information may help.
        </p>

        <h2>5. Acknowledgment and processing</h2>
        <p>
          When you use the form on this page, you receive a reference number immediately and the request is added
          to the queue reviewed by an authorised JSD Paints administrator. Requests sent by WhatsApp, phone,
          contact form or post are recorded by our team.
        </p>
        <p>
          We will review your request, carry out reasonable verification, acknowledge it and explain any further
          information we need. We process verified requests within a reasonable time and within any timelines
          required by applicable law. If we cannot fully comply with a request because of a legal retention
          requirement or another exception, we will tell you the reason and what action we have taken.
        </p>

        <h2>6. What we delete and what we may need to retain</h2>
        <p>Subject to verification and applicable law, we will take steps to delete or anonymise:</p>
        <ul>
          <li>CRM lead and customer records, including contact details, follow-up notes, status and campaign source.</li>
          <li>Website enquiry records held in our website lead storage.</li>
          <li>Message content, notes and communications stored with your record.</li>
          <li>Marketing consent and preferences, and connected integration data or tokens where applicable.</li>
        </ul>
        <p>We may need to retain limited information where required or permitted by law, including for:</p>
        <ul>
          <li>Tax, accounting, GST, invoicing and financial record-keeping obligations.</li>
          <li>Order, delivery, warranty, return, refund or consumer-protection obligations and claims.</li>
          <li>Legal, regulatory, fraud-prevention, security or dispute-resolution requirements.</li>
          <li>Establishing, exercising or defending legal claims.</li>
        </ul>
        <p>
          Where retention is required, we will restrict access to the retained information and keep it only for
          the required purpose and period. Backup copies may continue to exist for a limited period until they are
          overwritten in the ordinary course of backup operations.
        </p>

        <h2>7. Withdrawing consent and opting out</h2>
        <p>
          You can withdraw consent for future processing, stop marketing communications or ask us to disconnect an
          integration at any time using the form below or the contact channels in section 2. Withdrawing consent
          does not affect processing carried out before withdrawal or processing that is required for an order,
          warranty, legal obligation or other lawful purpose. After withdrawal, we may still send service or
          transactional messages directly related to an existing order, warranty claim or legal obligation.
        </p>

        <h2>8. Contact</h2>
        <p>
          For questions about this page or your request, contact {site.legalName} by WhatsApp or phone at{" "}
          {site.whatsapp.display}, through our <Link href="/contact">contact page</Link>, or by post at{" "}
          {fullAddress}. Please also read our <Link href="/privacy">Privacy Policy</Link> and{" "}
          <Link href="/terms">Terms of Service</Link>.
        </p>
      </div>

      <div id="request-form" className="scroll-mt-28">
        <DataDeletionForm />
      </div>
    </LegalShell>
  );
}
