import { parseSerejaPaidEvent, parseSerejaRevokedEvent } from "../../../../lib/sereja/paid-event";
import { verifySerejaSignature } from "../../../../lib/sereja/signature";
import { createAdminClient, createEmailClient } from "../../../../lib/supabase/admin";

const handledEvents = new Set(["sale.paid", "sale.refunded", "sale.chargeback"]);

function json(body: object, status = 200): Response {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: Request): Promise<Response> {
  const webhookSecret = process.env.SEREJA_WEBHOOK_SECRET;
  if (!webhookSecret) {
    return json({ error: "webhook_not_configured" }, 503);
  }

  const rawBody = await request.text();
  if (Buffer.byteLength(rawBody, "utf8") > 256 * 1024) {
    return json({ error: "payload_too_large" }, 413);
  }
  if (!verifySerejaSignature(rawBody, request.headers.get("x-sereja-signature"), webhookSecret)) {
    return json({ error: "invalid_signature" }, 401);
  }

  let payload: unknown;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return json({ error: "invalid_json" }, 400);
  }

  if (typeof payload !== "object" || payload === null || Array.isArray(payload)) {
    return json({ error: "invalid_payload" }, 400);
  }

  const envelope = payload as Record<string, unknown>;
  const eventType = envelope.type;
  const headerEventType = request.headers.get("x-sereja-event");
  if (typeof eventType !== "string" || (headerEventType && headerEventType !== eventType)) {
    return json({ error: "event_type_mismatch" }, 400);
  }
  if (!handledEvents.has(eventType)) {
    return json({ ok: true, ignored: true });
  }

  let sale;
  try {
    sale = eventType === "sale.paid"
      ? parseSerejaPaidEvent(payload)
      : parseSerejaRevokedEvent(payload);
  } catch {
    return json({ error: "invalid_sale_payload" }, 400);
  }

  const productId = process.env.SEREJA_PRODUCT_ID;
  const configuredMode = process.env.SEREJA_WEBHOOK_LIVEMODE;
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY;

  if (!productId || !["true", "false"].includes(configuredMode ?? "") || !supabaseUrl || !supabaseSecretKey) {
    return json({ error: "delivery_not_configured" }, 503);
  }
  if (sale.productId !== productId || sale.livemode !== (configuredMode === "true")) {
    return json({ ok: true, ignored: true });
  }

  const deliveryId = request.headers.get("x-sereja-delivery")?.trim() || sale.eventId;

  try {
    const response = await fetch(new URL("/rest/v1/rpc/record_sereja_sale_event", supabaseUrl), {
      method: "POST",
      headers: {
        apikey: supabaseSecretKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        p_event_id: sale.eventId,
        p_delivery_id: deliveryId,
        p_event_type: eventType,
        p_sale_id: sale.saleId,
        p_livemode: sale.livemode,
        p_product_id: sale.productId,
        p_buyer_email: sale.buyerEmail,
        p_buyer_name: sale.buyerName,
        p_external_ref: sale.externalRef,
        p_occurred_at: sale.occurredAt,
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("Falha ao registrar webhook da Sereja no Supabase:", response.status);
      return json({ error: "delivery_unavailable" }, 503);
    }
  } catch {
    return json({ error: "delivery_unavailable" }, 503);
  }

  try {
    const admin = createAdminClient();

    if (eventType !== "sale.paid") {
      const { error } = await admin.rpc("cancel_sereja_sending_email", { p_sale_id: sale.saleId });
      if (error) throw error;
      return json({ ok: true });
    }

    const { data: buyerEmail, error: claimError } = await admin.rpc("claim_sereja_delivery_email", {
      p_sale_id: sale.saleId,
    });
    if (claimError) throw claimError;
    if (!buyerEmail) {
      const { data: delivery, error: statusError } = await admin
        .from("sereja_delivery_emails")
        .select("status")
        .eq("sale_id", sale.saleId)
        .maybeSingle();
      if (statusError) throw statusError;
      if (delivery?.status === "sending" || delivery?.status === "failed") {
        return json({ error: "email_in_progress" }, 503);
      }
      return json({ ok: true });
    }

    const auth = createEmailClient();
    const { error: emailError } = await auth.auth.signInWithOtp({
      email: buyerEmail,
      options: { shouldCreateUser: true },
    });

    const { error: finishError } = await admin.rpc("finish_sereja_delivery_email", {
      p_sale_id: sale.saleId,
      p_succeeded: !emailError,
    });
    if (finishError) throw finishError;
    if (emailError) {
      console.error("Falha ao solicitar email de acesso no Supabase Auth:", emailError.status);
      return json({ error: "email_unavailable" }, 503);
    }
  } catch (error) {
    console.error("Falha na entrega do email de acesso:", error instanceof Error ? error.message : "erro desconhecido");
    return json({ error: "email_unavailable" }, 503);
  }

  return json({ ok: true });
}
