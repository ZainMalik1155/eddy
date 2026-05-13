import ContactPanel from "../components/ContactPanel";
import Reveal from "../components/Reveal";

export default function Contact() {
  return (
    <section className="contact-page page-pad">
      <Reveal>
        <div className="page-hero compact-hero">
          <p className="eyebrow">Contact Electrical Work 24/7</p>
          <h1>Call Eddy for electrical service in Chicago.</h1>
          <p>Phone, email and quick request form are all ready for fast service intake.</p>
        </div>
      </Reveal>
      <Reveal>
        <div className="contact-grid">
          <div className="contact-details">
            <a href="tel:+17732260839"><strong>(773) 226-0839</strong><span>24/7 dispatch phone</span></a>
            <a href="mailto:electricalwork247@gmail.com"><strong>electricalwork247@gmail.com</strong><span>Email requests</span></a>
            <div><strong>Chicago, Illinois</strong><span>United States</span></div>
          </div>
          <ContactPanel />
        </div>
      </Reveal>
    </section>
  );
}
