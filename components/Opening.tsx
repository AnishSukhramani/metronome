"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Opening.module.css";

/* Phones only: the first screen melts away from the bottom up, and the second one is already in place behind it.
   Neither of them slides. The scroll only moves the soft edge between them. After that the page scrolls as usual.
   On wider screens, or with reduced motion, the two simply follow each other. */
const PHONE = "(max-width: 767px) and (orientation: portrait) and (prefers-reduced-motion: no-preference)";
const HEADER = 56;

export function Opening({ first, second }: { first: React.ReactNode; second: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const lift = useRef<HTMLDivElement>(null);
  const hold = useRef<HTMLDivElement>(null);
  const mist = useRef<HTMLDivElement>(null);
  const under = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const phone = window.matchMedia(PHONE);
    const update = () => {
      // switching changes the page's length: keep whatever is on screen where it is
      const mark = window.scrollY > window.innerHeight ? document.getElementById("how") : null;
      const before = mark?.getBoundingClientRect().top ?? 0;
      setOn(phone.matches);
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (mark) window.scrollBy({ top: mark.getBoundingClientRect().top - before, behavior: "instant" });
      }));
    };
    update();
    phone.addEventListener("change", update);
    return () => phone.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const box = root.current, sheet = lift.current, page = hold.current, haze = mist.current, next = under.current;
    if (!on || !box || !sheet || !page || !haze || !next) return;
    let start = 0, run = 1, soft = 0, screen = 0;
    let frame = 0, timer = 0, touching = false, covered = true;
    let last = window.scrollY, down = true;

    const measure = () => {
      box.style.setProperty("--first", `${page.offsetHeight}px`);
      run = parseFloat(getComputedStyle(next, "::after").height);
      soft = parseFloat(getComputedStyle(sheet).paddingBottom);
      screen = parseFloat(getComputedStyle(box, "::before").height); // the tall screen, once the browser's own bars have shrunk
      start = next.getBoundingClientRect().top + window.scrollY;
      draw();
    };
    const draw = () => {
      let p = Math.min(1, Math.max(0, (window.scrollY - start) / run));
      if (p > 0.997) p = 1; // scroll positions are rounded to whole pixels
      const up = Math.round(p * (screen - HEADER + soft));
      sheet.style.transform = haze.style.transform = up ? `translate3d(0, ${-up}px, 0)` : "";
      page.style.transform = up ? `translate3d(0, ${up}px, 0)` : "";
      box.dataset.stage = p <= 0 ? "first" : p >= 1 ? "second" : p < 0.4 ? "leaving" : "arriving";
      const nowCovered = p < 0.5;
      if (nowCovered && !covered) next.firstElementChild?.dispatchEvent(new Event("covered"));
      covered = nowCovered;
    };

    // never rest halfway: finish the change, or line the second screen up again after a small scroll
    const settle = () => {
      if (touching) return;
      const y = window.scrollY, end = start + run;
      const p = (y - start) / run;
      if (p > 0.01 && p < 0.995) window.scrollTo({ top: Math.round(p < (down ? 0.22 : 0.78) ? start : end), behavior: "smooth" });
      else if (y > end + 1 && y < end + screen * 0.2) window.scrollTo({ top: Math.round(end), behavior: "smooth" });
    };
    const scrolled = () => {
      const y = window.scrollY;
      if (y !== last) down = y > last;
      last = y;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
      window.clearTimeout(timer);
      timer = window.setTimeout(settle, 150);
    };
    const press = () => { touching = true; window.clearTimeout(timer); };
    const release = (e: TouchEvent) => {
      if (e.touches.length) return;
      touching = false;
      window.clearTimeout(timer);
      timer = window.setTimeout(settle, 150);
    };

    measure();
    const size = new ResizeObserver(measure);
    size.observe(page);
    size.observe(next);
    window.addEventListener("scroll", scrolled, { passive: true });
    window.addEventListener("touchstart", press, { passive: true });
    window.addEventListener("touchend", release, { passive: true });
    window.addEventListener("touchcancel", release, { passive: true });
    return () => {
      size.disconnect();
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.removeEventListener("scroll", scrolled);
      window.removeEventListener("touchstart", press);
      window.removeEventListener("touchend", release);
      window.removeEventListener("touchcancel", release);
      sheet.style.transform = haze.style.transform = page.style.transform = "";
      delete box.dataset.stage;
    };
  }, [on]);

  return (
    <div ref={root} className={on ? styles.on : undefined}>
      <div className={styles.first}>
        <div className={styles.pin}>
          <div ref={lift} className={styles.lift}>
            <div ref={hold} className={styles.hold}>{first}</div>
          </div>
          <div ref={mist} className={styles.mist} aria-hidden="true" />
        </div>
      </div>
      <div ref={under} className={styles.second}>{second}</div>
    </div>
  );
}
