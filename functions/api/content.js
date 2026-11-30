export async function onRequestGet({ env }) {
  const row = await env.DB.prepare("SELECT json_text, updated_at FROM site_content WHERE id = 1").first();
  if (!row) return Response.json({ error: "CMS content has not been initialized." }, { status: 503 });
  return Response.json(JSON.parse(row.json_text), {
    headers: { "Cache-Control": "public, max-age=60, s-maxage=60" }
  });
}
