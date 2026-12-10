import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { site, fullAddress } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy notice",
  description:
    "How JSD Paints (Jaskan SD Technologies India Pvt Ltd) collects, uses and protects enquiry details, and how cookies and tracking are controlled.",
  alternates: { canonical: "/privacy-policy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="border-b border-line bg-gradient-to-b from-cloud to-white">
        <Container className="py-10 sm:py-12">
          <Breadcrumbs items={[{ label: "Privacy notice" }]} />
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">Privacy notice</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">
            This notice explains what happens to the details you send us, and how cookies and tracking are handled
            on this website.
          </p>
        </Container>
      </section>

      <section className="section-tight bg-white">
        <Container>
          <div className="max-w-3xl">
            <div className="mb-8 flex items-start gap-3 rounded-2xl border border-sun-200 bg-sun-50 p-4 text-xs leading-relaxed text-amber-900">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <p>
                <strong className="font-semibold">Draft for review.</strong> Items in square brackets must be
                completed by the company, and this notice should be reviewed by its legal adviser before it is
                relied upon.
              </p>
            </div>

            <div className="prose-jsd">
              <h2>1. Who we are</h2>
              <p>
                This website is operated by {site.legalName}, which trades as JSD Paints. Registered address:{" "}
                {fullAddress}. GST: {site.gst}. CIN: {site.cin}.
              </p>

              <h2>2. Enquiry details we collect</h2>
              <p>When you send an enquiry through this website, we collect only what the form asks for:</p>
              <ul>
                <li>Name, mobile number and city (required), and email address (optional).</li>
                <li>The product, business plan, dealer details or subject you select, and any message you write.</li>
                <li>Your consent choice and the time it was given.</li>
                <li>
                  Campaign information from the link you used to reach us (such as UTM source, medium and campaign),
                  the first page you landed on and the referring website.
                </li>
              </ul>
              <p>
                For security we store a salted, shortened fingerprint of your network address instead of the address
                itself. It is used only to limit abuse.
              </p>

              <h2>3. How we use your details</h2>
              <p>
                We use your details to respond to the enquiry you sent, to prepare a quotation or product information you
                asked for, and to keep a record of the enquiry. We do not use enquiry details for unrelated marketing.
              </p>

              <h2>4. Cookies, analytics and advertising</h2>
              <p>
                When you first visit, we ask you to choose between &ldquo;Accept all&rdquo; and &ldquo;Essential
                only&rdquo;. Your choice is stored in your browser.
              </p>
              <ul>
                <li>
                  <strong>Essential:</strong> the choice itself, and session data that keeps campaign information for
                  your visit. These work without consent and are not used for advertising.
                </li>
                <li>
                  <strong>Analytics (only with consent):</strong> Google Tag Manager and Google Analytics 4, used to
                  understand which pages are visited.
                </li>
                <li>
                  <strong>Advertising (only with consent):</strong> Meta Pixel and Google Ads conversion measurement,
                  used to measure campaigns. [Company to confirm which tags are active.]
                </li>
              </ul>
              <p>
                You can change your choice at any time by clearing this site&rsquo;s data in your browser, after which
                the notice will appear again.
              </p>

              <h2>5. Who we share details with</h2>
              <p>
                Enquiry details are processed by the service providers that run this website and store enquiries
                [company to name hosting, CRM or webhook providers]. Analytics and advertising providers receive
                information only where you have accepted those categories. We do not sell personal information.
              </p>

              <h2>6. How long we keep enquiries</h2>
              <p>[Company to confirm the retention period, for example: enquiries are kept for [X] months after the last contact.]</p>

              <h2>7. Security</h2>
              <p>
                The website uses HTTPS. Enquiry submissions are checked on the server, limited in frequency, and protected
                against duplicates and automated spam. The staff area is password-protected and not indexed by search
                engines.
              </p>

              <h2>8. Your rights</h2>
              <p>
                You may ask us to show, correct or delete the enquiry details we hold about you, or to stop contacting
                you about an enquiry. Contact us by phone or WhatsApp at {site.whatsapp.display}
                {" "}or by email at [company email address to be added].
              </p>

              <h2>9. Changes to this notice</h2>
              <p>We will update this notice when our forms or tracking change. The date of the latest update is shown below.</p>
              <p className="text-xs text-ink-muted">Last updated: [date to be added on publication]</p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
