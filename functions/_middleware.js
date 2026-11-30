export async function onRequest(context) {
  const url = new URL(context.request.url);
  const protectedPath = url.pathname.startsWith("/admin") || url.pathname.startsWith("/api/admin");
  if (protectedPath) {
    const email = context.request.headers.get("Cf-Access-Authenticated-User-Email") || "";
    const allowed = (context.env.ADMIN_EMAILS || "").split(",").map(x => x.trim().toLowerCase()).filter(Boolean);
    if (!email || !allowed.includes(email.toLowerCase())) {
      return new Response("Unauthorized. Protect /admin/* and /api/admin/* with Cloudflare Access and configure ADMIN_EMAILS.", { status: 401 });
    }
  }
  return context.next();
}
