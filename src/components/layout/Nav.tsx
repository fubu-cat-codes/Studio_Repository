import { NavLink } from "react-router-dom";

const left = [
  { to: "/", label: "Home", end: true },
  { to: "/lived-experiences", label: "Lived Experiences" },
];

const right = [
  { to: "/community-resources", label: "Community & Resources" },
  { to: "/my-readings", label: "My Readings" },
];

export function Nav() {
  return (
    <header className="nav">
      <div className="nav__inner">
        <nav className="nav__cluster" aria-label="Primary">
          {left.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `nav__link${isActive ? " is-active" : ""}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <nav className="nav__cluster" aria-label="Secondary">
          {right.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `nav__link${isActive ? " is-active" : ""}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
