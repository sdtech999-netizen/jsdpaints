import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { Container } from "@/components/ui/Container";
import { ADMIN_COOKIE, verifySessionToken } from "@/lib/server/admin-auth";
import { listLeads, storageStatus } from "@/lib/server/store";
import { ENQUIRY_LABELS, ENQUIRY_TYPES, type EnquiryType } from "@/lib/leads/schema";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Enquiries",
  robots: { index: false, follow: false },
};

function formatTimestamp(iso: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  }).format(new Date(iso));
}

export default async function AdminLeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const jar = await cookies();
  if (!verifySessionToken(jar.get(ADMIN_COOKIE)?.value)) {
    redirect("/admin");
  }

  const { type } = await searchParams;
  const filter = ENQUIRY_TYPES.includes(type as EnquiryType) ? (type as EnquiryType) : "all";
  const storage = storageStatus();
  const allLeads = storage.file ? await listLeads(500) : [];
  const leads = filter === "all" ? allLeads : allLeads.filter((lead) => lead.type === filter);

  const counts = Object.fromEntries(
    ENQUIRY_TYPES.map((key) => [key, allLeads.filter((lead) => lead.type === key).length]),
  ) as Record<EnquiryType, number>;

  return (
    <section className="bg-cloud">
      <Container className="py-10 sm:py-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600">Staff only</p>
            <h1 className="mt-1.5 font-display text-3xl font-extrabold text-ink">Enquiries</h1>
            <p className="mt-1 text-sm text-ink-soft">
              {storage.file
                ? `${allLeads.length} stored in the file store (newest first, up to 500 shown).`
                : "File storage is off. Leads are forwarded to the configured webhook or CRM."}
              {storage.webhook ? " A webhook is also configured." : ""}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {storage.file ? (
              <a
                href="/api/admin/leads.csv"
                className="inline-flex h-10 items-center rounded-full border border-line bg-white px-4 text-sm font-semibold text-ink hover:bg-mist"
              >
                Export CSV
              </a>
            ) : null}
            <form method="post" action="/api/admin/logout">
              <button
                type="submit"
                className="inline-flex h-10 items-center rounded-full bg-ink px-4 text-sm font-semibold text-white hover:bg-ink-soft"
              >
                Sign out
              </button>
            </form>
          </div>
        </div>

        <nav aria-label="Filter enquiries by type" className="mt-6 flex flex-wrap gap-2">
          {[{ key: "all", label: "All", count: allLeads.length } as const, ...ENQUIRY_TYPES.map((key) => ({ key, label: ENQUIRY_LABELS[key], count: counts[key] }))].map(
            (item) => (
              <a
                key={item.key}
                href={item.key === "all" ? "/admin/leads" : `/admin/leads?type=${item.key}`}
                aria-current={filter === item.key ? "page" : undefined}
                className={
                  filter === item.key
                    ? "rounded-full bg-brand-600 px-3.5 py-2 text-xs font-semibold text-white"
                    : "rounded-full border border-line bg-white px-3.5 py-2 text-xs font-semibold text-ink-soft hover:bg-mist"
                }
              >
                {item.label} ({item.count})
              </a>
            ),
          )}
        </nav>

        <div className="mt-6 overflow-x-auto rounded-3xl border border-line bg-white shadow-sm">
          <table className="w-full min-w-[960px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-[#F9FBFD] text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                <th scope="col" className="px-4 py-3">Received</th>
                <th scope="col" className="px-4 py-3">Ref</th>
                <th scope="col" className="px-4 py-3">Type</th>
                <th scope="col" className="px-4 py-3">Contact</th>
                <th scope="col" className="px-4 py-3">Interest</th>
                <th scope="col" className="px-4 py-3">Source</th>
                <th scope="col" className="px-4 py-3">Message</th>
              </tr>
            </thead>
            <tbody>
              {leads.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-sm text-ink-soft">
                    No enquiries yet.
                  </td>
                </tr>
              ) : null}
              {leads.map((lead) => (
                <tr key={lead.id} className="border-b border-line/70 align-top last:border-0">
                  <td className="whitespace-nowrap px-4 py-3 text-xs text-ink-soft">
                    {formatTimestamp(lead.receivedAt)}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-ink">{lead.id.slice(0, 8).toUpperCase()}</td>
                  <td className="px-4 py-3 text-xs font-semibold text-ink">{ENQUIRY_LABELS[lead.type]}</td>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-ink">{lead.name}</p>
                    <a href={`tel:+91${lead.phone}`} className="text-xs text-brand-700 hover:underline">
                      +91 {lead.phone}
                    </a>
                    {lead.email ? <p className="text-xs text-ink-soft">{lead.email}</p> : null}
                    <p className="text-xs text-ink-muted">{lead.city}</p>
                  </td>
                  <td className="px-4 py-3 text-xs text-ink-soft">
                    {lead.productName ? <p>Product: {lead.productName}</p> : null}
                    {lead.planName ? <p>Plan: {lead.planName}</p> : null}
                    {lead.investmentRange ? <p>Investment: {lead.investmentRange}</p> : null}
                    {lead.businessType ? <p>Business: {lead.businessType}{lead.businessName ? ` (${lead.businessName})` : ""}</p> : null}
                    {lead.volume ? <p>Volume: {lead.volume}</p> : null}
                    {lead.subject ? <p>Subject: {lead.subject}</p> : null}
                  </td>
                  <td className="px-4 py-3 text-xs text-ink-soft">
                    <p>{lead.attribution.utm_source || "direct"}</p>
                    {lead.attribution.utm_medium ? <p>{lead.attribution.utm_medium}</p> : null}
                    {lead.attribution.utm_campaign ? <p>{lead.attribution.utm_campaign}</p> : null}
                    {lead.attribution.landingPage ? (
                      <p className="max-w-[180px] truncate text-ink-muted" title={lead.attribution.landingPage}>
                        {lead.attribution.landingPage}
                      </p>
                    ) : null}
                  </td>
                  <td className="px-4 py-3 text-xs text-ink-soft">
                    {lead.message ? (
                      <details>
                        <summary className="cursor-pointer font-semibold text-brand-700">View</summary>
                        <p className="mt-2 max-w-sm whitespace-pre-wrap text-ink-soft">{lead.message}</p>
                      </details>
                    ) : (
                      <span className="text-ink-muted">None</span>
                    )}
                    <p className="mt-2 text-[10px] text-ink-muted">Consent recorded · {formatDate(lead.receivedAt)}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}
