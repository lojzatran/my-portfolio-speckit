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

  // Lock body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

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

      {/* Backdrop — closes menu when clicking outside */}
      {menuOpen && (
        <div
          class="mobile-nav-backdrop"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}

      {/* Mobile nav drawer */}
      <nav
        id="mobile-nav"
        class={`mobile-nav${menuOpen ? " open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <button
          class="mobile-menu-close"
          onClick={closeMenu}
          aria-label="Close menu"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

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
