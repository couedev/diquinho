import { Suspense, type ReactNode } from "react";
import { redirect } from "next/navigation";
import { createAdminClient } from "../../lib/supabase/admin";
import { createSessionClient } from "../../lib/supabase/server";

async function VerifyAccess({ children }: { children: ReactNode }) {
  const session = await createSessionClient();
  const { data, error } = await session.auth.getClaims();
  const email = data?.claims?.email;

  if (error || typeof email !== "string") redirect("/entrar");

  const productId = process.env.SEREJA_PRODUCT_ID;
  const livemode = process.env.SEREJA_WEBHOOK_LIVEMODE;
  if (!productId || !["true", "false"].includes(livemode ?? "")) {
    throw new Error("A verificacao de acesso nao esta configurada");
  }

  const admin = createAdminClient();
  const { data: sale, error: saleError } = await admin
    .from("sereja_sales")
    .select("sale_id")
    .eq("buyer_email", email.trim().toLowerCase())
    .eq("product_id", productId)
    .eq("livemode", livemode === "true")
    .eq("status", "paid")
    .is("revoked_at", null)
    .limit(1)
    .maybeSingle();

  if (saleError) throw new Error("Nao foi possivel verificar a compra");
  if (!sale) redirect("/acesso-inativo");

  return children;
}

export default function AplicativoLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<main style={{ padding: 32 }}>Verificando acesso...</main>}>
      <VerifyAccess>{children}</VerifyAccess>
    </Suspense>
  );
}
