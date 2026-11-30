function requireAdmin(request, env) {
  const email = request.headers.get("Cf-Access-Authenticated-User-Email") || "";
  const allowed = (env.ADMIN_EMAILS || "").split(",").map(x => x.trim().toLowerCase()).filter(Boolean);
  return email && allowed.includes(email.toLowerCase()) ? email : null;
}
export async function onRequestGet({ request, env }) {
  if (!requireAdmin(request, env)) return Response.json({ error: "Unauthorized. Sign in through Cloudflare Access." }, { status: 401 });
  const row = await env.DB.prepare("SELECT json_text, updated_at FROM site_content WHERE id = 1").first();
  if (!row) return Response.json({ error: "Run schema.sql and seed.sql first." }, { status: 503 });
  return Response.json({ content: JSON.parse(row.json_text), updatedAt: row.updated_at });
}
export async function onRequestPut({ request, env }) {
  if (!requireAdmin(request, env)) return Response.json({ error: "Unauthorized. Sign in through Cloudflare Access." }, { status: 401 });
  let body;
  try { body = await request.json(); } catch { return Response.json({ error: "Invalid JSON request." }, { status: 400 }); }
  if (!body || typeof body.content !== "object" || Array.isArray(body.content)) return Response.json({ error: "Expected a content object." }, { status: 400 });
  const serialized = JSON.stringify(body.content);
  if (serialized.length > 500000) return Response.json({ error: "Content exceeds the 500 KB limit." }, { status: 413 });
  await env.DB.prepare("INSERT INTO site_content (id, json_text, updated_at) VALUES (1, ?, CURRENT_TIMESTAMP) ON CONFLICT(id) DO UPDATE SET json_text = excluded.json_text, updated_at = CURRENT_TIMESTAMP")
    .bind(serialized).run();
  return Response.json({ ok: true, message: "Website content saved." });
}
