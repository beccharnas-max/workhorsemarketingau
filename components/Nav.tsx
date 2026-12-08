"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
];

const REMIX_KEY = "wh-remixed";

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [remixed, setRemixed] = useState(false);
  const pathname = usePathname();

  // Close the mobile menu automatically if the viewport is resized back to desktop width
  useEffect(() => {
    function onResize() {
      if (window.innerWidth > 720) setMenuOpen(false);
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // The colour changer: the "remixed" class lives on <html>, so the nav, the page and anything else
  // that uses the palette variables all switch together. The choice is remembered between visits.
  useEffect(() => {
    let saved = false;
    try { saved = localStorage.getItem(REMIX_KEY) === "1"; } catch { /* storage unavailable */ }
    setRemixed(saved);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("remixed", remixed);
  }, [remixed]);
  const toggleRemix = () =>
    setRemixed((v) => {
      try { localStorage.setItem(REMIX_KEY, v ? "0" : "1"); } catch { /* ignore */ }
      return !v;
    });

  return (
    <>
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;600;700;800&family=Titan+One&display=swap");

        /* Boredom Project palette. Everything that uses these variables follows the colour changer. */
        :root { --ink: #121212; --paper: #f6f2e9; --acid: #ffe062; --pink: #ff7eb6; --blue: #f172b4ff; --orange: #ff773c; }
        :root.remixed { --ink: #10263e; --paper: #dff4ff; --acid: #ff5f45; --pink: #fff75d; --blue: #00a884; --orange: #9b6cff; }

        .bp-nav { position: fixed; top: 0; left: 0; right: 0; z-index: 50; height: 4.5rem; padding: 0 3.2vw; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; background: var(--paper); color: var(--ink); border-bottom: 2px solid var(--ink); }
        .bp-brand { justify-self: start; position: relative; font: 800 14px/.9 "Manrope", sans-serif; letter-spacing: -.06em; color: var(--ink); text-decoration: none; }
        .bp-brand i { position: absolute; right: -17px; top: -3px; width: 12px; height: 12px; border-radius: 50%; background: var(--orange); }
        .bp-links { display: flex; align-items: center; gap: 34px; font: 500 12px "DM Mono", monospace; }
        .bp-links a { position: relative; padding: 8px 0; color: var(--ink); text-decoration: none; text-transform: uppercase; }
        .bp-links a.active::after { content: ""; position: absolute; left: 0; right: 0; bottom: 2px; height: 4px; background: var(--pink); z-index: -1; }
        .bp-cta-wrap { display: flex; justify-content: flex-end; }
        .bp-cta { display: inline-flex; align-items: center; gap: 22px; padding: 12px 16px; border: 2px solid var(--ink); background: var(--acid); color: var(--ink); box-shadow: 4px 4px 0 var(--ink); font: 500 12px "DM Mono", monospace; text-decoration: none; text-transform: uppercase; transition: transform .2s, box-shadow .2s; }
        .bp-cta:hover { transform: translate(-2px, -2px); box-shadow: 6px 6px 0 var(--ink); }
        .bp-toggle { display: none; justify-self: end; background: none; border: 0; color: var(--ink); font: 500 12px "DM Mono", monospace; cursor: pointer; }
        .bp-mobile { position: fixed; top: 4.5rem; left: 0; right: 0; z-index: 49; display: flex; flex-direction: column; gap: 0; padding: 20px 20px 24px; background: var(--acid); color: var(--ink); border-bottom: 2px solid var(--ink); font: 500 13px "DM Mono", monospace; }
        .bp-mobile a { padding: 16px 4px; border-bottom: 1px solid var(--ink); color: var(--ink); text-decoration: none; text-transform: uppercase; }
        .bp-mobile a.bp-cta { margin-top: 14px; justify-content: space-between; background: var(--ink); color: var(--paper); box-shadow: none; padding: 14px 16px; border: 2px solid var(--ink); }

        /* colour changer pill */
        .bp-palette { position: fixed; z-index: 45; left: 14px; top: 50%; transform: translateY(-50%); width: 48px; padding: 12px 8px 9px; border: 2px solid var(--ink); border-radius: 99px; background: var(--paper); color: var(--ink); box-shadow: 4px 4px 0 var(--ink); display: flex; flex-direction: column; align-items: center; gap: 10px; cursor: pointer; transition: transform .2s; }
        .bp-palette:hover { transform: translateY(-50%) rotate(-3deg); }
        .bp-palette span { writing-mode: vertical-rl; transform: rotate(180deg); font: 500 9px "DM Mono", monospace; letter-spacing: .08em; white-space: nowrap; }
        .bp-palette i { width: 25px; height: 42px; padding: 3px; border: 2px solid var(--ink); border-radius: 99px; background: var(--ink); display: flex; align-items: flex-start; }
        .bp-palette i b { width: 15px; height: 15px; border-radius: 50%; background: var(--acid); transition: transform .3s cubic-bezier(.34,1.56,.64,1); }
        .bp-palette[aria-pressed="true"] i b { transform: translateY(17px); }

        .bp-nav a:focus-visible, .bp-nav button:focus-visible, .bp-palette:focus-visible, .bp-mobile a:focus-visible { outline: 3px solid var(--ink); outline-offset: 3px; }

        @media (max-width: 720px) {
          .bp-nav { padding: 0 20px; }
          .bp-links, .bp-cta-wrap { display: none; }
          .bp-toggle { display: block; }
          .bp-palette { left: 7px; width: 40px; padding: 10px 5px 7px; box-shadow: 3px 3px 0 var(--ink); }
          .bp-palette span { font-size: 8px; }
          .bp-palette i { width: 22px; height: 36px; }
          .bp-palette i b { width: 12px; height: 12px; }
          .bp-palette[aria-pressed="true"] i b { transform: translateY(16px); }
        }
      `}</style>

      <nav className="bp-nav" aria-label="Main">
        {/* Logo: left */}
        <Link href="/" className="bp-brand" onClick={() => setMenuOpen(false)} aria-label="Workhorse home">
          WORK<br />HORSE<i />
        </Link>

        {/* Links: centre (desktop only) */}
        <div className="bp-links">
          {NAV_LINKS.map(({ label, href }) => (
            <Link key={label} href={href} className={pathname === href ? "active" : undefined}>
              {label}
            </Link>
          ))}
        </div>

        {/* CTA: right (desktop only) */}
        <div className="bp-cta-wrap">
          <a href="mailto:helloworkhorseco@gmail.com" className="bp-cta">
            Get in touch <span aria-hidden="true">↗</span>
          </a>
        </div>

        {/* Menu toggle: mobile only */}
        <button
          className="bp-toggle"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? "CLOSE" : "MENU"}
        </button>
      </nav>

      {pathname === "/" && (
        <button className="bp-palette" aria-pressed={remixed} onClick={toggleRemix} aria-label="Change the colour palette">
          <span>CHANGE COLOURS</span>
          <i><b /></i>
        </button>
      )}

      {menuOpen && (
        <div className="bp-mobile">
          {NAV_LINKS.map(({ label, href }) => (
            <Link key={label} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </Link>
          ))}
          <a href="mailto:helloworkhorseco@gmail.com" className="bp-cta">
            Get in touch <span aria-hidden="true">↗</span>
          </a>
        </div>
      )}
    </>
  );
}
