import { useMemo, useState } from "react";

const services = {
  emergency: { label: "Emergency visit", base: 149 },
  outlet: { label: "Outlet / switch repair", base: 95 },
  lighting: { label: "Lighting install", base: 185 },
  panel: { label: "Panel diagnosis", base: 275 },
};

export default function PricingCalculator() {
  const [service, setService] = useState<keyof typeof services>("emergency");
  const [hours, setHours] = useState(2);
  const [urgent, setUrgent] = useState(true);

  const estimate = useMemo(() => {
    const hourly = Math.max(hours, 1) * 85;
    const urgency = urgent ? 75 : 0;
    return services[service].base + hourly + urgency;
  }, [hours, service, urgent]);

  return (
    <div className="calculator" id="pricing">
      <div className="calculator-copy">
        <p className="eyebrow">Transparent starter pricing</p>
        <h2>Quick estimate before the truck rolls.</h2>
        <p>
          Pricing changes with site conditions, code requirements and materials, but this gives homeowners a realistic starting range.
        </p>
      </div>
      <div className="calculator-machine" aria-label="Electrical service pricing calculator">
        <label>
          Service
          <select value={service} onChange={(event) => setService(event.target.value as keyof typeof services)}>
            {Object.entries(services).map(([key, item]) => (
              <option key={key} value={key}>{item.label}</option>
            ))}
          </select>
        </label>
        <label>
          Labor hours: {hours}
          <input min="1" max="8" type="range" value={hours} onChange={(event) => setHours(Number(event.target.value))} />
        </label>
        <label className="toggle-row">
          <input type="checkbox" checked={urgent} onChange={(event) => setUrgent(event.target.checked)} />
          24/7 priority dispatch
        </label>
        <div className="estimate-card">
          <span>Estimated from</span>
          <strong>${estimate}</strong>
          <small>Call Eddy for final on-site quote.</small>
        </div>
      </div>
    </div>
  );
}
