import { CheckIcon, WhatsAppIcon } from "./icons";
import styles from "./windows.module.css";

const calls = [
  { name: "Ramesh Patel", what: "Haircut, Sat 5:30 pm", tag: "Booked", time: "10:42 am" },
  { name: "Neha Shah", what: "Facial, Sat 12:30 pm", tag: "Booked", time: "12:15 pm" },
  { name: "Caller", what: "Asked about keratin", tag: "Call back", time: "3:03 pm" },
  { name: "Kinjal", what: "Manicure, 11 am", tag: "Booked", time: "9:40 pm" },
];

export function DashboardWindow() {
  return (
    <div className={`${styles.window} ${styles.dash}`} aria-hidden>
      <div className={styles.bar}>
        <span className={styles.dots}><i /><i /><i /></span>
        <span className={styles.title}>Calls today</span>
        <span className={styles.count}>4 calls</span>
      </div>
      <div className={styles.dashBody}>
        <ul className={styles.list}>
          {calls.map((c, i) => (
            <li key={c.name} className={i === 0 ? styles.on : ""}>
              <span className={styles.time}>{c.time}</span>
              <span className={styles.who}><b>{c.name}</b>{c.what}</span>
              <span className={c.tag === "Booked" ? styles.booked : styles.callback}>{c.tag}</span>
            </li>
          ))}
        </ul>
        <div className={styles.detail}>
          <p className={styles.detailName}>Ramesh Patel</p>
          <p className={styles.detailMeta}>Today, 10:42 am · Gujarati · 1m 12s</p>
          <p className={styles.summary}>Ramesh wanted a haircut tomorrow evening. Booked for 5:30 pm and sent a WhatsApp confirmation.</p>
          <div className={styles.bookingCard}>
            <b>Haircut</b>
            <span>Sat, 5:30 pm</span>
            <span className={styles.paid}><CheckIcon />WhatsApp sent</span>
          </div>
          <div className={`${styles.bubble} ${styles.caller}`}><span className="gu">કાલે સાંજે haircut માટે slot છે?</span></div>
          <div className={`${styles.bubble} ${styles.agent}`}><span className="gu">હા, સાડા પાંચ વાગ્યે free છે.</span></div>
        </div>
      </div>
    </div>
  );
}

export function TodayWindow() {
  const rows = [["Calls answered", "24"], ["Booked", "9"], ["After hours", "6"], ["Missed", "0"]];
  return (
    <div className={`${styles.window} ${styles.today}`} aria-hidden>
      <div className={styles.bar}>
        <span className={styles.dots}><i /><i /><i /></span>
        <span className={styles.title}>Today</span>
        <span className={styles.count}>Sample day</span>
      </div>
      <dl className={styles.stats}>
        {rows.map(([k, v]) => (
          <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>
    </div>
  );
}

export function NotifyWindow() {
  return (
    <div className={`${styles.window} ${styles.notify}`} aria-hidden>
      <div className={styles.notifyHead}>
        <span className={styles.appIcon}><WhatsAppIcon /></span>
        <span>WhatsApp</span>
        <span className={styles.now}>now</span>
      </div>
      <p className={styles.notifyTitle}>Metronome</p>
      <p className={styles.notifyText}>New booking: Ramesh Patel, haircut, Sat 5:30 pm. The customer has their confirmation.</p>
    </div>
  );
}
