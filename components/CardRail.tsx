"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronIcon } from "./icons";
import styles from "./CardRail.module.css";

type Props = {
  label: string;
  tone: "green" | "sand";
  ordered?: boolean;
  fitsDesktop?: boolean;
  note?: string;
  children: React.ReactNode;
};

export function CardRail({ label, tone, ordered, fitsDesktop, note, children }: Props) {
  const track = useRef<HTMLElement | null>(null);
  const goal = useRef<number | null>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      const start = el.scrollLeft < 8;
      const end = el.scrollLeft + el.clientWidth > el.scrollWidth - 8;
      setEdge((e) => (e.start === start && e.end === end ? e : { start, end }));
    };
    const release = () => { goal.current = null; };
    const resize = new ResizeObserver(update);
    resize.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    el.addEventListener("scrollend", release);
    el.addEventListener("pointerdown", release);
    return () => {
      resize.disconnect();
      el.removeEventListener("scroll", update);
      el.removeEventListener("scrollend", release);
      el.removeEventListener("pointerdown", release);
    };
  }, []);

  const move = (by: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const cards = Array.from(el.children) as HTMLElement[];
    const stops = cards.map((c) => c.offsetLeft - cards[0].offsetLeft);
    const nearest = stops.reduce((best, x, i) => (Math.abs(x - el.scrollLeft) < Math.abs(stops[best] - el.scrollLeft) ? i : best), 0);
    const next = Math.min(Math.max((goal.current ?? nearest) + by, 0), cards.length - 1);
    goal.current = next;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: stops[next], behavior: still ? "instant" : "smooth" });
  };

  const Track = ordered ? "ol" : "ul";
  const allVisible = edge.start && edge.end;
  const softClass = tone === "green" ? "soft soft-small soft-green" : "soft soft-small";

  return (
    <div className={`${styles.rail} ${styles[tone]} ${fitsDesktop ? styles.fits : ""}`}>
      <Track ref={(el: HTMLElement | null) => { track.current = el; }} className={styles.track} aria-label={label} tabIndex={allVisible ? undefined : 0}>
        {children}
      </Track>
      <div className={styles.foot}>
        {note && <p className={styles.note}>{note}</p>}
        <div className={styles.arrows} hidden={allVisible}>
          <button type="button" className={softClass} aria-label={`Previous: ${label}`} disabled={edge.start} onClick={() => move(-1)}><ChevronIcon className={styles.back} /></button>
          <button type="button" className={softClass} aria-label={`Next: ${label}`} disabled={edge.end} onClick={() => move(1)}><ChevronIcon /></button>
        </div>
      </div>
    </div>
  );
}
