import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="not-found page-pad">
      <p className="eyebrow">404</p>
      <h1>That circuit is open.</h1>
      <p>The page you were looking for is not connected anymore.</p>
      <Link className="button button-primary" to="/">Back to home</Link>
    </section>
  );
}
