import { NextRequest, NextResponse } from "next/server";
import { attributionKeys } from "@/lib/lead";
import { notifyClick } from "@/lib/lead-notify";
import { rateLimit } from "@/lib/rate-limit";
import { refTag } from "@/lib/whatsapp";

export const runtime = "nodejs";
export const maxDuration = 15;

const done = () => new NextResponse(null, { status: 204 });

// Registra que alguém clicou em um link de WhatsApp do site (sem dados pessoais).
export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (
    origin &&
    origin !== request.nextUrl.origin &&
    origin !== `${request.nextUrl.protocol}//${request.headers.get("host")}`
  )
    return NextResponse.json({ error: "Origem inválida." }, { status: 403 });
  const ip = (request.headers.get("x-forwarded-for") || "local")
    .split(",")[0]
    .trim();
  try {
    if (!(await rateLimit(ip, "click", 20))) return done();
  } catch {
    return done();
  }
  let input: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > 10000) return done();
    input = JSON.parse(text);
  } catch {
    return done();
  }
  const origem: Record<string, string> = {};
  const raw = (input.origem || {}) as Record<string, unknown>;
  for (const key of attributionKeys) {
    const value = raw[key];
    if (typeof value === "string") origem[key] = value.slice(0, 300);
  }
  const page =
    typeof input.page === "string" ? input.page.slice(0, 300) : "desconhecida";
  await notifyClick({ tag: refTag(origem), page, origem }).catch(() =>
    console.error("[click] Notification failed"),
  );
  return done();
}
