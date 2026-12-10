/** Admin JSON body reader with a larger limit than the public enquiry endpoint. */
export async function readAdminJson(request: Request, maxBytes = 512 * 1024): Promise<unknown | null> {
  const declared = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declared) && declared > maxBytes) return null;
  const text = await request.text();
  if (text.length > maxBytes) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
