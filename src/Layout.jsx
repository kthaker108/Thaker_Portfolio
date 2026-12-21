import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useScrollReveal } from "./hooks/useScrollReveal";

const NAV = [
  { to: "/", label: "Home", end: true },
  { to: "/experience", label: "Experience" },
  { to: "/projects", label: "Projects" },
  { to: "/fun", label: "Beyond the Resume" },
  { to: "/contact", label: "Contact" },
];

// On every navigation: jump to the #hash target if there is one (so
// "Read more" links land on the right entry), otherwise go to the top.
function useScrollOnNavigate() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
}

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  useScrollOnNavigate();
  useScrollReveal(pathname);

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="site-header">
        <div className="wrap nav-inner">
          <NavLink to="/" className="brand">Khushi Thaker</NavLink>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
          <nav id="site-nav" aria-label="Main" className={menuOpen ? "open" : ""}>
            <ul>
              {NAV.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} end={item.end}>{item.label}</NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main" className="site-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <ul className="footer-links">
            <li><a href="mailto:kthaker@andrew.cmu.edu">kthaker@andrew.cmu.edu</a></li>
            <li><a href="https://www.linkedin.com/in/khushi-thaker108/" target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a href="https://github.com/kthaker108" target="_blank" rel="noreferrer">GitHub</a></li>
            <li><a href="#top" className="mono back-to-top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0 }); }}>Back to top ↑</a></li>
          </ul>
        </div>
      </footer>
    </>
  );
}
