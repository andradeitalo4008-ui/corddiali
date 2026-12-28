"use client";

import { useEffect, useRef, type ReactNode } from "react";

const VERTEX = `
attribute vec2 aPosition;
varying vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

const FRAGMENT = `
precision highp float;
uniform sampler2D uImage;
uniform vec2 uCover;
uniform float uProgress;
varying vec2 vUv;
void main() {
  float p = uProgress;
  vec2 uv = vec2(0.5) + (vUv - vec2(0.5)) * uCover / (1.0 + 0.18 * p);
  // Approximate scene depth from this particular photograph:
  // foreground landscaping moves more than the facade and distant sky.
  float ground = 1.0 - smoothstep(0.10, 0.48, uv.y);
  float sky = smoothstep(0.65, 0.91, uv.y);
  float depth = (0.38 + 0.62 * ground) * (1.0 - 0.60 * sky);
  uv += uCover * vec2(p * (0.016 + 0.042 * depth),
                      p * (-0.012 + 0.015 * depth));
  gl_FragColor = texture2D(uImage, clamp(uv, 0.0, 1.0));
}
`;

function createRenderer(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const gl = canvas.getContext("webgl", {
    alpha: false,
    antialias: false,
    depth: false,
    powerPreference: "low-power",
  });
  if (!gl) return null;
  const shaders: WebGLShader[] = [];
  let program: WebGLProgram | null = null;
  let buffer: WebGLBuffer | null = null;
  let texture: WebGLTexture | null = null;

  function dispose() {
    shaders.forEach((shader) => gl!.deleteShader(shader));
    if (program) gl!.deleteProgram(program);
    if (buffer) gl!.deleteBuffer(buffer);
    if (texture) gl!.deleteTexture(texture);
  }
  function compile(kind: number, src: string) {
    const shader = gl!.createShader(kind);
    if (!shader) throw new Error("Shader unavailable");
    shaders.push(shader);
    gl!.shaderSource(shader, src);
    gl!.compileShader(shader);
    if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) throw new Error("Shader failed");
    return shader;
  }

  try {
    program = gl.createProgram();
    if (!program) throw new Error("Program unavailable");
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error("Program failed");
    gl.useProgram(program);

    buffer = gl.createBuffer();
    if (!buffer) throw new Error("Buffer unavailable");
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    texture = gl.createTexture();
    if (!texture) throw new Error("Texture unavailable");
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    if (gl.getError() !== gl.NO_ERROR) throw new Error("Texture unavailable");
    gl.uniform1i(gl.getUniformLocation(program, "uImage"), 0);
    const cover = gl.getUniformLocation(program, "uCover");
    const progress = gl.getUniformLocation(program, "uProgress");
    const aspect = image.naturalWidth / image.naturalHeight;

    return {
      draw(width: number, height: number, p: number) {
        if (gl.isContextLost() || width <= 0 || height <= 0) return false;
        const ratio = Math.min(window.devicePixelRatio || 1, 1.5, 1920 / width, 1440 / height);
        const w = Math.max(1, Math.round(width * ratio));
        const h = Math.max(1, Math.round(height * ratio));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w; canvas.height = h;
        }
        gl.viewport(0, 0, w, h);
        const viewport = width / height;
        gl.uniform2f(cover, Math.min(1, viewport / aspect), Math.min(1, aspect / viewport));
        gl.uniform1f(progress, p);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        return gl.getError() === gl.NO_ERROR;
      },
      dispose,
    };
  } catch {
    dispose();
    return null;
  }
}

export default function CinematicFacade({ children }: { children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const spacerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const spacer = spacerRef.current;
    const image = imageRef.current;
    const canvas = canvasRef.current;
    if (!track || !stage || !spacer || !image || !canvas) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let renderer: ReturnType<typeof createRenderer> = null;
    let tried = false;
    let frame = 0;
    let lastProgress = -1;
    let lastW = -1;
    let lastH = -1;

    const onImage = () => {
      if (!tried && !preference.matches && image.naturalWidth) {
        tried = true;
        renderer = createRenderer(canvas, image);
      }
      lastProgress = -1;
      schedule();
    };

    function draw() {
      frame = 0;
      if (preference.matches) {
        track!.dataset.motion = "off";
        image!.style.transform = "";
        canvas!.style.opacity = "0";
        lastProgress = -1;
        return;
      }
      track!.dataset.motion = "on";
      const rect = track!.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      // A very short, native scroll runway keeps the existing copy/CTA visible.
      // On short screens there is no pin; progress follows the visible section.
      const distance = spacer!.offsetHeight || Math.max(stage!.clientHeight, 1);
      const linear = Math.max(0, Math.min(1, -rect.top / distance));
      const progress = linear * linear * (3 - 2 * linear);
      const w = stage!.clientWidth;
      const h = stage!.clientHeight;
      if (Math.abs(progress - lastProgress) < 0.0001 && w === lastW && h === lastH) return;

      if (renderer && renderer.draw(w, h, progress)) {
        image!.style.transform = "";
        canvas!.style.opacity = "1";
      } else {
        // Lightweight fallback when the device cannot render WebGL.
        canvas!.style.opacity = "0";
        image!.style.transform = "translate3d(" + (-progress * 2.6) + "%," + (progress * 0.6) + "%,0) scale(" + (1 + progress * 0.13) + ")";
      }
      lastProgress = progress;
      lastW = w;
      lastH = h;
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(draw);
    }
    function updatePreference() {
      if (!preference.matches) onImage();
      lastProgress = -1;
      schedule();
    }
    function onContextLost(event: Event) {
      event.preventDefault();
      renderer?.dispose();
      renderer = null;
      lastProgress = -1;
      schedule();
    }

    image.addEventListener("load", onImage);
    canvas.addEventListener("webglcontextlost", onContextLost);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    preference.addEventListener("change", updatePreference);
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : null;
    observer?.observe(stage);
    if (image.complete) onImage();
    schedule();

    return () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
      image.removeEventListener("load", onImage);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      preference.removeEventListener("change", updatePreference);
      renderer?.dispose();
      image.style.transform = "";
      canvas.style.opacity = "0";
      track.dataset.motion = "off";
    };
  }, []);

  return (
    <div ref={trackRef} className="cinematic-track" data-motion="off">
      <section ref={stageRef} className="cinematic-stage relative min-h-screen flex items-end overflow-hidden">
        <img
          ref={imageRef}
          src="/images/home/08-bethania-lages-inicial.webp"
          alt="Projeto residencial Corddiali"
          className="absolute inset-0 h-full w-full object-cover"
          fetchPriority="high"
        />
        <canvas ref={canvasRef} aria-hidden="true" className="cinematic-canvas absolute inset-0 h-full w-full pointer-events-none" />
        {children}
      </section>
      <div ref={spacerRef} className="cinematic-runway" aria-hidden="true" />
      <style jsx>{`
        .cinematic-track { position: relative; }
        .cinematic-stage { min-height: 100vh; min-height: 100svh; }
        .cinematic-canvas { opacity: 0; display: block; }
        .cinematic-runway { display: none; }
        .cinematic-track[data-motion="on"] > .cinematic-stage {
          position: sticky;
          top: 0;
        }
        .cinematic-track[data-motion="on"] > .cinematic-runway {
          display: block;
          height: min(48vh, 440px);
        }
        @media (max-width: 767px) {
          .cinematic-track[data-motion="on"] > .cinematic-runway { height: min(33vh, 270px); }
        }
        @media (max-height: 690px), (prefers-reduced-motion: reduce) {
          .cinematic-track[data-motion="on"] > .cinematic-stage { position: relative; }
          .cinematic-track[data-motion="on"] > .cinematic-runway { display: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          .cinematic-canvas { opacity: 0 !important; }
          .cinematic-stage img { transform: none !important; }
        }
      `}</style>
    </div>
  );
}
