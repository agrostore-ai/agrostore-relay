const TOKEN = Deno.env.get("RELAY_TOKEN") ?? "";
Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("method not allowed", { status: 405 });
  if (!TOKEN || req.headers.get("x-relay-token") !== TOKEN) return new Response("forbidden", { status: 403 });
  const url = new URL(req.url);
  if (!url.pathname.startsWith("/v1beta/")) return new Response("bad path", { status: 404 });
  const target = "https://generativelanguage.googleapis.com" + url.pathname + url.search;
  const body = await req.text();
  const res = await fetch(target, { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": req.headers.get("x-goog-api-key") ?? "" }, body });
  return new Response(await res.text(), { status: res.status, headers: { "Content-Type": "application/json" } });
});
