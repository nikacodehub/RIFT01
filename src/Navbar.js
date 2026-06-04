import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const navLinks = [
  { label: "Events", path: "/events" },
  { label: "Lineup", path: "/lineup" },
  { label: "Bar", path: "/bar" },
  { label: "Location", path: "/location" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className={`navbar ${isOpen ? "is-open" : ""}`} aria-label="Main navigation">
      <Link className="nav-brand" to="/" onClick={() => setIsOpen(false)}>
        RIFT/01
      </Link>

      <button
        className="menu-toggle"
        type="button"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((current) => !current)}
      >
        <span />
        <span />
        <span />
      </button>

      <div className="nav-links">
        {navLinks.map(({ label, path }) => (
          <NavLink key={path} to={path} onClick={() => setIsOpen(false)}>
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
