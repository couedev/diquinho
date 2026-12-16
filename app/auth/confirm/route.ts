import { NextResponse, type NextRequest } from "next/server";
import { createSessionClient } from "../../../lib/supabase/server";

export async function GET(request: NextRequest) {
  const tokenHash = request.nextUrl.searchParams.get("token_hash");
  const type = request.nextUrl.searchParams.get("type");
  const destination = new URL("/entrar?erro=link", request.url);

  if (!tokenHash || type !== "email") return NextResponse.redirect(destination);

  try {
    const supabase = await createSessionClient();
    const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type: "email" });
    if (error) return NextResponse.redirect(destination);
    return NextResponse.redirect(new URL("/aplicativo", request.url));
  } catch {
    return NextResponse.redirect(destination);
  }
}
