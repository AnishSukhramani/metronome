"use client";

import { useEffect, useRef } from "react";
import styles from "./VoiceBlob.module.css";

// public/video/blob.mp4 holds two pictures, one above the other: the colours on top and the see-through mask below.
// They are put back together here, because no single transparent video format plays in every browser.
const VERTEX = "attribute vec2 a; varying vec2 p; void main() { p = a * 0.5 + 0.5; gl_Position = vec4(a, 0.0, 1.0); }";
const FRAGMENT = `precision mediump float; varying vec2 p; uniform sampler2D film;
void main() {
  vec3 colour = texture2D(film, vec2(p.x, 0.5 + p.y * 0.5)).rgb;
  float mask = texture2D(film, vec2(p.x, min(p.y * 0.5, 0.499))).g;
  mask = smoothstep(0.03, 0.97, mask);
  gl_FragColor = vec4(colour * mask, mask);
}`;

function projector(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.bindAttribLocation(program, 0, "a");
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const [key, value] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) {
    gl.texParameteri(gl.TEXTURE_2D, key, value);
  }
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  return (film: HTMLVideoElement) => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, film);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}

/* level: how loud the agent is right now, 0 to 1. The blob stays at its own size at 0 and grows by up to 18%. */
export function VoiceBlob({ level }: { level?: React.RefObject<number> }) {
  const ring = useRef<HTMLSpanElement>(null);
  const blob = useRef<HTMLSpanElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const box = ring.current, screen = canvas.current, film = video.current;
    if (!box || !screen || !film) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let draw: ReturnType<typeof projector> = null;
    let frame = 0;
    let inView = false;
    let size = 0;
    let last = 0;

    const tick = (now: number) => {
      if (draw && film.readyState >= 2) {
        draw(film);
        screen.dataset.ready = "true"; // the still picture stays until the first real frame
      }
      const target = level?.current ?? 0;
      size += (target - size) * (1 - Math.exp((last - now) / (target > size ? 45 : 130))); // grows quickly, settles softly
      last = now;
      if (size < 0.002) size = 0;
      if (blob.current) blob.current.style.transform = size ? `scale(${1 + size * 0.18})` : "";
      frame = requestAnimationFrame(tick);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      if (!inView || still.matches) { film.pause(); if (blob.current) blob.current.style.transform = ""; return; }
      draw ??= projector(screen);
      if (draw) film.play().catch(() => {}); // a phone in low-power mode may refuse: the still picture remains
      frame = requestAnimationFrame(tick);
    };
    // download and play only when the section is close to the screen
    const watch = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; update(); }, { rootMargin: "200px" });
    watch.observe(box);
    still.addEventListener("change", update);
    return () => {
      watch.disconnect();
      still.removeEventListener("change", update);
      cancelAnimationFrame(frame);
    };
  }, [level]);

  return (
    <span ref={ring} className={styles.ring} aria-hidden="true">
      <span ref={blob} className={styles.blob}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/video/blob.webp" alt="" width={720} height={720} loading="lazy" />
        <canvas ref={canvas} width={720} height={720} />
      </span>
      <video ref={video} src="/video/blob.mp4" muted loop playsInline preload="none" tabIndex={-1} />
    </span>
  );
}
