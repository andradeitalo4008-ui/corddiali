// Origem dos cliques no WhatsApp: monta uma etiqueta curta ("ref: google/campanha")
// e a anexa ao texto pré-preenchido, para que cada conversa mostre de onde veio.
export const WHATSAPP_NUMBER = "5547997712020";

const clean = (value: string | undefined, max = 30) =>
  (value || "")
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, max);

function hostOf(url: string | undefined) {
  try {
    return new URL(url || "").hostname
      .replace(/^www\./, "")
      .replace(/[^a-z0-9.-]/gi, "")
      .toLowerCase()
      .slice(0, 40);
  } catch {
    return "";
  }
}

export function sourceOf(origem: Record<string, string> = {}) {
  if (origem.gclid || origem.gbraid || origem.wbraid) return "google";
  if (origem.fbclid) return "meta";
  const utm = clean(origem.utm_source);
  if (utm) return utm;
  const ref = hostOf(origem.referrer);
  if (ref && ref !== hostOf(origem.landing_page)) return ref;
  return "direto";
}

export function refTag(origem: Record<string, string> = {}) {
  const campaign = clean(origem.utm_campaign);
  return `ref: ${sourceOf(origem)}${campaign ? "/" + campaign : ""}`;
}

export function isWhatsAppUrl(href: string) {
  try {
    const host = new URL(href).hostname;
    return host === "wa.me" || host === "api.whatsapp.com";
  } catch {
    return false;
  }
}

// Acrescenta a etiqueta de origem ao texto do link. Idempotente.
export function withRef(href: string, tag: string) {
  if (!isWhatsAppUrl(href)) return href;
  const url = new URL(href);
  const text =
    url.searchParams.get("text") ||
    "Olá! Vim pelo site da Corddiali e gostaria de conversar sobre um projeto.";
  if (!/\(ref: /.test(text)) url.searchParams.set("text", `${text}\n\n(${tag})`);
  else if (!url.searchParams.has("text")) url.searchParams.set("text", text);
  return url.toString();
}
