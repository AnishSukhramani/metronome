"use client";

import { useEffect, useState } from "react";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";
import { Wordmark } from "./Wordmark";
import styles from "./Header.module.css";

export function Header({ showPricing }: { showPricing: boolean }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <a href="#top" className={styles.logo} aria-label="Metronome, back to top">
        <Wordmark />
      </a>
      <nav className={styles.nav} aria-label="Sections">
        <a href="#how">How it works</a>
        <a href="#build">What we build</a>
        {showPricing && <a href="#pricing">Pricing</a>}
        <a href="#team">Team</a>
      </nav>
      <a className={styles.cta} href={whatsappLink} target="_blank" rel="noopener">
        <WhatsAppIcon />
        <span className={styles.long}>Book a free demo</span>
        <span className={styles.short}>WhatsApp</span>
      </a>
    </header>
  );
}
