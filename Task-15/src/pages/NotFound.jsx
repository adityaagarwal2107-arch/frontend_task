import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="not-found surface">
      <p className="eyebrow">404 · PAGE NOT FOUND</p>
      <h1>This page doesn't exist.</h1>
      <p>Let's get you back to the portfolio home page.</p>
      <Link to="/" className="primary-button">Back to home <span>↗</span></Link>
    </section>
  );
}

export default NotFound;
