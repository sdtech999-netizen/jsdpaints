import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { Container } from "@/components/ui/Container";
import { ADMIN_COOKIE, verifySessionToken } from "@/lib/server/admin-auth";
import { deletionStorageStatus, listDeletionRequests } from "@/lib/server/deletion-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Data deletion requests",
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

export default async function AdminDataDeletionPage() {
  const jar = await cookies();
  if (!verifySessionToken(jar.get(ADMIN_COOKIE)?.value)) {
    redirect("/admin");
  }

  const storage = deletionStorageStatus();
  const requests = storage.file ? await listDeletionRequests(500) : [];

  return (
    <section className="bg-cloud">
      <Container className="py-10 sm:py-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600">Staff only</p>
            <h1 className="mt-1.5 font-display text-3xl font-extrabold text-ink">Data deletion requests</h1>
            <p className="mt-1 text-sm text-ink-soft">
              {storage.file
                ? `${requests.length} request${requests.length === 1 ? "" : "s"} recorded (newest first, up to 500 shown). Review, verify identity and process each request manually.`
                : "Deletion request storage is disabled. Check DELETION_STORAGE_DIR."}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href="/admin/leads"
              className="inline-flex h-10 items-center rounded-full border border-line bg-white px-4 text-sm font-semibold text-ink hover:bg-mist"
            >
              Enquiries
            </a>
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

        <div className="mt-6 overflow-x-auto rounded-3xl border border-line bg-white shadow-sm">
          <table className="w-full min-w-[1080px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-[#F9FBFD] text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                <th scope="col" className="px-4 py-3">Received</th>
                <th scope="col" className="px-4 py-3">Ref</th>
                <th scope="col" className="px-4 py-3">Contact</th>
                <th scope="col" className="px-4 py-3">Platform / service</th>
                <th scope="col" className="px-4 py-3">Request type</th>
                <th scope="col" className="px-4 py-3">Account reference</th>
                <th scope="col" className="px-4 py-3">Details</th>
                <th scope="col" className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {requests.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-10 text-center text-sm text-ink-soft">
                    No data deletion requests yet.
                  </td>
                </tr>
              ) : null}
              {requests.map((request) => (
                <tr key={request.id} className="border-b border-line/70 align-top last:border-0">
                  <td className="whitespace-nowrap px-4 py-3 text-xs text-ink-soft">
                    {formatTimestamp(request.receivedAt)}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-ink">
                    {request.id.slice(0, 8).toUpperCase()}
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-ink">{request.name}</p>
                    {request.phone ? (
                      <a href={`tel:${request.phone}`} className="text-xs text-brand-700 hover:underline">
                        {request.phone}
                      </a>
                    ) : null}
                    {request.email ? <p className="text-xs text-ink-soft">{request.email}</p> : null}
                  </td>
                  <td className="px-4 py-3 text-xs font-semibold text-ink">{request.platform}</td>
                  <td className="px-4 py-3 text-xs text-ink-soft">{request.requestType}</td>
                  <td className="max-w-[200px] px-4 py-3 text-xs text-ink-soft">
                    {request.accountReference || <span className="text-ink-muted">None</span>}
                  </td>
                  <td className="px-4 py-3 text-xs text-ink-soft">
                    <p className="max-w-sm whitespace-pre-wrap">{request.details}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex rounded-full bg-sun-100 px-2.5 py-1 text-[11px] font-bold text-[#7a4d0d]">
                      {request.status === "new" ? "New — review" : request.status}
                    </span>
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
