import { NextResponse, type NextRequest } from "next/server";
import { createSessionClient } from "../../../lib/supabase/server";

export async function POST(request: NextRequest) {
  const errorDestination = new URL("/entrar?erro=link", request.url);
  const successDestination = new URL("/aplicativo", request.url);
  let tokenHash: FormDataEntryValue | null;
  let type: FormDataEntryValue | null;

  try {
    const form = await request.formData();
    tokenHash = form.get("token_hash");
    type = form.get("type");
  } catch {
    return NextResponse.redirect(errorDestination, { status: 303 });
  }

  if (typeof tokenHash !== "string" || !tokenHash || tokenHash.length > 512 || type !== "email") {
    return NextResponse.redirect(errorDestination, { status: 303 });
  }

  try {
    const supabase = await createSessionClient();
    const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type: "email" });
    if (error) {
      console.warn("Link de acesso recusado pelo Supabase Auth:", { code: error.code, status: error.status });
      return NextResponse.redirect(errorDestination, { status: 303 });
    }
    return NextResponse.redirect(successDestination, { status: 303 });
  } catch (error) {
    console.error("Falha ao confirmar acesso:", error instanceof Error ? error.name : "erro desconhecido");
    return NextResponse.redirect(errorDestination, { status: 303 });
  }
}
