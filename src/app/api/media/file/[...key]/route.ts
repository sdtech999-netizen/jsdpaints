import { readImage, mimeForExt } from "@/lib/storage/media";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(_request: Request, context: { params: Promise<{ key: string[] }> }) {
  const { key } = await context.params;
  const joined = Array.isArray(key) ? key.join("/") : String(key);
  const result = await readImage(joined);
  if (!result) {
    return new Response("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });
  }
  return new Response(new Uint8Array(result.buffer), {
    headers: {
      "Content-Type": mimeForExt(result.ext),
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
