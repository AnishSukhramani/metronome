"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { CheckIcon } from "./icons";
import styles from "./windows.module.css";

const script = [
  { who: "agent", gu: "નમસ્તે, Glow Studio. શું\u00a0મદદ\u00a0કરું?", en: "Hello, Glow Studio. How can I help?" },
  { who: "caller", gu: "કાલે સાંજે haircut માટે slot\u00a0છે?", en: "Any haircut slot tomorrow evening?" },
  { who: "agent", gu: "હા, સાડા પાંચ વાગ્યે free\u00a0છે. Book\u00a0કરી\u00a0દઉં?", en: "Yes, 5:30 is free. Shall I book it?" },
  { who: "caller", gu: "હા, પ્લીઝ. રમેશ પટેલ.", en: "Yes please. Ramesh Patel." },
  { who: "event", gu: "", en: "Booked: Haircut, Sat 5:30 pm" },
  { who: "event", gu: "", en: "WhatsApp confirmation sent" },
] as const;

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function CallWindow() {
  const ref = useRef<HTMLDivElement>(null);
  const thread = useRef<HTMLDivElement>(null);
  const height = useRef(0);
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [seconds, setSeconds] = useState(38);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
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
    const after = (ms: number, run: () => void) => {
      const t = setTimeout(run, ms);
      return () => clearTimeout(t);
    };
    if (leaving) return after(450, () => { setLeaving(false); setShown(0); setSeconds(38); });
    if (shown >= script.length) return after(5500, () => setLeaving(true));
    const next = script[shown];
    const add = () => { setTyping(false); setShown((n) => n + 1); };
    if (next.who === "event") return after(shown === script.length - 1 ? 1100 : 900, add);
    if (!typing) return after(shown === 0 ? 500 : 900, () => setTyping(true));
    return after(next.who === "agent" ? 1100 : 1300, add);
  }, [active, shown, typing, leaving]);

  useIsoLayoutEffect(() => {
    const el = thread.current;
    if (!el) return;
    const grown = el.offsetHeight - height.current;
    height.current = el.offsetHeight;
    if (!active || grown <= 0) return;
    el.animate([{ transform: `translateY(${grown}px)` }, { transform: "none" }], { duration: 420, easing: "cubic-bezier(0.22, 0.9, 0.3, 1)" });
  }, [shown, typing, active]);

  const clock = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  const writer = typing && shown < script.length ? script[shown].who : null;

  return (
    <div ref={ref} className={`${styles.window} ${styles.call}`} data-sent={shown === script.length && !leaving} aria-hidden>
      <div className={styles.bar}>
        <span className={styles.dots}><i /><i /><i /></span>
        <span className={styles.title}>Glow Studio Salon</span>
        <span className={styles.live}><b />Live {clock}</span>
      </div>
      <div className={styles.body}>
        <div ref={thread} className={`${styles.thread} ${leaving ? styles.leaving : ""}`}>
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
          {writer && <div key="typing" className={`${styles.bubble} ${styles[writer]} ${styles.typing}`}><i /><i /><i /></div>}
        </div>
      </div>
    </div>
  );
}
