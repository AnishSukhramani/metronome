"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Mascot.module.css";

type Props = {
  size: number;
  holding?: "phone";
  pose?: "stand" | "wave";
  className?: string;
};

export function Mascot({ size, holding, pose = "stand", className }: Props) {
  const ref = useRef<SVGSVGElement>(null);
  const [visible, setVisible] = useState(true);
  const [allegro, setAllegro] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!allegro) return;
    const t = setTimeout(() => setAllegro(false), 2000);
    return () => clearTimeout(t);
  }, [allegro]);

  const state = [styles.mascot, visible ? "" : styles.paused, allegro ? styles.allegro : "", className ?? ""].join(" ");

  return (
    <svg
      ref={ref}
      className={state}
      width={(size * 160) / 220}
      height={size}
      viewBox="0 0 160 220"
      role="img"
      aria-label="Tempo, the Metronome mascot"
      onPointerDown={() => setAllegro(true)}
    >
      <defs>
        <linearGradient id="tempo-wood" x1="0" x2="1">
          <stop offset="0" stopColor="#5C3D24" />
          <stop offset="0.5" stopColor="#7A5534" />
          <stop offset="1" stopColor="#5C3D24" />
        </linearGradient>
        <linearGradient id="tempo-brass" x1="0" x2="1">
          <stop offset="0" stopColor="#E2C27E" />
          <stop offset="0.5" stopColor="#C9A45A" />
          <stop offset="1" stopColor="#A07931" />
        </linearGradient>
        <filter id="tempo-blur"><feGaussianBlur stdDeviation="3" /></filter>
      </defs>
      <ellipse cx="80" cy="212" rx="62" ry="6" fill="rgba(31,39,27,.22)" filter="url(#tempo-blur)" />
      <g fill="none" stroke="#1C1A17" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M62 202 L60 214 L52 214" />
        <path d="M98 202 L100 214 L108 214" />
        <path d="M33 150 Q16 160 12 176" />
        {pose === "wave" ? (
          <path className={styles.wave} d="M127 148 Q144 136 146 116" />
        ) : (
          <path d="M127 150 Q144 158 146 140" />
        )}
      </g>
      {holding === "phone" && (
        <g transform="translate(138 112) rotate(18)">
          <rect x="0" y="0" width="10" height="34" rx="5" fill="#1C1A17" />
          <rect x="-3" y="-3" width="16" height="9" rx="4" fill="url(#tempo-brass)" />
          <rect x="-3" y="28" width="16" height="9" rx="4" fill="url(#tempo-brass)" />
        </g>
      )}
      <path d="M58 34 L102 34 L140 196 L20 196 Z" fill="url(#tempo-wood)" />
      <path d="M102 34 L106 36 L144 194 L140 196 Z" fill="#4E3420" />
      <path d="M64 60 L96 60 L120 170 L40 170 Z" fill="#F5E9D3" />
      <g stroke="#A07931" strokeWidth="1.4" strokeLinecap="round">
        {[70, 80, 90, 100, 110, 120, 130, 140, 150].map((y) => (
          <line key={y} x1={y % 20 === 10 ? 72 : 74} x2={y % 20 === 10 ? 88 : 86} y1={y} y2={y} />
        ))}
      </g>
      <circle cx="80" cy="28" r="6" fill="url(#tempo-brass)" />
      <rect x="14" y="192" width="132" height="12" rx="4" fill="#4E3420" />
      <g className={styles.pendulum}>
        <rect x="78.5" y="46" width="3" height="132" rx="1.5" fill="url(#tempo-brass)" />
        <path d="M72 84 L88 84 L85 96 L75 96 Z" fill="url(#tempo-brass)" />
        <circle cx="80" cy="176" r="4" fill="#A07931" />
      </g>
      <g className={styles.eyes}>
        <ellipse cx="62" cy="130" rx="6" ry="8" fill="#1C1A17" />
        <ellipse cx="98" cy="130" rx="6" ry="8" fill="#1C1A17" />
        <circle cx="60.5" cy="127.5" r="1.8" fill="#fff" />
        <circle cx="96.5" cy="127.5" r="1.8" fill="#fff" />
      </g>
      <circle cx="54" cy="146" r="5" fill="#DFA98A" opacity="0.35" />
      <circle cx="106" cy="146" r="5" fill="#DFA98A" opacity="0.35" />
      <path d="M71 146 Q80 153 89 146" fill="none" stroke="#1C1A17" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}
