import { createHmac, timingSafeEqual } from "node:crypto";

export function verifySerejaSignature(
  rawBody: string,
  signature: string | null,
  secret: string,
): boolean {
  if (!signature || !/^[a-f\d]{64}$/i.test(signature) || !secret) {
    return false;
  }

  const expected = createHmac("sha256", secret).update(rawBody).digest();
  const received = Buffer.from(signature, "hex");
  return timingSafeEqual(received, expected);
}
