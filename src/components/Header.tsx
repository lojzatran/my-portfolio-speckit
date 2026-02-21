// src/components/Header.tsx
import { useState, useEffect } from "preact/hooks";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header class={`site-header${scrolled ? " scrolled" : ""}`} role="banner">
      <div class="container header-inner">
        <a href="#hero" class="header-logo" aria-label="Go to top — Lam Tran">
          <span class="logo-text">LT</span>
        </a>

        {/* Desktop nav */}
        <nav class="header-nav desktop-nav" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} class="nav-link">
              {link.label}
            </a>
          ))}
          <a
            href="/cv.pdf"
            download
            class="btn"
            style="margin-left: 0.5rem; padding: 0.4rem 1rem; min-height: 36px; font-size: 0.78rem;"
            aria-label="Download CV PDF"
          >
            ↓ CV
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          class="hamburger"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span class={`ham-line${menuOpen ? " open" : ""}`} />
          <span class={`ham-line${menuOpen ? " open" : ""}`} />
          <span class={`ham-line${menuOpen ? " open" : ""}`} />
        </button>
      </div>

      {/* Mobile nav drawer */}
      <nav
        id="mobile-nav"
        class={`mobile-nav${menuOpen ? " open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            class="mobile-nav-link"
            onClick={closeMenu}
          >
            {link.label}
          </a>
        ))}
        <a
          href="/cv.pdf"
          download
          class="mobile-nav-link"
          onClick={closeMenu}
          aria-label="Download CV PDF"
        >
          Download CV
        </a>
      </nav>
    </header>
  );
}
