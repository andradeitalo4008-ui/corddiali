"use client";
import { ReactNode, useEffect, useRef, useState } from "react";

const IMG = { src: "/images/home/08-bethania-lages-inicial.webp", w: 1800, h: 1029 };
// x, y: ponto da imagem que a câmera enquadra; z: aproximação
const stops = [
  { name: "", x: 900, y: 600, z: 1 },
  { name: "Caminho de entrada", x: 990, y: 790, z: 1.5 },
  { name: "Área de jantar", x: 710, y: 610, z: 2.2 },
  { name: "Living", x: 1160, y: 590, z: 2.1 },
  { name: "Pavimento superior", x: 735, y: 450, z: 2.2 },
  { name: "A casa completa", x: 900, y: 540, z: 1 },
];

export default function HeroTour({ children }: { children: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [still, setStill] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = section.current, pic = img.current, text = intro.current;
      if (!el || !pic || !text) return;
      const stage = pic.parentElement!;
      const W = stage.clientWidth, H = stage.clientHeight;
      const box = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -box.top / (box.height - H))) * (stops.length - 1);
      const i = Math.min(stops.length - 2, Math.floor(p));
      const t = p - i, e = t * t * (3 - 2 * t);
      const mix = (k: "x" | "y" | "z") => stops[i][k] + (stops[i + 1][k] - stops[i][k]) * e;
      const s = Math.max(W / IMG.w, H / IMG.h) * mix("z");
      const clamp = (v: number, min: number) => Math.min(0, Math.max(min, v));
      const left = clamp(W / 2 - mix("x") * s, W - IMG.w * s);
      const top = clamp(H / 2 - mix("y") * s, H - IMG.h * s);
      pic.style.transform = `translate3d(${left}px,${top}px,0) scale(${s})`;
      const fade = Math.max(0, 1 - p * 2.5);
      text.style.opacity = String(fade);
      text.style.visibility = fade ? "visible" : "hidden";
      setActive(Math.round(p));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section ref={section} className="relative bg-[#080808]" style={{ height: still ? undefined : "600vh" }}>
      <div className={`${still ? "relative min-h-screen" : "sticky top-0 h-screen"} flex items-end overflow-hidden`}>
        <img
          ref={img}
          src={IMG.src}
          alt="Projeto residencial Corddiali — imagem ilustrativa"
          className={still ? "absolute inset-0 h-full w-full object-cover" : "absolute left-0 top-0 max-w-none origin-top-left will-change-transform"}
          style={still ? undefined : { width: IMG.w, height: IMG.h }}
        />
        <div ref={intro} className="absolute inset-0 flex items-end">{children}</div>
        {!still && active > 0 && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent pb-24 pt-24">
            <div className="container-x">
              <div className="font-serif text-4xl text-[#c7a46a]">{stops[active].name}</div>
              <div className="mt-2 text-xs uppercase tracking-[.14em] text-white/70">Casa Bethânia · imagem ilustrativa</div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
