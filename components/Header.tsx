import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";
import { Wordmark } from "./Wordmark";
import styles from "./Header.module.css";

export function Header({ showPricing }: { showPricing: boolean }) {
  return (
    <header className={styles.header}>
      <a href="#top" className={styles.logo} aria-label="Metronome, back to top">
        <Wordmark />
      </a>
      <nav className={styles.nav} aria-label="Sections">
        <a href="#how">How it works</a>
        <a href="#build">What we build</a>
        {showPricing && <a href="#pricing">Pricing</a>}
        <a href="#team">Team</a>
      </nav>
      <a className={`raised raised-small ${styles.cta}`} href={whatsappLink} target="_blank" rel="noopener">
        <WhatsAppIcon />
        <span className={styles.long}>Book a free demo</span>
        <span className={styles.short}>WhatsApp</span>
      </a>
    </header>
  );
}
