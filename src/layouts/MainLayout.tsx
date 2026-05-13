import { NavLink, Outlet } from "react-router-dom";
import Logo from "../components/Logo";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/service-areas", label: "Areas" },
  { to: "/blog", label: "Blog" },
  { to: "/faq", label: "FAQ" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function MainLayout() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <NavLink to="/" className="brand-link" aria-label="Electrical Work 24/7 home">
          <Logo />
        </NavLink>
        <nav className="main-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <a className="header-call" href="tel:+17732260839">Call 773 226 0839</a>
      </header>
      <a className="vision-topbar" href="https://thevisionai.us/" target="_blank" rel="noreferrer" aria-label="Website by The Vision AI">
        <span className="vision-pulse" />
        <span><strong>The Vision AI</strong> built this site — custom coded in 2–3 working days</span>
        <span className="vision-cta">Hire us →</span>
      </a>
      <main>
        <Outlet />
      </main>
      <footer className="site-footer">
        <div>
          <Logo />
          <p>Electrical Work 24/7 serves Chicago, Illinois with emergency electrical repair, wiring, lighting and panel service.</p>
        </div>
        <div className="footer-card">
          <strong>Eddy</strong>
          <a href="tel:+17732260839">(773) 226-0839</a>
          <a href="mailto:electricalwork247@gmail.com">electricalwork247@gmail.com</a>
        </div>
        <div className="vision-credit">
          <span>Design and developed by</span>
          <a href="https://thevisionai.us/" target="_blank" rel="noreferrer">The Vision AI</a>
          <small>We build trusted custom coded websites in 2–3 working days.</small>
        </div>
      </footer>
    </div>
  );
}
