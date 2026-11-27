const links = [
  { href: "#home", label: "Home", current: true },
  { href: "#lived", label: "Lived Experiences" },
  { href: "#community", label: "Community & Resources" },
  { href: "#readings", label: "My Readings" },
];

export function Nav() {
  return (
    <header className="nav">
      <div className="nav__inner">
        <nav className="nav__cluster" aria-label="Primary">
          {links.slice(0, 2).map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav__link"
              aria-current={link.current ? "page" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <nav className="nav__cluster" aria-label="Secondary">
          {links.slice(2).map((link) => (
            <a key={link.href} href={link.href} className="nav__link">
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
