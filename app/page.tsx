import { CallWindow } from "@/components/CallWindow";
import { CardRail } from "@/components/CardRail";
import { DashboardWindow, NotifyWindow, TodayWindow } from "@/components/DashboardWindow";
import { Header } from "@/components/Header";
import { MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { MobileBar } from "@/components/MobileBar";
import { Opening } from "@/components/Opening";
import { PaintedPanel } from "@/components/PaintedPanel";
import { SampleCalls } from "@/components/SampleCalls";
import { SignatureAnish, SignatureShrey } from "@/components/Signature";
import { Wordmark } from "@/components/Wordmark";
import { site, telLink, whatsappLink } from "@/lib/site";
import s from "./page.module.css";

const stats = [
  { value: "₹15–25k", title: "Monthly salary of one front-desk caller.", text: "Before training, leave and turnover." },
  { value: "70–85%", title: "Business calls that are routine.", text: "Prices, timings and bookings." },
  { value: "24×7", title: "Every call answered.", text: "With no night shift or overtime to pay for." },
];

const steps = [
  { title: "We sit with you.", text: "An hour at your shop or clinic. We learn your services, prices, timings and the calls that eat your day." },
  { title: "We set it up.", text: "Metronome learns your business and takes calls on your number when you’re busy or closed. No new phone, no app to learn." },
  { title: "You stay in control.", text: "Every call, booking and follow-up lands on your dashboard, with a summary on WhatsApp." },
];

const services = [
  { title: "Reminders", text: "Appointment, payment and EMI reminders by call or WhatsApp." },
  { title: "WhatsApp replies", text: "Prices, timings and directions, answered at any hour." },
  { title: "Missed-enquiry callbacks", text: "Calls back every enquiry you couldn’t take." },
  { title: "Review requests", text: "Asks happy customers for a Google review." },
];

const wave = [6, 10, 16, 9, 22, 30, 18, 12, 26, 38, 28, 16, 10, 20, 34, 44, 30, 18, 12, 24, 36, 26, 14, 8, 18, 28, 20, 12, 8, 14, 22, 16, 10, 6, 12, 8];

function Accent({ children, tone = "gold" }: { children: React.ReactNode; tone?: "gold" | "green" | "bronze" }) {
  return <p className={`${s.accent} ${s[tone]}`}>{children}</p>;
}

const waLink = (phone: string) => `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(site.whatsapp.text)}`;

export default function Home() {
  const pricing = site.pricing;
  const secondary = site.demoUrl
    ? { href: site.demoUrl, label: "Try the live demo" }
    : { href: "#how", label: "See how it works" };

  const opening = (
    <>
      <section id="top" className={s.hero}>
        <div className={s.intro}>
          <Accent tone="bronze">AI for local businesses</Accent>
          <h1>Never miss a beat.</h1>
          <p className={s.lead}>
            Metronome answers every business call in Gujarati, Hindi and English, books the customer in and sends you
            the details. The phone is just where we start.
          </p>
          <div id="hero-actions" className={s.actions}>
            <a className={`raised ${s.primary}`} href={whatsappLink} target="_blank" rel="noopener"><WhatsAppIcon />Book a free demo</a>
            <a className={`soft ${s.secondary}`} href={secondary.href}>{secondary.label}</a>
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
    </>
  );
  const sampleCalls = (
    <SampleCalls
      heading={
        <>
          <Accent tone="bronze">Sample calls</Accent>
          <h2>Hear Metronome answer.</h2>
        </>
      }
    />
  );

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header showPricing={Boolean(pricing)} />
      <main id="main">
        {site.sampleCalls ? <Opening first={opening} second={sampleCalls} /> : opening}
        <div className={s.sand}>
        <section className={s.railSection}>
          <div className={s.head}>
            <Accent tone="bronze">The cost of a missed call</Accent>
            <h2>Your phone line is your costliest front desk.</h2>
          </div>
          <CardRail label="The cost of a missed call" tone="sand" fitsDesktop note="Indicative India benchmarks, 2026. Your numbers depend on your call volume.">
            {stats.map((st) => (
              <li key={st.value} className={`dish ${s.card} ${s.stat}`}>
                <p className={s.figure}>{st.value}</p>
                <h3>{st.title}</h3>
                <p>{st.text}</p>
              </li>
            ))}
          </CardRail>
        </section>
        </div>

        <section id="how" className={`canvas-band ${s.railSection}`}>
          <div className={s.head}>
            <Accent tone="green">How it works</Accent>
            <h2 className={s.onGreen}>Built around how you already work.</h2>
          </div>
          <CardRail label="How it works" tone="green" ordered fitsDesktop>
            {steps.map((step, i) => (
              <li key={step.title} className={`dish dish-green ${s.card} ${s.step}`}>
                <p className={s.figure} aria-hidden>{i + 1}</p>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </CardRail>
        </section>

        <section id="demo" className={s.section}>
          <div className={s.intro}>
            <Accent>Every call, on the record</Accent>
            <h2>See every call. Read every word.</h2>
            <p className={s.lead}>
              A summary, the full conversation and the booking for every call, so nothing slips while you’re with a customer.
            </p>
          </div>
          <PaintedPanel name="lake" className={s.demoPanel}>
            <div className={s.dashSlot}><DashboardWindow /></div>
          </PaintedPanel>
        </section>

        <section id="build" className={`${s.railSection} ${s.sand}`}>
          <div className={s.head}>
            <Accent tone="bronze">Voice is the front door</Accent>
            <h2>The phone is where we start.</h2>
            <p className={`${s.lead} ${s.onSand}`}>
              Once your calls are handled, we look for the next thing costing you time or money, and build AI for that.
            </p>
          </div>
          <CardRail label="What we build" tone="sand">
            <li className={`dish ${s.card} ${s.service}`}>
              <h3>AI receptionist</h3>
              <p>Answers, books and reschedules in Gujarati, Hindi and English, day and night, on your own number.</p>
              <svg className={s.wave} viewBox={`0 0 ${wave.length * 10} 48`} aria-hidden>
                {wave.map((h, i) => (
                  <rect key={i} x={i * 10 + 3} y={24 - h / 2} width="4" height={h} rx="2" />
                ))}
              </svg>
              <span className={s.tagLive}>Live</span>
            </li>
            {services.map(({ title, text }) => (
              <li key={title} className={`dish ${s.card} ${s.service}`}>
                <h3>{title}</h3>
                <p>{text}</p>
                <span className={s.tag}>On request</span>
              </li>
            ))}
            <li className={`dish ${s.card} ${s.ask}`}>
              <h3>Something else slowing you down?</h3>
              <p>Tell us about it. If AI can fix it, we’ll build it.</p>
              <a className={`raised ${s.primary}`} href={whatsappLink} target="_blank" rel="noopener"><WhatsAppIcon />Talk to us</a>
            </li>
          </CardRail>
        </section>

        {pricing && (
          <section id="pricing" className={`canvas-band ${s.section}`}>
            <div className={s.intro}>
              <Accent tone="green">Pricing</Accent>
              <h2 className={s.onGreen}>Less than a part-time receptionist.</h2>
            </div>
            <div className={`${s.grid} ${s.plans}`}>
              {pricing.plans.map((p) => (
                <div key={p.name} className={`dish dish-green ${s.plan}`}>
                  <h3>{p.name}</h3>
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
            <Accent tone="bronze">Who you’ll work with</Accent>
            <h2 className={s.onSand}>Two people, one call away.</h2>
            <p className={`${s.lead} ${s.onSand}`}>We’re based in Vadodara. We visit, we set it up, and we pick up when you call.</p>
          </div>
          <div className={`${s.grid} ${s.team}`}>
            {site.people.map((p, i) => (
              <div key={p.name} className={`dish ${s.person}`}>
                {i === 0 ? <SignatureAnish className={s.signature} /> : <SignatureShrey className={s.signature} />}
                <h3>{p.name}</h3>
                <p className={s.personMeta}>{p.phone}</p>
                {p.email && <a className={s.personMail} href={`mailto:${p.email}`}><MailIcon />{p.email}</a>}
                {p.bio && <p className={s.personMeta}>{p.bio}</p>}
                <div className={s.personActions}>
                  <a className={`soft soft-small ${s.pillSoft}`} href={telLink(p.phone)}><PhoneIcon />Call</a>
                  <a className={`raised raised-small ${s.pillGreen}`} href={waLink(p.phone)} target="_blank" rel="noopener"><WhatsAppIcon />WhatsApp</a>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="final" className={`canvas-band ${s.final}`}>
          <h2 className={s.onGreen}>Let it ring. Metronome’s got it.</h2>
          <div className={s.actions}>
            <a className={`raised raised-cream raised-on-green ${s.primaryCream}`} href={whatsappLink} target="_blank" rel="noopener"><WhatsAppIcon />Book a free demo</a>
            <a className={`soft soft-green ${s.secondaryCream}`} href={telLink(site.people[0].phone)}><PhoneIcon />Call {site.people[0].phone}</a>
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
