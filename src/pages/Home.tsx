import { type CSSProperties, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import ContactPanel from "../components/ContactPanel";
import PricingCalculator from "../components/PricingCalculator";
import Reveal from "../components/Reveal";
import chicagoNight from "../assets/chicago-night.jpg";
import electricalTools from "../assets/electrical-tools.jpg";
import electricianPanel from "../assets/electrician-panel.jpg";
import electricianPortrait from "../assets/electrician-portrait.jpg";
import lightingInstall from "../assets/lighting-install.jpg";
import breakerCloseup from "../assets/breaker-closeup.jpg";
import neonWire from "../assets/neon-wire.jpg";
import homeRewire from "../assets/home-rewire.jpg";
import heroVideo from "../assets/sparks-hero.mp4";
import wiringService from "../assets/wiring-service.jpg";

const services = [
  { title: "24/7 Emergency Repair", desc: "Power back fast — any hour, any borough.", img: breakerCloseup, tag: "URGENT" },
  { title: "Panel Upgrades", desc: "Modern breaker panels built to code.", img: electricianPanel, tag: "POPULAR" },
  { title: "Outlet & Switch Work", desc: "Dedicated lines, USB outlets, GFCI safety.", img: homeRewire, tag: "NEW" },
  { title: "Designer Lighting", desc: "Indoor, outdoor, security & accent install.", img: lightingInstall, tag: "HOT" },
  { title: "Code Inspection", desc: "Pass inspections without the drama.", img: electricalTools, tag: "PRO" },
  { title: "Full Home Rewire", desc: "Old knob & tube → safe modern wiring.", img: wiringService, tag: "BIG JOB" },
];

const reviews = [
  { name: "Maria G.", text: "Eddy arrived late night, found the breaker fault fast and explained everything clearly.", rating: "★★★★★", initial: "M" },
  { name: "Jamal R.", text: "Clean work, fair estimate and the lighting install looks like a designer project.", rating: "★★★★★", initial: "J" },
  { name: "Priya S.", text: "Same-day help in Chicago when half our kitchen lost power. Pro from start to finish.", rating: "★★★★★", initial: "P" },
  { name: "Devon K.", text: "Honestly the cleanest panel I've ever seen. Took photos for the insurance file.", rating: "★★★★★", initial: "D" },
];

const blogs = [
  { title: "Why outlets spark and when to stop using them", read: "4 min", tag: "SAFETY" },
  { title: "Chicago panel upgrade signs you can't ignore", read: "6 min", tag: "GUIDE" },
  { title: "How dedicated circuits protect modern appliances", read: "5 min", tag: "TIPS" },
  { title: "LED retrofit: what actually saves you money", read: "3 min", tag: "TRENDS" },
];

const faqs = [
  ["Do you offer emergency service?", "Yes. Electrical Work 24/7 is positioned for urgent calls across Chicago — we answer the phone."],
  ["Can I get a price before service?", "Use the calculator for a starting range, then call Eddy for a final quote based on the actual job."],
  ["Which areas do you cover?", "Chicago, Illinois and nearby suburbs depending on schedule and urgency."],
  ["Are you licensed and insured?", "Yes — fully covered for residential and small commercial electrical work."],
  ["Do you offer free estimates?", "On most standard residential jobs, yes. Larger remodels need a quick site visit."],
];

const process = [
  { step: "01", title: "Call or text", desc: "Direct line to Eddy. Real human, no call center." },
  { step: "02", title: "Quick diagnosis", desc: "We pinpoint the fault before quoting." },
  { step: "03", title: "Clear quote", desc: "Flat number — no hidden trip fees." },
  { step: "04", title: "Clean install", desc: "Tidy work, tested twice, photographed." },
];

const stats = [
  { num: 850, label: "Jobs completed", suffix: "+" },
  { num: 24, label: "Hour dispatch", suffix: "/7" },
  { num: 12, label: "Years on the tools", suffix: "yrs" },
  { num: 100, label: "Licensed & insured", suffix: "%" },
];

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      const start = performance.now();
      const dur = 1400;
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / dur);
        setN(Math.floor(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      obs.disconnect();
    }, { threshold: 0.5 });
    obs.observe(node);
    return () => obs.disconnect();
  }, [to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

export default function Home() {
  const marqueeItems = ["✦ 24/7 EMERGENCY", "⚡ CHICAGO LICENSED", "✦ FLAT-RATE QUOTES", "⚡ CALL EDDY DIRECT", "✦ 5-STAR GOOGLE", "⚡ SAME-DAY DISPATCH"];

  return (
    <>
      <section className="hero-section">
        <video className="hero-video" src={heroVideo} autoPlay muted loop playsInline poster={electricianPanel} />
        <div className="hero-overlay" />
        <div className="hero-grain" />
        <div className="hero-content">
          <div className="hero-badge"><span className="dot-live" /> LIVE DISPATCH · CHICAGO</div>
          <p className="eyebrow">Chicago emergency electrician</p>
          <h1>Electrical<br /><span className="text-gradient">Work 24/7</span></h1>
          <p>
            High-trust electrical service for panels, wiring, lighting and urgent repairs — built around Eddy's direct dispatch line.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="tel:+17732260839">⚡ Call now</a>
            <a className="button button-ghost" href="#pricing">Estimate price →</a>
          </div>
          <div className="hero-trust">
            <div className="avatars">
              <span style={{ background: "#f5c400" }}>E</span>
              <span style={{ background: "#ff6f2c" }}>M</span>
              <span style={{ background: "#fff8db", color: "#11110f" }}>J</span>
            </div>
            <div><strong>850+ Chicago jobs</strong><small>★★★★★ Google-style trust</small></div>
          </div>
        </div>
        <div className="hero-status" aria-label="Service availability">
          <span>Live dispatch</span>
          <strong>(773) 226-0839</strong>
        </div>
      </section>

      <div className="marquee" aria-hidden>
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((m, i) => (
            <span key={i}>{m}</span>
          ))}
        </div>
      </div>

      <Reveal>
        <section className="stats-section page-pad">
          {stats.map((s) => (
            <div className="stat-card" key={s.label}>
              <strong><CountUp to={s.num} suffix={s.suffix} /></strong>
              <span>{s.label}</span>
            </div>
          ))}
        </section>
      </Reveal>

      <Reveal>
        <section className="split-section page-pad">
          <div className="angled-image">
            <img src={electricianPortrait} alt="Eddy, Chicago electrician portrait" />
            <div className="float-sticker s1">⚡ 24/7</div>
            <div className="float-sticker s2">★ 5.0</div>
          </div>
          <div className="section-copy">
            <p className="eyebrow">Meet Eddy</p>
            <h2>One electrician.<br /><span className="text-gradient">Zero middlemen.</span></h2>
            <p>
              No dispatcher reading from a script. You call, Eddy answers. The work is field-ready, photographed, and explained in plain English before the truck leaves.
            </p>
            <div className="metric-grid">
              <span><strong>24/7</strong><small>Emergency response</small></span>
              <span><strong>773</strong><small>Chicago area code</small></span>
              <span><strong>5★</strong><small>Google-style trust</small></span>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="services-section page-pad" id="services">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Services</p>
              <h2>Power problems handled<br />without guesswork.</h2>
            </div>
            <a className="button button-ghost" href="tel:+17732260839">Book a job →</a>
          </div>
          <div className="service-grid">
            {services.map((service, index) => (
              <article className="service-card-v2" key={service.title} style={{ "--i": index } as CSSProperties}>
                <div className="service-img"><img src={service.img} alt={service.title} loading="lazy" /></div>
                <div className="service-tag">{service.tag}</div>
                <div className="service-body">
                  <span className="service-num">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                  <a href="tel:+17732260839" className="service-arrow">Book →</a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="process-section page-pad">
          <div className="section-heading compact">
            <p className="eyebrow">How it works</p>
            <h2>Four steps. No surprises.</h2>
          </div>
          <div className="process-grid">
            {process.map((p, i) => (
              <div className="process-card" key={p.step} style={{ "--i": i } as CSSProperties}>
                <span className="process-step">{p.step}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="image-ribbon" aria-label="Electrical services gallery">
          <img src={electricalTools} alt="Electrical tools used for professional repair" />
          <img src={wiringService} alt="Electrician wiring service in progress" />
          <img src={chicagoNight} alt="Chicago city lights at night" />
          <img src={neonWire} alt="Neon wire glow detail" />
        </section>
      </Reveal>

      <Reveal>
        <PricingCalculator />
      </Reveal>

      <Reveal>
        <section className="reviews-section page-pad">
          <div className="section-heading compact">
            <p className="eyebrow">Reviews</p>
            <h2>Google-style proof,<br />clean and scannable.</h2>
          </div>
          <div className="review-grid">
            {reviews.map((review, i) => (
              <article className="review-card" key={review.name} style={{ "--i": i } as CSSProperties}>
                <div className="review-head">
                  <div className="avatar-circle">{review.initial}</div>
                  <div>
                    <strong>{review.name}</strong>
                    <p className="stars">{review.rating}</p>
                  </div>
                  <div className="google-dot">G</div>
                </div>
                <p>"{review.text}"</p>
              </article>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="cta-banner page-pad">
          <div className="cta-inner">
            <h2>Power out?<br /><span className="text-gradient">We're 30 min away.</span></h2>
            <a className="button button-primary big" href="tel:+17732260839">⚡ Call (773) 226-0839</a>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="areas-home page-pad" id="areas">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Service areas</p>
              <h2>Chicago + close-in <span className="text-gradient">suburbs.</span></h2>
            </div>
            <Link to="/service-areas" className="button button-ghost">See full coverage →</Link>
          </div>
          <div className="areas-home-grid">
            <div className="map-wrap home">
              <iframe
                title="Service map — Chicago"
                src="https://www.google.com/maps?q=Chicago,Illinois&z=10&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="areas-chips">
              {["Lincoln Park","Wicker Park","Logan Square","Lakeview","West Loop","River North","Pilsen","Bridgeport","Hyde Park","Bucktown","Oak Park","Cicero","Berwyn","Evanston","Skokie","Rosemont"].map((a, i) => (
                <span key={a} className="area-chip" style={{ "--i": i } as CSSProperties}>
                  <span className="dot-live" /> {a}
                </span>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="blog-faq page-pad">
          <div>
            <p className="eyebrow">Blog</p>
            <h2>Helpful reads for homeowners.</h2>
            <div className="blog-list">
              {blogs.map((b) => (
                <a key={b.title} href="mailto:electricalwork247@gmail.com?subject=Blog%20question" className="blog-card">
                  <span className="blog-tag">{b.tag}</span>
                  <strong>{b.title}</strong>
                  <small>{b.read} read →</small>
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow">FAQ</p>
            <h2>Quick answers.</h2>
            <div className="faq-list">
              {faqs.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="contact-strip page-pad" id="contact">
          <div>
            <p className="eyebrow">Contact</p>
            <h2>Need power restored today?</h2>
            <p>Call Eddy directly or send the quick home-page request form.</p>
          </div>
          <ContactPanel />
        </section>
      </Reveal>
    </>
  );
}
