"use client";

import { useEffect, useState } from "react";
import { site, telLink, whatsappLink } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon } from "./icons";
import styles from "./MobileBar.module.css";

export function MobileBar() {
  const [past, setPast] = useState(false);
  const [atEnd, setAtEnd] = useState(false);
  const [atCalls, setAtCalls] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero-actions");
    const end = document.getElementById("final");
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) setPast(!e.isIntersecting && e.boundingClientRect.top < 0);
        if (e.target === end) setAtEnd(e.isIntersecting);
      }
    });
    if (hero) io.observe(hero);
    if (end) io.observe(end);
    // the sample calls need the whole screen on a phone
    const calls = document.getElementById("listen");
    const middle = new IntersectionObserver(([e]) => setAtCalls(e.isIntersecting), { rootMargin: "-45% 0px -45% 0px" });
    if (calls) middle.observe(calls);
    return () => { io.disconnect(); middle.disconnect(); };
  }, []);

  const show = past && !atEnd && !atCalls;

  return (
    <div className={`${styles.bar} ${show ? styles.show : ""}`} aria-hidden={!show}>
      <a className={`raised raised-small ${styles.primary}`} href={whatsappLink} target="_blank" rel="noopener" tabIndex={show ? 0 : -1}>
        <WhatsAppIcon />WhatsApp
      </a>
      <a className={`soft soft-small ${styles.secondary}`} href={telLink(site.people[0].phone)} tabIndex={show ? 0 : -1}>
        <PhoneIcon />Call
      </a>
    </div>
  );
}
