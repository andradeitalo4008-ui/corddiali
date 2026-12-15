import { test } from "node:test";
import assert from "node:assert/strict";
import { refTag, sourceOf, withRef } from "../lib/whatsapp";

test("origem: Google, Meta, UTM, referrer e direto", () => {
  assert.equal(sourceOf({ gclid: "x" }), "google");
  assert.equal(sourceOf({ fbclid: "x" }), "meta");
  assert.equal(sourceOf({ utm_source: "Instagram Bio!" }), "instagram-bio");
  assert.equal(
    sourceOf({ referrer: "https://www.bing.com/", landing_page: "https://corddiali.com.br/" }),
    "bing.com",
  );
  assert.equal(
    sourceOf({ referrer: "https://corddiali.com.br/a", landing_page: "https://corddiali.com.br/" }),
    "direto",
  );
  assert.equal(sourceOf({}), "direto");
  assert.equal(refTag({ gclid: "x", utm_campaign: "Viva Park | Nov" }), "ref: google/viva-park-nov");
});

test("link do WhatsApp recebe a origem uma única vez", () => {
  const plain = withRef("https://wa.me/5547997712020", "ref: google");
  const text = new URL(plain).searchParams.get("text")!;
  assert.match(text, /Corddiali/);
  assert.ok(text.endsWith("(ref: google)"));
  assert.equal(withRef(plain, "ref: meta"), plain);
  const custom = withRef("https://wa.me/5547997712020?text=Oi", "ref: direto");
  assert.equal(new URL(custom).searchParams.get("text"), "Oi\n\n(ref: direto)");
  assert.equal(withRef("https://example.com/?text=Oi", "ref: x"), "https://example.com/?text=Oi");
});
