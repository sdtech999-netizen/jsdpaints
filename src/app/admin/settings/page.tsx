import { requireAdminPage } from "@/lib/admin/guard";
import { getPublicSettings } from "@/lib/catalog/settings";
import { SettingsForm } from "@/components/admin/SettingsForm";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  await requireAdminPage();
  const settings = await getPublicSettings();

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600">Configuration</p>
        <h1 className="mt-1 font-display text-2xl font-extrabold text-ink">Settings</h1>
        <p className="mt-1 text-sm text-ink-soft">Manage contact details, social links and SEO defaults shown on the public site.</p>
      </div>
      <SettingsForm initial={settings} />
    </div>
  );
}
