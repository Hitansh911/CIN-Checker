"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);

  const closeAllDropdowns = useCallback(() => {
    const details = headerRef.current?.querySelectorAll("details[open]");
    details?.forEach((el) => el.removeAttribute("open"));
  }, []);

  const closeMenu = useCallback(() => {
    closeAllDropdowns();
    setOpen(false);
  }, [closeAllDropdowns]);

  // Close dropdowns and mobile drawer whenever the route changes
  useEffect(() => {
    closeMenu();
  }, [pathname, closeMenu]);

  // Close open dropdowns on outside click or Escape key
  useEffect(() => {
    function handlePointerDown(e: MouseEvent) {
      const target = e.target as Node | null;
      if (!target) return;
      const openDropdowns = headerRef.current?.querySelectorAll("details[open]");
      openDropdowns?.forEach((el) => {
        if (!el.contains(target)) {
          el.removeAttribute("open");
        }
      });
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        closeMenu();
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeMenu]);

  return (
    <header ref={headerRef} className="site-header">
      <div className="site-header-bar">
        <Link href="/" className="logo" onClick={closeMenu}>
          FILESURE <small>clone</small>
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`nav-toggle-bar ${open ? "is-open" : ""}`} />
          <span className={`nav-toggle-bar ${open ? "is-open" : ""}`} />
          <span className={`nav-toggle-bar ${open ? "is-open" : ""}`} />
        </button>
      </div>

      <div id="primary-nav" className={`site-nav-wrap ${open ? "is-open" : ""}`}>
        <nav className="site-nav" aria-label="Main navigation">
          <details name="nav" className="nav-dropdown">
            <summary>Developers ▾</summary>
            <div className="nav-dropdown-panel">
              <Link href="/info/API%20Platform" onClick={closeMenu}>
                API Platform
              </Link>
              <Link href="/info/Docs" onClick={closeMenu}>
                Docs
              </Link>
            </div>
          </details>

          <details name="nav" className="nav-dropdown">
            <summary>Free Tools ▾</summary>
            <div className="nav-dropdown-panel nav-card-panel">
              <Link
                href="/tools/cin-checker"
                className="nav-card-item"
                onClick={closeMenu}
              >
                <span className="nav-card-icon" aria-hidden="true">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <path d="M14 2v6h6" />
                    <circle cx="11.5" cy="14.5" r="2.5" />
                    <path d="M13.3 16.3 15 18" />
                  </svg>
                </span>
                <span className="nav-card-text">
                  <span className="nav-card-title">CIN Checker</span>
                  <span className="nav-card-desc">
                    Validate Indian Company Identification Numbers and LLPINs
                    instantly.
                  </span>
                </span>
              </Link>

              <Link
                href="/info/Compliance%20Check"
                className="nav-card-item"
                onClick={closeMenu}
              >
                <span className="nav-card-icon" aria-hidden="true">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </span>
                <span className="nav-card-text">
                  <span className="nav-card-title">Compliance Check</span>
                  <span className="nav-card-desc">
                    Every mandatory MCA filing a company owes, year by year.
                    Free.
                  </span>
                </span>
              </Link>

              <Link
                href="/info/XBRL%20Viewer"
                className="nav-card-item"
                onClick={closeMenu}
              >
                <span className="nav-card-icon" aria-hidden="true">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <path d="M14 2v6h6" />
                    <path d="M16 13H8" />
                    <path d="M16 17H8" />
                    <path d="M10 9H8" />
                  </svg>
                </span>
                <span className="nav-card-text">
                  <span className="nav-card-title">XBRL Viewer</span>
                  <span className="nav-card-desc">
                    Open an MCA AOC-4 XBRL file as readable financial
                    statements. Free.
                  </span>
                </span>
              </Link>
            </div>
          </details>

          <Link href="/info/Pricing" className="nav-link" onClick={closeMenu}>
            Pricing
          </Link>
        </nav>

        <div className="site-header-actions">
          <Link className="btn ghost" href="/info/Book a demo" onClick={closeMenu}>
            Book a demo
          </Link>
          <Link className="btn" href="/info/Dashboard" onClick={closeMenu}>
            Go to dashboard
          </Link>
        </div>
      </div>
    </header>
  );
}
