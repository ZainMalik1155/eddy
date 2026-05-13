import Reveal from "../components/Reveal";
import electricalTools from "../assets/electrical-tools.jpg";
import electricianPanel from "../assets/electrician-panel.jpg";

export default function About() {
  return (
    <section className="about-page page-pad">
      <Reveal>
        <div className="page-hero compact-hero">
          <p className="eyebrow">About Eddy</p>
          <h1>Chicago electrical service with direct owner-level communication.</h1>
          <p>
            Electrical Work 24/7 focuses on urgent electrical repairs, safe troubleshooting and clean installations for homeowners and small businesses.
          </p>
        </div>
      </Reveal>
      <Reveal>
        <div className="about-grid">
          <img src={electricianPanel} alt="Professional electrical panel service" />
          <div>
            <h2>Built for safety, clarity and speed.</h2>
            <p>
              Every call starts with the problem: loss of power, tripping breakers, unsafe outlets, remodel wiring or lighting. Eddy keeps the process simple — inspect, explain, quote and complete the work cleanly.
            </p>
            <ul>
              <li>Chicago, Illinois service area</li>
              <li>Emergency and scheduled work</li>
              <li>Residential repairs and upgrades</li>
            </ul>
          </div>
          <img src={electricalTools} alt="Electrical hand tools on a work bench" />
        </div>
      </Reveal>
    </section>
  );
}
