import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdminPage } from "@/lib/admin/guard";
import { getPreviewPost } from "@/lib/catalog/blog";

export const dynamic = "force-dynamic";

export default async function BlogPreviewPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdminPage();
  const { id } = await params;
  const post = await getPreviewPost(id);
  if (!post) notFound();

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600">Preview (draft or published)</p>
          <h1 className="mt-1 font-display text-2xl font-extrabold text-ink">{post.title}</h1>
        </div>
        <Link href={`/admin/blog/${id}`} className="inline-flex h-10 items-center rounded-full border border-line bg-white px-4 text-sm font-semibold text-ink">Back to editor</Link>
      </div>
      <article className="max-w-3xl rounded-3xl border border-line bg-white p-6 shadow-sm">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-600">{post.category} · {post.readingTime}</p>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">{post.excerpt}</p>
        <div className="mt-6 space-y-5">
          {post.sections.map((section, index) => (
            <section key={index}>
              {section.heading ? <h2 className="font-display text-lg font-bold text-ink">{section.heading}</h2> : null}
              {section.paragraphs.map((paragraph, i) => (
                <p key={i} className="mt-2 text-sm leading-relaxed text-ink-soft">{paragraph}</p>
              ))}
              {section.bullets ? (
                <ul className="mt-2 list-disc pl-5 text-sm text-ink-soft">
                  {section.bullets.map((bullet, i) => <li key={i}>{bullet}</li>)}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
        {post.faqs.length ? (
          <div className="mt-6 border-t border-line pt-4">
            <h2 className="font-display text-lg font-bold text-ink">FAQs</h2>
            {post.faqs.map((faq, i) => (
              <div key={i} className="mt-2">
                <p className="text-sm font-semibold text-ink">{faq.question}</p>
                <p className="text-sm text-ink-soft">{faq.answer}</p>
              </div>
            ))}
          </div>
        ) : null}
      </article>
    </div>
  );
}
