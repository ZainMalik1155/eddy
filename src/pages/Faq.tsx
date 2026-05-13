import Reveal from "../components/Reveal";

const groups = [
  {
    title: "Booking & response",
    items: [
      ["Do you offer 24/7 emergency service?", "Yes. Electrical Work 24/7 is set up for urgent calls across Chicago. Eddy answers the phone directly — no call center."],
      ["How fast can you arrive?", "Most emergency calls inside Chicago are reached in 30–60 minutes depending on traffic and current jobs in progress."],
      ["Do I need to be home?", "For interior work, yes. For exterior fixes (meter, mast, exterior outlets) we can sometimes work without you on site if access is clear."],
      ["What payment do you take?", "Cash, Zelle, Venmo and major cards. Receipts emailed the same day."],
    ],
  },
  {
    title: "Pricing & quotes",
    items: [
      ["Are estimates free?", "On most standard residential jobs, yes. Larger remodels and rewires need a quick site visit so the quote stays honest."],
      ["Is the price flat or hourly?", "Diagnostic calls are flat. Installs and upgrades are quoted as one flat number — no surprise add-ons mid-job."],
      ["Why is emergency work more?", "Late-night, weekend and storm calls run higher because of dispatch priority and parts availability."],
    ],
  },
  {
    title: "Licensing & safety",
    items: [
      ["Are you licensed and insured?", "Yes — fully covered for residential and small commercial electrical work in Chicago, Illinois."],
      ["Do you pull permits?", "For panel upgrades, service changes and new circuits requiring inspection — yes. We handle the paperwork."],
      ["What about warranty?", "Workmanship is warrantied for 12 months. Manufacturer warranties on parts pass through to you."],
    ],
  },
  {
    title: "Service area",
    items: [
      ["Which neighborhoods do you cover?", "All of Chicago plus close-in suburbs (Cicero, Oak Park, Berwyn, Evanston, Skokie, Rosemont, Forest Park) when scheduling allows."],
      ["Do you travel outside Chicago?", "For larger projects yes — call to confirm. Emergency dispatch is Chicago-priority."],
    ],
  },
];

export default function Faq() {
  return (
    <section className="faq-page page-pad">
      <Reveal>
        <div className="page-hero compact-hero">
          <p className="eyebrow">FAQ</p>
          <h1>Straight answers,<br /><span className="text-gradient">no runaround.</span></h1>
          <p>Most of what people call to ask before booking. If yours isn't here, just text Eddy.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="tel:+17732260839">⚡ Call (773) 226-0839</a>
            <a className="button button-ghost" href="mailto:electricalwork247@gmail.com">Email a question →</a>
          </div>
        </div>
      </Reveal>

      {groups.map((g) => (
        <Reveal key={g.title}>
          <div className="faq-group">
            <h2>{g.title}</h2>
            <div className="faq-list">
              {g.items.map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </Reveal>
      ))}
    </section>
  );
}
