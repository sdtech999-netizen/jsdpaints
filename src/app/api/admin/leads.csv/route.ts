import { ADMIN_COOKIE, verifySessionToken } from "@/lib/server/admin-auth";
import { listLeads } from "@/lib/server/store";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/**
 * Prevent spreadsheet formula injection: values starting with = + - @ or a tab
 * are prefixed with an apostrophe so Excel/Sheets treat them as text.
 */
function csvCell(value: unknown): string {
  let text = value === undefined || value === null ? "" : String(value);
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

export async function GET(request: Request) {
  const token = request.headers
    .get("cookie")
    ?.split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${ADMIN_COOKIE}=`))
    ?.slice(ADMIN_COOKIE.length + 1);

  if (!verifySessionToken(token)) {
    return new Response("Unauthorised", { status: 401, headers: { "Cache-Control": "no-store" } });
  }

  const leads = await listLeads(5000);
  const columns = [
    "reference",
    "received_at",
    "type",
    "status",
    "name",
    "phone",
    "email",
    "city",
    "product",
    "plan",
    "business_name",
    "business_type",
    "investment_range",
    "volume",
    "subject",
    "message",
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "landing_page",
    "referrer",
  ];

  const rows = leads.map((lead) =>
    [
      lead.id.slice(0, 8).toUpperCase(),
      lead.receivedAt,
      lead.type,
      lead.status,
      lead.name,
      lead.phone,
      lead.email,
      lead.city,
      lead.productName,
      lead.planName,
      lead.businessName,
      lead.businessType,
      lead.investmentRange,
      lead.volume,
      lead.subject,
      lead.message,
      lead.attribution.utm_source,
      lead.attribution.utm_medium,
      lead.attribution.utm_campaign,
      lead.attribution.utm_content,
      lead.attribution.utm_term,
      lead.attribution.landingPage,
      lead.attribution.referrer,
    ]
      .map(csvCell)
      .join(","),
  );

  const body = [columns.join(","), ...rows].join("\r\n");
  const stamp = new Date().toISOString().slice(0, 10);
  return new Response(`\uFEFF${body}`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="jsd-leads-${stamp}.csv"`,
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
