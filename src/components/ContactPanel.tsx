import type { FormEvent } from "react";

export default function ContactPanel() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const body = ["name", "phone", "message"]
      .map((key) => `${key}: ${formData.get(key) ?? ""}`)
      .join("%0D%0A");
    window.location.href = `mailto:electricalwork247@gmail.com?subject=Electrical%20service%20request&body=${body}`;
  };

  return (
    <form className="contact-panel" onSubmit={handleSubmit}>
      <div>
        <p className="eyebrow">Fast dispatch</p>
        <h2>Tell Eddy what needs power.</h2>
      </div>
      <label>
        Name
        <input name="name" placeholder="Your name" required />
      </label>
      <label>
        Phone
        <input name="phone" placeholder="(773) 226-0839" required />
      </label>
      <label>
        Job details
        <textarea name="message" placeholder="Panel, outlet, lighting, emergency repair..." rows={4} required />
      </label>
      <button className="button button-primary" type="submit">Send request</button>
    </form>
  );
}
