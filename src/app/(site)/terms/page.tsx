import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "@/components/legal/LegalShell";
import { fullAddress, site } from "@/data/site";

const LAST_UPDATED = "28 December 2026";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms governing use of the JSD Paints website, online store information, enquiries, AI-assisted communications and JSD Paints products and services.",
  alternates: { canonical: "/terms" },
  robots: { index: true, follow: true },
};

export default function TermsOfServicePage() {
  return (
    <LegalShell
      eyebrow="Website terms"
      title="Terms of Service"
      description="The terms that apply when you use the JSD Paints website, submit an enquiry, interact with our assistant or buy JSD Paints products through our online store."
      updated={LAST_UPDATED}
      currentPath="/terms"
    >
      <div className="prose-editorial">
        <p>
          These Terms of Service (&ldquo;Terms&rdquo;) govern your use of{" "}
          <a href={site.url}>jsdpaints.com</a>, our online store at{" "}
          <a href="https://store.jsdpaints.com">store.jsdpaints.com</a>, our enquiry forms, our JSD Paints
          Assistant and our related customer communications. The website and store are operated by{" "}
          {site.legalName}, trading as JSD Paints (&ldquo;JSD Paints&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; or
          &ldquo;our&rdquo;).
        </p>
        <p>
          By using the website, submitting an enquiry or placing an order, you agree to these Terms together with
          our <Link href="/privacy">Privacy Policy</Link>, our{" "}
          <Link href="/data-deletion">User Data Deletion Instructions</Link> and any product, order, invoice or
          store policy provided to you. If you do not agree, please do not use the website or place an order.
        </p>

        <h2>1. About us</h2>
        <ul>
          <li>Legal entity: {site.legalName}</li>
          <li>Brand: JSD Paints</li>
          <li>Address: {fullAddress}</li>
          <li>GST: {site.gst}</li>
          <li>CIN: {site.cin}</li>
          <li>
            Contact: WhatsApp / phone {site.whatsapp.display}, other numbers listed on our{" "}
            <Link href="/contact">contact page</Link>
          </li>
        </ul>

        <h2>2. Use of this website and our services</h2>
        <p>
          This website provides information about JSD Paints products, product ranges, business plans and
          opportunities, and allows you to submit enquiries and contact us. You may use the website only for
          lawful personal or business purposes and in accordance with these Terms.
        </p>
        <ul>
          <li>
            Information on this website is provided for general guidance. Product descriptions, images, pack
            details and business plan summaries are not a substitute for the product label, technical data sheet,
            written quotation or order confirmation.
          </li>
          <li>
            No purchase is made directly through the main jsdpaints.com website. Orders may be placed through our
            online store at store.jsdpaints.com or confirmed with our team in writing.
          </li>
          <li>
            We may change, suspend or withdraw any part of the website, catalogue or service without notice,
            subject to rights that cannot be excluded by law.
          </li>
        </ul>

        <h2>3. Product information, pricing and availability</h2>
        <ul>
          <li>
            Product prices shown on this website or store are based on the JSD price list dated{" "}
            <strong>{site.priceListDate}</strong> and are indicative. GST, freight, minimum order conditions,
            stock status and current availability are confirmed before an order is confirmed or dispatched.
          </li>
          <li>
            Colour and finish shown on screen or in printed material are a guide only. Actual shade, finish and
            coverage depend on the product, base, surface, lighting, application method and batch. The product
            label and technical data sheet govern.
          </li>
          <li>
            Product images, pack photographs and illustrative photographs are used to identify or explain
            products and do not replace the product label.
          </li>
          <li>
            The current JSD price list states a 5-year company warranty. Product-wise coverage, conditions and
            exclusions are as stated on the current price list and the product pack label, and can be confirmed
            with our team before purchase.
          </li>
          <li>
            We make reasonable efforts to keep product and pricing information accurate, but errors, omissions or
            changes in stock, price or specification may occur. We will confirm the current details with you
            before fulfilling an order.
          </li>
        </ul>

        <h2>4. Orders, payments, delivery and cancellations</h2>
        <h3>Orders</h3>
        <p>
          An order placed through our online store or communicated to our team is an offer to buy. A contract is
          formed only when we confirm the order in writing (including by order confirmation, invoice or dispatch
          confirmation) or dispatch the products. We may contact you to confirm availability, quantity, delivery
          serviceability, charges, price or product details before confirming or dispatching an order. If an order
          cannot be fulfilled, we will discuss alternatives or cancellation with you.
        </p>
        <h3>Payments</h3>
        <p>
          Payments are processed through the payment methods shown at checkout or agreed in writing. Payment
          information is entered on the payment gateway&rsquo;s systems; JSD Paints does not store full card
          numbers or UPI credentials. An order may be held until payment is authorised or received. GST and other
          applicable charges are as shown on the invoice.
        </p>
        <h3>Delivery</h3>
        <p>
          We aim to deliver across India through courier or logistics partners, subject to serviceability of your
          PIN code and any restrictions on transporting paint and coating products. Shipping charges, delivery
          estimates and serviceability are confirmed before dispatch. Delivery timelines are estimates and depend
          on the courier, location, weather, regulatory restrictions and other factors outside our control.
          Please inspect packages on delivery and report visible damage or leakage promptly.
        </p>
        <h3>Cancellations</h3>
        <p>
          To request a cancellation, contact our team as soon as possible with your order number. If an order has
          already been packed, mixed, tinted or dispatched, cancellation may not be possible. Any cancellation is
          subject to our approved policies and applicable law.
        </p>

        <h2>5. Returns, refunds and warranty</h2>
        <p>
          Our returns, refunds and warranty approach is consistent with our current published policies and
          applicable Indian consumer law. Nothing in these Terms limits your statutory consumer rights.
        </p>
        <h3>Damaged, leaked or incorrect items</h3>
        <p>
          If a product arrives damaged, leaking or different from what you ordered, contact us as soon as possible
          after delivery with your order number, photographs of the package and product, and any courier remarks.
          Please do not return any product without contacting JSD Paints first.
        </p>
        <h3>Returns</h3>
        <p>
          Returns are reviewed case by case. Paint products that have been opened, mixed, tinted or used may not
          be eligible for return unless they are defective or incorrect. Eligibility, condition requirements and
          the return process are confirmed by our team.
        </p>
        <h3>Refunds</h3>
        <p>
          Approved refunds are processed through the original payment method where possible. The time taken by
          banks, UPI apps or payment gateways to credit a refund depends on the provider. We do not promise a fixed
          refund timeline unless it is confirmed in writing for your order.
        </p>
        <h3>Warranty</h3>
        <p>
          The current JSD price list states a 5-year company warranty. Warranty coverage is product-specific and
          is subject to the conditions, exclusions and claim process stated on the current price list, pack label,
          invoice or written warranty documentation. Warranty does not cover normal wear, incorrect surface
          preparation, incorrect application, unsuitable conditions, misuse or damage caused by third parties.
        </p>

        <h2>6. AI-assisted communications and automated replies</h2>
        <ul>
          <li>
            The JSD Paints Assistant and other automated or AI-assisted communications provide general
            information about JSD Paints products, business plans, the website and the online store. They may be
            rule-based or use a third-party AI model (Google Gemini) when enabled.
          </li>
          <li>
            Automated replies are for convenience only. They may be incomplete, inaccurate or out of date and do
            not create a binding quotation, order, warranty commitment or contract. Please confirm prices,
            availability, specifications, delivery and terms with our sales team in writing.
          </li>
          <li>
            Do not send passwords, one-time passcodes, full card numbers, bank credentials or other sensitive
            secrets through the assistant or messaging channels.
          </li>
          <li>
            We may send service, order or follow-up communications by phone, WhatsApp, SMS or email. Where you
            have opted in to promotional messages, you can ask us to stop at any time. Service and transactional
            messages relating to an order, warranty or legal obligation may still be sent.
          </li>
        </ul>

        <h2>7. Business opportunities and plans</h2>
        <p>
          JSD Paints business plan pages describe brochure-based product, branding and support opportunities.
          Headline investment figures are indicative brochure prices; final scope, inclusions, exclusions and cost
          are confirmed only in a written quotation. Brochure totals or descriptions may differ from itemised
          breakdowns, and final terms govern. JSD Paints does not guarantee profit, return on investment, payback
          period, sales volume or exclusivity unless specifically agreed in writing. Please conduct your own
          due diligence and take independent advice before committing.
        </p>

        <h2>8. Intellectual property</h2>
        <p>
          The JSD Paints name, logo, product names, photographs, illustrations, text, graphics, layout, website
          design, catalogue content and other material on this website are owned by or licensed to{" "}
          {site.legalName} and are protected by applicable intellectual property laws. You may view and use the
          website for personal or internal business enquiry purposes only. You must not copy, reproduce, modify,
          republish, sell, scrape, frame or commercially exploit any content without our prior written permission.
        </p>

        <h2>9. User responsibilities</h2>
        <p>When using this website, our forms, assistant or store, you agree to:</p>
        <ul>
          <li>Provide accurate, current and complete information, including your contact and delivery details.</li>
          <li>Use the website and services only for lawful purposes and in compliance with applicable law.</li>
          <li>Not misuse forms, submit false or spam enquiries, impersonate another person, or harvest contact details.</li>
          <li>Not attempt unauthorised access to the website, admin areas, servers, CRM or another user&rsquo;s account.</li>
          <li>Not introduce viruses, malicious code, automated scraping, bots or anything that interferes with the website or store.</li>
          <li>Not use the JSD Paints name, logo or content in a misleading way or in connection with unauthorised products or services.</li>
        </ul>

        <h2>10. Third-party services and links</h2>
        <p>
          The website and our communications may link to or use third-party services such as WhatsApp, Facebook,
          Instagram, Google Maps, our WooCommerce store, payment gateways and courier partners. Those services are
          governed by their own terms and privacy policies. We do not control and are not responsible for their
          content, availability or practices.
        </p>

        <h2>11. Disclaimers and limitation of liability</h2>
        <p>
          This website and its content are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis.
          To the extent permitted by law, we do not warrant that the website will be uninterrupted, error-free or
          free of viruses, or that all information is complete or current. Nothing on this website is professional,
          legal, tax or financial advice.
        </p>
        <p>
          To the extent permitted by applicable law, JSD Paints will not be liable for indirect, incidental or
          consequential loss arising from use of the website or reliance on its content. Nothing in these Terms
          excludes or limits liability that cannot be excluded or limited under applicable Indian law, including
          your statutory consumer rights or liability for fraud.
        </p>

        <h2>12. Governing law and jurisdiction</h2>
        <p>
          These Terms are governed by the laws of India. Subject to applicable statutory rights and to the
          jurisdiction of any competent consumer forum or authority, disputes arising out of or relating to these
          Terms or the website are subject to the jurisdiction of the courts at Chennai, Tamil Nadu.
        </p>

        <h2>13. Changes to these Terms</h2>
        <p>
          We may update these Terms from time to time to reflect changes in our services, policies or legal
          requirements. The revised version will be posted on this page with a new &ldquo;Last updated&rdquo;
          date. Continued use of the website after an update means you accept the revised Terms to the extent
          permitted by law.
        </p>

        <h2>14. Contact us</h2>
        <p>
          For questions about these Terms, an enquiry or an order, contact {site.legalName} at{" "}
          {site.whatsapp.display} (WhatsApp / phone), through our <Link href="/contact">contact page</Link>, or by
          post at {fullAddress}. For privacy and data requests, please use our{" "}
          <Link href="/data-deletion">User Data Deletion Instructions</Link> page.
        </p>
      </div>
    </LegalShell>
  );
}
