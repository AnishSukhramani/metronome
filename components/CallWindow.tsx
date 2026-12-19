"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon } from "./icons";
import styles from "./windows.module.css";

const script = [
  { who: "caller", gu: "કાલે સાંજે haircut માટે slot છે?", en: "Any haircut slot tomorrow evening?" },
  { who: "agent", gu: "હા, સાડા પાંચ વાગ્યે free છે. Book કરી દઉં?", en: "Yes, 5:30 is free. Shall I book it?" },
  { who: "caller", gu: "હા, પ્લીઝ. રમેશ પટેલ.", en: "Yes please. Ramesh Patel." },
  { who: "event", gu: "", en: "Booked: Haircut, Sat 5:30 pm" },
  { who: "event", gu: "", en: "WhatsApp confirmation sent" },
] as const;

export function CallWindow() {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(false);
  const [seconds, setSeconds] = useState(38);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(script.length);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!active) return;
    const tick = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(tick);
  }, [active]);

  useEffect(() => {
    if (!active) return;
    if (shown >= script.length) {
      const t = setTimeout(() => { setShown(0); setSeconds(38); }, 5000);
      return () => clearTimeout(t);
    }
    const next = script[shown];
    if (next.who === "agent" && !typing) {
      const t = setTimeout(() => setTyping(true), 500);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => { setTyping(false); setShown((n) => n + 1); }, shown === 0 ? 700 : next.who === "agent" ? 900 : 1500);
    return () => clearTimeout(t);
  }, [active, shown, typing]);

  const clock = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

  return (
    <div ref={ref} className={`${styles.window} ${styles.call}`} aria-hidden>
      <div className={styles.bar}>
        <span className={styles.dots}><i /><i /><i /></span>
        <span className={styles.title}>Glow Studio Salon</span>
        <span className={styles.live}><b />Live call {clock}</span>
      </div>
      <div className={styles.body}>
        {script.slice(0, shown).map((line, i) =>
          line.who === "event" ? (
            <div key={i} className={styles.event}><CheckIcon />{line.en}</div>
          ) : (
            <div key={i} className={`${styles.bubble} ${styles[line.who]}`}>
              <span className="gu">{line.gu}</span>
              <small>{line.en}</small>
            </div>
          ),
        )}
        {typing && <div className={`${styles.bubble} ${styles.agent} ${styles.typing}`}><i /><i /><i /></div>}
      </div>
    </div>
  );
}
