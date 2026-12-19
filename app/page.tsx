import { CallWindow } from "@/components/CallWindow";
import { DashboardWindow, NotifyWindow, TodayWindow } from "@/components/DashboardWindow";
import { Header } from "@/components/Header";
import { BellIcon, CallbackIcon, ChatIcon, MailIcon, PhoneIcon, StarIcon, WhatsAppIcon } from "@/components/icons";
import { MobileBar } from "@/components/MobileBar";
import { PaintedPanel } from "@/components/PaintedPanel";
import { SignatureAnish, SignatureShrey } from "@/components/Signature";
import { Wordmark } from "@/components/Wordmark";
import { site, telLink, whatsappLink } from "@/lib/site";
import s from "./page.module.css";

const stats = [
  { value: "₹15–25k", text: "Monthly salary of one front-desk caller, before training, leave and turnover." },
  { value: "70–85%", text: "Of business calls are routine: prices, timings and bookings." },
  { value: "24×7", text: "Answered, with no night shift or overtime to pay for." },
];

const steps = [
  { title: "We sit with you.", text: "An hour at your shop or clinic. We learn your services, prices, timings and the calls that eat your day." },
  { title: "We set it up.", text: "Metronome learns your business and takes calls on your number when you're busy or closed. No new phone, no app to learn." },
  { title: "You stay in control.", text: "Every call, booking and follow-up lands on your dashboard, with a summary on WhatsApp." },
];

const services = [
  { Icon: BellIcon, title: "Reminders", text: "Appointment, payment and EMI reminders by call or WhatsApp." },
  { Icon: ChatIcon, title: "WhatsApp replies", text: "Prices, timings and directions, answered at any hour." },
  { Icon: CallbackIcon, title: "Missed-enquiry callbacks", text: "Calls back every enquiry you couldn't take." },
  { Icon: StarIcon, title: "Review requests", text: "Asks happy customers for a Google review." },
];

const wave = [6, 10, 16, 9, 22, 30, 18, 12, 26, 38, 28, 16, 10, 20, 34, 44, 30, 18, 12, 24, 36, 26, 14, 8, 18, 28, 20, 12, 8, 14, 22, 16, 10, 6, 12, 8];

function Accent({ children, tone = "gold" }: { children: React.ReactNode; tone?: "gold" | "green" | "bronze" }) {
  return <p className={`${s.accent} ${s[tone]}`}><span />{children}<span /></p>;
}

const waLink = (phone: string) => `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(site.whatsapp.text)}`;

export default function Home() {
  const pricing = site.pricing;
  const secondary = site.demoUrl
    ? { href: site.demoUrl, label: "Try the live demo" }
    : { href: "#how", label: "See how it works" };

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header showPricing={Boolean(pricing)} />
      <main id="main">
        <section id="top" className={s.hero}>
          <div className={s.intro}>
            <Accent tone="bronze">AI for local businesses</Accent>
            <h1 className={s.h1}>Never miss a beat.</h1>
            <p className={s.lead}>
              Metronome answers every business call in Gujarati, Hindi and English, books the customer in and sends you
              the details. The phone is just where we start.
            </p>
            <div id="hero-actions" className={s.actions}>
              <a className={s.primary} href={whatsappLink} target="_blank" rel="noopener"><WhatsAppIcon />Book a free demo</a>
              <a className={`${s.secondary} ${s.onSandButton}`} href={secondary.href}>{secondary.label}</a>
            </div>
          </div>
        </section>
        <div className={s.stage}>
          <PaintedPanel name="meadow" priority className={s.heroPanel}>
            <div className={s.callSlot}><CallWindow /></div>
            <div className={s.todaySlot}><TodayWindow /></div>
            <div className={s.notifySlot}><NotifyWindow /></div>
          </PaintedPanel>
          <p className="sr-only">
            Example: a caller asks in Gujarati for a haircut slot tomorrow evening, Metronome books 5:30 pm, confirms on WhatsApp and tells the owner.
          </p>
        </div>

        <section className={s.section}>
          <div className={s.intro}>
            <Accent>The cost of a missed call</Accent>
            <h2 className={s.h2}>Your phone line is your costliest front desk.</h2>
          </div>
          <dl className={`${s.grid} ${s.stats}`}>
            {stats.map((st) => (
              <div key={st.value} className={s.stat}>
                <dt>{st.value}</dt>
                <dd>{st.text}</dd>
              </div>
            ))}
          </dl>
          <p className={s.footnote}>Indicative India benchmarks, 2026. Your numbers depend on your call volume.</p>
        </section>

        <section id="how" className={`canvas-band ${s.section}`}>
          <div className={s.intro}>
            <Accent tone="green">How it works</Accent>
            <h2 className={`${s.h2} ${s.onGreen}`}>Built around how you already work.</h2>
          </div>
          <ol className={`${s.grid} ${s.steps}`}>
            {steps.map((step, i) => (
              <li key={step.title} className={s.step}>
                <span className={s.stepNo}>{i + 1}</span>
                <h3 className={s.h3}>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="demo" className={s.section}>
          <div className={s.intro}>
            <Accent>Every call, on the record</Accent>
            <h2 className={s.h2}>See every call. Read every word.</h2>
            <p className={s.lead}>
              A summary, the full conversation and the booking for every call, so nothing slips while you&apos;re with a customer.
            </p>
          </div>
          <PaintedPanel name="lake" className={s.demoPanel}>
            <div className={s.dashSlot}><DashboardWindow /></div>
          </PaintedPanel>
        </section>

        <section id="build" className={`${s.section} ${s.ivory}`}>
          <div className={s.intro}>
            <Accent>Voice is the front door</Accent>
            <h2 className={s.h2}>The phone is where we start.</h2>
            <p className={s.lead}>
              Once your calls are handled, we look for the next thing costing you time or money, and build AI for that.
            </p>
          </div>
          <ul className={`${s.grid} ${s.bento}`}>
            <li className={`${s.service} ${s.featured}`}>
              <div className={s.featuredText}>
                <span className={s.tagLive}>Live</span>
                <h3 className={s.featuredTitle}>AI receptionist</h3>
                <p>Answers, books and reschedules in Gujarati, Hindi and English, day and night, on your own number.</p>
              </div>
              <svg className={s.wave} viewBox={`0 0 ${wave.length * 10} 48`} aria-hidden>
                {wave.map((h, i) => (
                  <rect key={i} x={i * 10 + 3} y={24 - h / 2} width="4" height={h} rx="2" />
                ))}
              </svg>
            </li>
            {services.map(({ Icon, title, text }) => (
              <li key={title} className={s.service}>
                <Icon className={s.serviceIcon} />
                <h3 className={s.h3}>{title}</h3>
                <p>{text}</p>
                <span className={s.tag}>On request</span>
              </li>
            ))}
            <li className={`canvas-band ${s.service} ${s.ask}`}>
              <div>
                <h3 className={`${s.h3} ${s.onGreen}`}>Something else slowing you down?</h3>
                <p>Tell us about it. If AI can fix it, we&apos;ll build it.</p>
              </div>
              <a className={s.primaryCream} href={whatsappLink} target="_blank" rel="noopener"><WhatsAppIcon />Talk to us</a>
            </li>
          </ul>
        </section>

        {pricing && (
          <section id="pricing" className={`canvas-band ${s.section}`}>
            <div className={s.intro}>
              <Accent tone="green">Pricing</Accent>
              <h2 className={`${s.h2} ${s.onGreen}`}>Less than a part-time receptionist.</h2>
            </div>
            <div className={`${s.grid} ${s.plans}`}>
              {pricing.plans.map((p) => (
                <div key={p.name} className={s.plan}>
                  <h3 className={s.h3}>{p.name}</h3>
                  <p className={s.price}>₹{p.price.toLocaleString("en-IN")}<small> a month</small></p>
                  <p>{p.minutes.toLocaleString("en-IN")} minutes. About ₹{Math.round(p.price / 30)} a day.</p>
                </div>
              ))}
            </div>
            <p className={`${s.footnote} ${s.onGreenMuted}`}>{pricing.note}</p>
          </section>
        )}

        <section id="team" className={`${s.section} ${s.sand}`}>
          <div className={s.intro}>
            <Accent tone="bronze">Who you&apos;ll work with</Accent>
            <h2 className={`${s.h2} ${s.onSand}`}>Two people, one call away.</h2>
            <p className={`${s.lead} ${s.onSand}`}>We&apos;re based in Vadodara. We visit, we set it up, and we pick up when you call.</p>
          </div>
          <div className={`${s.grid} ${s.team}`}>
            {site.people.map((p, i) => (
              <div key={p.name} className={s.person}>
                {i === 0 ? <SignatureAnish className={s.signature} /> : <SignatureShrey className={s.signature} />}
                <p className={s.personName}>{p.name}</p>
                <p className={s.personMeta}>{p.phone}</p>
                {p.email && <a className={s.personMail} href={`mailto:${p.email}`}><MailIcon />{p.email}</a>}
                {p.bio && <p className={s.personMeta}>{p.bio}</p>}
                <div className={s.personActions}>
                  <a className={s.pillOutline} href={telLink(p.phone)}><PhoneIcon />Call</a>
                  <a className={s.pillGreen} href={waLink(p.phone)} target="_blank" rel="noopener"><WhatsAppIcon />WhatsApp</a>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="final" className={`canvas-band ${s.final}`}>
          <h2 className={`${s.h2} ${s.onGreen}`}>Let it ring. Metronome&apos;s got it.</h2>
          <div className={s.actions}>
            <a className={s.primaryCream} href={whatsappLink} target="_blank" rel="noopener"><WhatsAppIcon />Book a free demo</a>
            <a className={s.secondaryCream} href={telLink(site.people[0].phone)}><PhoneIcon />Call {site.people[0].phone}</a>
          </div>
          <footer className={s.footer}>
            <Wordmark className={s.footerMark} />
            <Accent tone="green">{site.tagline}</Accent>
            <p>{site.city}</p>
            <p className={s.footerLinks}>
              {site.people.map((p) => (
                <a key={p.phone} href={telLink(p.phone)}>{p.name.split(" ")[0]}: {p.phone}</a>
              ))}
              <a href={`mailto:${site.people[0].email}`}>{site.people[0].email}</a>
            </p>
            <p className={s.copy}>© 2026 Metronome</p>
          </footer>
        </section>
      </main>
      <MobileBar />
    </>
  );
}
