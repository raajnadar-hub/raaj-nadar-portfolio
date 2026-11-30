function requireAdmin(request, env) {
  const email = request.headers.get("Cf-Access-Authenticated-User-Email") || "";
  const allowed = (env.ADMIN_EMAILS || "").split(",").map(x => x.trim().toLowerCase()).filter(Boolean);
  return email && allowed.includes(email.toLowerCase());
}
export async function onRequestPost({ request, env }) {
  if (!requireAdmin(request, env)) return Response.json({ error: "Unauthorized." }, { status: 401 });
  if (!env.AI) return Response.json({ error: "Workers AI binding is not configured yet." }, { status: 503 });
  let body;
  try { body = await request.json(); } catch { return Response.json({ error: "Invalid request." }, { status: 400 }); }
  const prompt = String(body.prompt || "").slice(0, 3000);
  const draft = String(body.draft || "").slice(0, 5000);
  if (!prompt.trim()) return Response.json({ error: "Please enter an instruction for the AI assistant." }, { status: 400 });
  const result = await env.AI.run("@cf/meta/llama-3.1-8b-instruct", {
    messages: [
      { role: "system", content: "You are the editorial assistant for Raaj Nadar's professional creative portfolio. Write polished, factual, concise website copy. Do not invent credits, awards, dates, partnerships, achievements or biographical details. If information is missing, preserve a placeholder or ask for verification. Return only the proposed copy." },
      { role: "user", content: "Instruction: " + prompt + "\n\nCurrent draft (if any):\n" + draft }
    ],
    max_tokens: 900
  });
  return Response.json({ draft: result.response || "" });
}
