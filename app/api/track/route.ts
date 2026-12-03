import { createClient } from "@supabase/supabase-js";

const ALLOWED_EVENTS = new Set(["visit", "whatsapp_click"]);

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: corsHeaders });
}

export async function POST(req: Request) {
  let body: { slug?: string; event_type?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "invalid json" }, { status: 400, headers: corsHeaders });
  }

  const slug = (body.slug ?? "").trim();
  const eventType = body.event_type ?? "";

  if (!slug || !ALLOWED_EVENTS.has(eventType)) {
    return Response.json({ error: "invalid payload" }, { status: 400, headers: corsHeaders });
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const { error } = await supabase
    .from("landing_page_events")
    .insert([{ slug, event_type: eventType }]);

  if (error) {
    return Response.json({ error: error.message }, { status: 500, headers: corsHeaders });
  }

  return Response.json({ ok: true }, { headers: corsHeaders });
}
