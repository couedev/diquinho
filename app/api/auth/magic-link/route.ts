import { createAdminClient, createEmailClient } from "../../../../lib/supabase/admin";

const genericResponse = { ok: true };

export async function POST(request: Request) {
  let email: unknown;
  try {
    const body = await request.json();
    email = body?.email;
  } catch {
    return Response.json({ error: "email_invalido" }, { status: 400 });
  }

  if (typeof email !== "string" || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return Response.json({ error: "email_invalido" }, { status: 400 });
  }

  const normalizedEmail = email.trim().toLowerCase();
  const productId = process.env.SEREJA_PRODUCT_ID;
  const livemode = process.env.SEREJA_WEBHOOK_LIVEMODE;
  if (!productId || !["true", "false"].includes(livemode ?? "")) {
    return Response.json({ error: "indisponivel" }, { status: 503 });
  }

  try {
    const admin = createAdminClient();
    const { data: sale, error } = await admin
      .from("sereja_sales")
      .select("sale_id")
      .eq("buyer_email", normalizedEmail)
      .eq("product_id", productId)
      .eq("livemode", livemode === "true")
      .eq("status", "paid")
      .is("revoked_at", null)
      .limit(1)
      .maybeSingle();

    if (error) throw error;
    if (!sale) return Response.json(genericResponse, { headers: { "Cache-Control": "no-store" } });

    const auth = createEmailClient();
    const { error: sendError } = await auth.auth.signInWithOtp({
      email: normalizedEmail,
      options: { shouldCreateUser: false },
    });
    if (sendError) throw sendError;
    return Response.json(genericResponse, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Falha ao solicitar magic link:", error instanceof Error ? error.message : "erro desconhecido");
    return Response.json({ error: "indisponivel" }, { status: 503 });
  }
}
