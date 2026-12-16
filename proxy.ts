import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { updateSession } from "./lib/supabase/proxy";
import { createAdminClient } from "./lib/supabase/admin";

function redirectWithSession(request: NextRequest, path: string, sessionResponse: NextResponse) {
  const response = NextResponse.redirect(new URL(path, request.url));
  sessionResponse.cookies.getAll().forEach((cookie) => response.cookies.set(cookie));
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export async function proxy(request: NextRequest) {
  const { response, email } = await updateSession(request);
  if (!request.nextUrl.pathname.startsWith("/aplicativo")) return response;

  if (!email) return redirectWithSession(request, "/entrar", response);

  const productId = process.env.SEREJA_PRODUCT_ID;
  const livemode = process.env.SEREJA_WEBHOOK_LIVEMODE;
  if (!productId || !["true", "false"].includes(livemode ?? "")) {
    return new NextResponse("Acesso indisponível", { status: 503 });
  }

  try {
    const admin = createAdminClient();
    const { data: sale, error } = await admin
      .from("sereja_sales")
      .select("sale_id")
      .eq("buyer_email", email)
      .eq("product_id", productId)
      .eq("livemode", livemode === "true")
      .eq("status", "paid")
      .is("revoked_at", null)
      .limit(1)
      .maybeSingle();

    if (error) throw error;
    if (!sale) return redirectWithSession(request, "/acesso-inativo", response);
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  } catch (error) {
    console.error("Falha ao verificar acesso no proxy:", error instanceof Error ? error.message : "erro desconhecido");
    return new NextResponse("Acesso indisponível", { status: 503 });
  }
}

export const config = {
  matcher: ["/aplicativo/:path*", "/entrar", "/auth/confirm"],
};
