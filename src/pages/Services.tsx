import { type CSSProperties } from "react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import breakerCloseup from "../assets/breaker-closeup.jpg";
import electricianPanel from "../assets/electrician-panel.jpg";
import homeRewire from "../assets/home-rewire.jpg";
import lightingInstall from "../assets/lighting-install.jpg";
import electricalTools from "../assets/electrical-tools.jpg";
import wiringService from "../assets/wiring-service.jpg";
import neonWire from "../assets/neon-wire.jpg";
import electricianPortrait from "../assets/electrician-portrait.jpg";

const services = [
  { title: "24/7 Emergency Repair", desc: "Power out, tripping breakers, burning smell — Eddy answers and dispatches fast across Chicago.", img: breakerCloseup, tag: "URGENT", points: ["Live phone dispatch", "Same-hour response", "Photographed fault report"] },
  { title: "Panel Upgrades", desc: "Replace fuse boxes and old 100A panels with modern 200A breaker panels built to current code.", img: electricianPanel, tag: "POPULAR", points: ["100A → 200A upgrades", "Sub-panels & generators", "Permit-ready work"] },
  { title: "Outlet & Switch Work", desc: "Dedicated lines for appliances, USB outlets, smart switches and GFCI safety outlets in wet areas.", img: homeRewire, tag: "NEW", points: ["GFCI / AFCI install", "Dedicated 20A lines", "Smart switch wiring"] },
  { title: "Designer Lighting", desc: "Recessed, accent, exterior and security lighting installed clean — no patch jobs, no exposed wiring.", img: lightingInstall, tag: "HOT", points: ["Recessed & accent", "Outdoor & security", "LED retrofit"] },
  { title: "Code Inspection & Repairs", desc: "Pre-sale inspection fixes, violation corrections, and certificate-ready work for landlords.", img: electricalTools, tag: "PRO", points: ["Violation repair", "Pre-sale fixes", "Landlord certs"] },
  { title: "Full Home Rewire", desc: "Replacing knob-and-tube or aluminum wiring with safe modern copper, room by room.", img: wiringService, tag: "BIG JOB", points: ["Knob & tube removal", "Aluminum replacement", "Whole-home plan"] },
  { title: "EV Charger Install", desc: "Level 2 home EV chargers with dedicated 240V circuits, neat conduit runs and load calculations.", img: neonWire, tag: "EV", points: ["Tesla / J1772 / NACS", "240V dedicated line", "Load calc included"] },
  { title: "Commercial Service", desc: "Restaurants, salons and small offices — after-hours work to keep your business running.", img: electricianPortrait, tag: "BIZ", points: ["After-hours scheduling", "Tenant build-outs", "Emergency calls"] },
];

export default function Services() {
  return (
    <section className="services-page page-pad">
      <Reveal>
        <div className="page-hero compact-hero">
          <p className="eyebrow">Services</p>
          <h1>Every <span className="text-gradient">electrical job</span><br />handled cleanly.</h1>
          <p>From a single dead outlet to a full-home rewire — one electrician, fair pricing, photographed work.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="tel:+17732260839">⚡ Call (773) 226-0839</a>
            <Link to="/contact" className="button button-ghost">Request a quote →</Link>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <div className="service-grid">
          {services.map((s, i) => (
            <article className="service-card-v2" key={s.title} style={{ "--i": i } as CSSProperties}>
              <div className="service-img"><img src={s.img} alt={s.title} loading="lazy" /></div>
              <div className="service-tag">{s.tag}</div>
              <div className="service-body">
                <span className="service-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <ul className="service-points">
                  {s.points.map((p) => <li key={p}>✓ {p}</li>)}
                </ul>
                <a href="tel:+17732260839" className="service-arrow">Book →</a>
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
