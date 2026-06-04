import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <section className="hero">
      <p className="eyebrow">Underground sound / light system</p>
      <h1 className="club-logo" aria-label="RIFT01">
        <span className="logo-word">RIFT</span>
        <span className="logo-number">
          <span className="logo-zero" data-rift-zero aria-hidden="true" />
          <span className="logo-one" aria-hidden="true">1</span>
        </span>
      </h1>

      <div className="hero-actions" aria-label="Primary actions">
        <Link to="/events">Events</Link>
        <Link to="/reserve">Reserve</Link>
      </div>

      <div className="next-event">
        <span>Next Signal</span>
        <strong>Fri 14 Jun</strong>
        <span>Void Room</span>
        <span>Techno / Electro / Bass</span>
      </div>
    </section>
  );
}
