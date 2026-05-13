import { type CSSProperties } from "react";
import Reveal from "../components/Reveal";
import breakerCloseup from "../assets/breaker-closeup.jpg";
import electricianPanel from "../assets/electrician-panel.jpg";
import homeRewire from "../assets/home-rewire.jpg";
import lightingInstall from "../assets/lighting-install.jpg";
import wiringService from "../assets/wiring-service.jpg";
import neonWire from "../assets/neon-wire.jpg";
import chicagoNight from "../assets/chicago-night.jpg";
import electricalTools from "../assets/electrical-tools.jpg";

const posts = [
  { title: "Why outlets spark and when to stop using them", read: "4 min", tag: "SAFETY", img: breakerCloseup, excerpt: "If your outlet sparks every time you plug in, it could be a loose connection, worn contacts or a backstabbed wire. Here's how to tell when to stop using it." },
  { title: "Chicago panel upgrade signs you can't ignore", read: "6 min", tag: "GUIDE", img: electricianPanel, excerpt: "Old fuse boxes, double-tapped breakers and rust on the panel are red flags. Here's the quick checklist Eddy uses on every panel inspection in Chicago." },
  { title: "How dedicated circuits protect modern appliances", read: "5 min", tag: "TIPS", img: homeRewire, excerpt: "Microwaves, dishwashers and EV chargers each want their own line. Sharing circuits is the #1 cause of nuisance breaker trips in older Chicago homes." },
  { title: "LED retrofit: what actually saves you money", read: "3 min", tag: "TRENDS", img: lightingInstall, excerpt: "Not every LED retrofit pays off. We break down lumens, color temperature and the exact rooms where swapping pays back inside 12 months." },
  { title: "Aluminum wiring: should you replace it?", read: "7 min", tag: "REWIRE", img: wiringService, excerpt: "Aluminum branch circuits from the 60s and 70s aren't automatically dangerous — but they need pigtailing, anti-ox and inspection." },
  { title: "EV charger install: what your panel needs first", read: "5 min", tag: "EV", img: neonWire, excerpt: "Level 2 EV chargers pull serious load. Before quoting your install, we run a load calc — here's why that matters." },
  { title: "Storm prep checklist for Chicago homeowners", read: "4 min", tag: "SAFETY", img: chicagoNight, excerpt: "Surge protection, generator interlocks and a clearly labeled main shutoff. Five things to do before the next big storm rolls in." },
  { title: "GFCI vs AFCI: where each one belongs", read: "4 min", tag: "CODE", img: electricalTools, excerpt: "Kitchens, baths and exteriors get GFCI. Bedrooms and living spaces get AFCI. We explain the why and the current code requirement." },
];

export default function Blog() {
  return (
    <section className="blog-page page-pad">
      <Reveal>
        <div className="page-hero compact-hero">
          <p className="eyebrow">Blog</p>
          <h1>Real <span className="text-gradient">electrical advice</span><br />from the field.</h1>
          <p>Quick reads written by Eddy after 12+ years on Chicago jobs. Practical, no fluff, no AI filler.</p>
        </div>
      </Reveal>

      <Reveal>
        <div className="blog-grid">
          {posts.map((p, i) => (
            <article className="blog-feature" key={p.title} style={{ "--i": i } as CSSProperties}>
              <div className="blog-feature-img"><img src={p.img} alt={p.title} loading="lazy" /></div>
              <div className="blog-feature-body">
                <span className="blog-tag">{p.tag}</span>
                <h3>{p.title}</h3>
                <p>{p.excerpt}</p>
                <div className="blog-feature-meta">
                  <small>{p.read} read</small>
                  <a href="mailto:electricalwork247@gmail.com?subject=Blog%20question" className="service-arrow">Ask Eddy →</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
