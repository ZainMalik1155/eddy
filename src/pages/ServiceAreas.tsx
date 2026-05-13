import { type CSSProperties } from "react";
import Reveal from "../components/Reveal";
import chicagoNight from "../assets/chicago-night.jpg";

const areas = [
  "Lincoln Park", "Wicker Park", "Logan Square", "Lakeview", "West Loop", "River North",
  "Pilsen", "Bridgeport", "Hyde Park", "Bucktown", "Humboldt Park", "Avondale",
  "Rogers Park", "Edgewater", "Uptown", "Albany Park", "Portage Park", "Jefferson Park",
  "Oak Park", "Cicero", "Berwyn", "Evanston", "Skokie", "Rosemont", "Forest Park", "Norridge",
];

export default function ServiceAreas() {
  return (
    <section className="areas-page page-pad">
      <Reveal>
        <div className="page-hero compact-hero">
          <p className="eyebrow">Service areas</p>
          <h1>Serving <span className="text-gradient">Chicago</span><br />and close-in suburbs.</h1>
          <p>Live dispatch from Chicago, Illinois — emergency response prioritized inside city limits.</p>
        </div>
      </Reveal>

      <Reveal>
        <div className="map-wrap">
          <iframe
            title="Service area map — Chicago, Illinois"
            src="https://www.google.com/maps?q=Chicago,Illinois&z=10&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="map-overlay">
            <strong>Electrical Work 24/7</strong>
            <span>Chicago, Illinois</span>
            <a href="tel:+17732260839">(773) 226-0839</a>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <div className="areas-grid">
          {areas.map((a, i) => (
            <span className="area-chip" key={a} style={{ "--i": i } as CSSProperties}>
              <span className="dot-live" /> {a}
            </span>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <div className="areas-banner">
          <img src={chicagoNight} alt="Chicago skyline at night" />
          <div>
            <h2>Don't see your block?</h2>
            <p>Call — if we can route it, we'll come. Larger projects often travel further.</p>
            <a className="button button-primary" href="tel:+17732260839">⚡ Call (773) 226-0839</a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
