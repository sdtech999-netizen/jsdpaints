/**
 * Integration test for database-unavailable behavior.
 * Run the server with an unreachable DATABASE_URL, then:
 *   BASE=http://localhost:3100 ADMIN_PASSWORD=... node scripts/db-fallback-check.mjs
 * Verifies public pages fall back to static content and admin shows a useful error.
 */
const base = process.env.BASE || "http://localhost:3100";
let pass = 0;
let fail = 0;
const ok = (cond, label, extra = "") => {
  cond ? pass++ : fail++;
  console.log(`${cond ? "PASS" : "FAIL"}  ${label}${extra ? "  " + extra : ""}`);
};

async function body(path) {
  const res = await fetch(base + path, { redirect: "manual" });
  return { status: res.status, text: await res.text(), headers: res.headers };
}

// Public pages must render static fallbacks.
const home = await body("/");
ok(home.status === 200, "GET / 200", `status=${home.status}`);
ok(home.text.includes("Royal Matte Finish") || home.text.includes("Interior Primer"), "home renders fallback products");
ok(!home.text.includes("Application error: a server-side exception"), "home has no Next server exception");

const products = await body("/products");
ok(products.status === 200, "GET /products 200", `status=${products.status}`);
ok(products.text.includes("products listed"), "products listing renders");

const detail = await body("/products/premium-royal-matte-finish");
ok(detail.status === 200, "GET product detail 200 (fallback)", `status=${detail.status}`);

const blog = await body("/blog");
ok(blog.status === 200, "GET /blog 200", `status=${blog.status}`);
ok(blog.text.includes("Interior vs exterior paint"), "blog renders fallback posts");

const post = await body("/blog/interior-vs-exterior-paint");
ok(post.status === 200, "GET blog post 200 (fallback)", `status=${post.status}`);

const sitemap = await body("/sitemap.xml");
ok(sitemap.status === 200 && sitemap.text.includes("/products/premium-royal-matte-finish"), "sitemap renders fallback URLs");

const settings = await body("/api/settings");
ok(settings.status === 200 && settings.text.includes('"name"'), "public settings API returns defaults", `status=${settings.status}`);

const cats = await body("/api/categories");
ok(cats.status === 200 && cats.text.includes("interior-paints"), "public categories API returns fallback", `status=${cats.status}`);

// Admin should show a useful DB error, not a raw exception.
let cookie = "";
if (process.env.ADMIN_PASSWORD) {
  const login = await fetch(base + "/api/admin/login", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ password: process.env.ADMIN_PASSWORD }),
    redirect: "manual",
  });
  cookie = (login.headers.get("set-cookie") || "").split(";")[0];
}
const admin = await fetch(base + "/admin/dashboard", { headers: cookie ? { Cookie: cookie } : {}, redirect: "manual" });
const adminText = await admin.text();
const useful = /couldn.?t load the admin|database connection|DATABASE_URL/i.test(adminText);
ok(useful, "admin shows a useful database error", `status=${admin.status}`);
ok(!/Application error: a server-side exception/i.test(adminText), "admin has no raw server exception");

console.log(`\nSummary: ${pass} passed, ${fail} failed`);
process.exitCode = fail ? 1 : 0;
