"use client";
import { useEffect, useRef, useState } from "react";

const P = "/images/projetos";
const scenes = [
  { room: "Chegada", work: "Casa Roma, Vivapark · imagem ilustrativa do projeto", src: `${P}/casa-roma/casa-roma-03.webp`, tall: false },
  { room: "Área externa", work: "Casa Roma, Vivapark · imagem ilustrativa do projeto", src: `${P}/casa-roma/casa-roma-01.webp`, tall: false },
  { room: "Piscina", work: "Casa Roma, Vivapark · imagem ilustrativa do projeto", src: `${P}/casa-roma/casa-roma-04.webp`, tall: false },
  { room: "Fachada", work: "Ana e Alexandro · All Wert", src: `${P}/residencia-contemporanea/residencia-contemporanea-01.jpg`, tall: false },
  { room: "Piscina", work: "Ana e Alexandro · All Wert", src: `${P}/residencia-contemporanea/residencia-contemporanea-04.jpg`, tall: false },
  { room: "Sacada", work: "Ana e Alexandro · All Wert", src: `${P}/residencia-contemporanea/residencia-contemporanea-06.jpg`, tall: false },
  { room: "Jantar", work: "CasaCor Floripa", src: `${P}/casacor-floripa/CASA COR - JANTAR.jpeg`, tall: true },
  { room: "Bar", work: "CasaCor Floripa", src: `${P}/casacor-floripa/CASA COR- BAR.jpeg`, tall: false },
  { room: "Leitura", work: "CasaCor Floripa", src: `${P}/casacor-floripa/CASA COR- LEITURA.jpeg`, tall: true },
];

export default function ScrollTour() {
  const ref = useRef<HTMLElement>(null);
  const [pos, setPos] = useState(0);
  const [still, setStill] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      return;
    }
    let frame = 0;
    let current = -1;
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const box = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -box.top / (box.height - window.innerHeight)));
      const target = p * scenes.length;
      current = current < 0 || Math.abs(target - current) < 0.001 ? target : current + (target - current) * 0.1;
      if (current !== target) frame = requestAnimationFrame(update);
      setPos(current);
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

  const title = (
    <>
      <div className="eyebrow">Tour</div>
      <h2 className="display text-3xl md:text-5xl mt-3">Por dentro dos nossos projetos.</h2>
    </>
  );

  if (still) {
    return (
      <section className="section">
        <div className="container-x">
          {title}
          {scenes.map((s) => (
            <figure key={s.src} className="mt-10">
              <img loading="lazy" src={s.src} alt={`${s.room} — ${s.work}`} />
              <figcaption className="muted mt-2 text-sm">{s.room} · {s.work}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    );
  }

  const active = Math.min(scenes.length - 1, Math.floor(pos));

  return (
    <section ref={ref} style={{ height: `${scenes.length * 80}vh` }} className="relative bg-[#080808]">
      <div className="sticky top-0 h-screen overflow-hidden" style={{ height: "100svh" }}>
        {scenes.map((s, i) => {
          const local = Math.min(1.45, Math.max(0, pos - i + 0.45));
          const opacity = i === 0 ? 1 : Math.min(1, Math.max(0, (pos - i + 0.45) / 0.45));
          const zoom = `scale(${1 + local * 0.12})`;
          return (
            <div key={s.src} className="absolute inset-0 overflow-hidden bg-[#080808]" style={{ opacity }}>
              {s.tall && <img src={s.src} alt="" aria-hidden className="absolute inset-0 hidden h-full w-full object-cover blur-2xl opacity-40 md:block" />}
              <img
                src={s.src}
                alt={`${s.room} — ${s.work}`}
                className={`absolute inset-0 h-full w-full object-cover ${s.tall ? "md:object-contain" : ""}`}
                style={{
                  transform: zoom,
                  // imagens horizontais: no celular, a câmera também desliza de um lado ao outro
                  objectPosition: s.tall ? "50% 50%" : `${30 + Math.min(1, local) * 40}% 50%`,
                }}
              />
            </div>
          );
        })}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/80" />
        <div className="container-x absolute inset-x-0 top-28">{title}</div>
        <div className="container-x absolute inset-x-0 bottom-24">
          <div key={active} className="motion-safe:animate-[corddialiUp_.6s_ease-out]">
            <div className="font-serif text-4xl md:text-5xl text-[#c7a46a]">{scenes[active].room}</div>
            <div className="mt-2 text-xs uppercase tracking-[.22em] text-white/70">{scenes[active].work}</div>
          </div>
          <div className="mt-5 flex gap-2">
            {scenes.map((s, i) => (
              <span key={s.src} className="h-px flex-1 bg-white/25">
                <span className="block h-full origin-left bg-[#c7a46a]" style={{ transform: `scaleX(${Math.min(1, Math.max(0, pos - i))})` }} />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
