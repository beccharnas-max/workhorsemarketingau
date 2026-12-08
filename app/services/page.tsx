"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";

/* Self-contained: all styles are embedded below, so there is no CSS file to import.
   Colours come from the site palette (--ink, --paper, --acid, --pink, --blue, --orange) set in Nav.tsx. */

const Arrow = () => <span aria-hidden="true">↗</span>;

type Group = { label?: string; items: string[] };

/** Four services, one content block each. Edit the copy here. */
const SERVICES_DETAIL_DATA: {
  id: string; number: string; title: string; tag: string; intro: string; groups: Group[];
  bg: string; fg: string; tx: string; badgeBg: string; badgeFg: string;
}[] = [
  {
    id: "plan", number: "01", title: "Marketing Strategy & Planning", tag: "Strategy",
    bg: "var(--pink)", fg: "var(--ink)", tx: "var(--ink)", badgeBg: "var(--acid)", badgeFg: "var(--ink)",
    intro: "Before I touch anything, I work out what matters for your business, so you grow and show up in the right places, not everywhere. I also work out what to spend and what to expect back, so you only pay for work you actually need.",
    groups: [
      { label: "Plan", items: ["Marketing strategy & plan", "Market & competitor research", "Audience & customer research", "Positioning & messaging", "Channel priorities", "Goals & KPIs"] },
      { label: "Budget", items: ["Marketing budget: what to spend and where", "Forecasting: what to expect back"] },
      { label: "Ongoing", items: ["Part-time marketing lead: I act as your marketing manager", "Brief, guide and review your junior, VA or freelancers", "Monthly priorities and check-ins"] },
    ],
  },
  {
    id: "search", number: "02", title: "Paid Search", tag: "Google Responsive Search · PPC",
    bg: "var(--ink)", fg: "var(--acid)", tx: "var(--paper)", badgeBg: "var(--acid)", badgeFg: "var(--ink)",
    intro: "When someone searches for what you do, your ad is right there. I plan, set up and run Google Responsive Search campaigns built to bring in calls, enquiries and bookings, not just clicks.",
    groups: [
      { label: "Set up", items: ["Google Responsive Search Ads (PPC) strategy & build", "Keyword research & campaign structure", "Ad copy written and tested for conversions"] },
      { label: "Optimise", items: ["Search term & keyword reviews", "Wasted spend reduction", "Budget & bid management"] },
      { label: "Convert", items: ["Landing page briefs: what the page needs to say and do", "Conversion audits of your existing pages"] },
    ],
  },
  {
    id: "social", number: "03", title: "Paid Social", tag: "Meta · Facebook & Instagram",
    bg: "var(--acid)", fg: "var(--ink)", tx: "var(--ink)", badgeBg: "var(--ink)", badgeFg: "var(--acid)",
    intro: "I plan, set up and run your Meta campaigns from first idea to launch to results. Built to put you in front of the right people and bring in leads and sales, not just likes.",
    groups: [
      { label: "Plan", items: ["Audience analysis & targeting", "Competitor landscape", "Ad creative direction"] },
      { label: "Run", items: ["Meta campaigns (Facebook & Instagram)", "Lead capture & follow-up", "Brand campaigns: for awareness and long-term growth"] },
    ],
  },
  {
    id: "numbers", number: "04", title: "Tracking, Reporting & Optimisation", tag: "Analytics",
    bg: "var(--blue)", fg: "var(--paper)", tx: "var(--paper)", badgeBg: "var(--acid)", badgeFg: "var(--ink)",
    intro: "Every call, form and booking is traced back to the ad that caused it, so you know exactly what your money is earning. Then I cut what isn't working.",
    groups: [
      { items: ["Analytics & tracking setup", "Ad tracking & attribution", "Cost-per-lead reporting", "Ad spend optimisation", "Monthly plain-English report"] },
    ],
  },
];

const STEPS = [
  { number: "01", title: "A chat", text: "We talk about your business, your customers and what isn't working. No pressure, no pitch deck.", bg: "var(--pink)", badgeBg: "var(--acid)", badgeFg: "var(--ink)" },
  { number: "02", title: "A plan", text: "I put together a plan that fits your goals and budget, and tell you straight what's worth doing.", bg: "var(--acid)", badgeBg: "var(--ink)", badgeFg: "var(--acid)" },
  { number: "03", title: "Launch & report", text: "I set up and run the campaigns, and you get a plain-English report every month.", bg: "var(--paper)", badgeBg: "var(--pink)", badgeFg: "var(--ink)" },
];

/**
 * Results. Client details stay anonymous: tags describe the TYPE of result, not the business.
 * Check each "how" line matches what actually happened before publishing.
 */
const RESULTS = [
  { id: "traffic", prefix: "+", value: 43, suffix: "%", label: "website users, year on year", tag: "Website traffic",
    fromNum: 9252, toNum: 13230, unit: "website users", numPrefix: "", extra: "",
    how: ["Built email sign-up and automation foundations: website form, sign-up block and pop-up, connected to the email platform.", "Launched Meta Ads alongside it, shifting budget toward what was working."],
    bg: "var(--paper)", fg: "var(--ink)" },
  { id: "enquiries", prefix: "+", value: 37, suffix: "%", label: "enquiries, year on year", tag: "Lead generation",
    fromNum: 189, toNum: 258, unit: "enquiries", numPrefix: "", extra: "Up around 50% across the June to August peak.",
    how: ["Google and Meta lead-generation campaigns paired with email capture.", "Tested pricing and messaging against real demand to lift conversion.", "Planned campaigns around the peak season."],
    bg: "var(--pink)", fg: "var(--ink)" },
  { id: "cost", prefix: "−", value: 38, suffix: "%", label: "cost per conversion, vs previous period", tag: "Google Ads",
    fromNum: 109.65, toNum: 67.93, unit: "per conversion", numPrefix: "A$", extra: "Conversions up 23% over the same period.",
    how: ["Reviewed and optimised search terms and keywords.", "Cut wasted spend so the same budget brought in more conversions."],
    bg: "var(--blue)", fg: "var(--paper)" },
  { id: "spend", prefix: "−", value: 24, suffix: "%", label: "paid social spend", tag: "Ad efficiency",
    fromNum: 1506, toNum: 27054, unit: "link clicks", numPrefix: "", extra: "Spend went down while link clicks went up.",
    how: ["Used live dashboards to test and move budget toward what drove results.", "Cut what wasn't working instead of spreading spend thin."],
    bg: "var(--ink)", fg: "var(--paper)" },
];
type Result = (typeof RESULTS)[number];

const FOOTER_SERVICES = ["Marketing Strategy & Planning", "Paid Search", "Paid Social", "Tracking, Reporting & Optimisation"];

const css = `
@import url("https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&family=Source+Code+Pro:wght@600;700;800&family=Titan+One&display=swap");

/* ---------- shared page styles (same as Home) ---------- */
.app {
  padding-top: 4.5rem; /* room for the fixed nav */
  min-height: 100vh; overflow: clip; background: var(--paper); color: var(--ink);
  font-family: "Manrope", sans-serif; position: relative; z-index: 1; text-transform: none;
  /* HEADLINE FONT: to go back to the fat font, use  --display: "Titan One", sans-serif;  --dw: 400;  */
  --display: "Source Code Pro", ui-monospace, monospace; --dw: 700;
}
.app *, .app *::before, .app *::after { box-sizing: border-box; }
.app a { color: inherit; text-decoration: none; }
.app button { cursor: pointer; font-family: inherit; }
.app ::selection { background: var(--pink); color: var(--ink); }
.app h1, .app h2, .app h3, .app h4, .app p, .app figure { margin: 0; }
footer:not(.app *) { display: none !important; }

.button-dark, .button-light { display: inline-flex; justify-content: center; align-items: center; gap: 28px; border: 2px solid var(--ink); padding: 14px 18px; font: 500 12px "DM Mono", monospace; transition: transform .2s, box-shadow .2s; }
.button-dark:hover, .button-light:hover { transform: translate(-2px, -2px); box-shadow: 6px 6px 0 var(--ink); }
.app .button-dark { background: var(--ink); color: var(--paper); }
.app .button-light { background: var(--paper); color: var(--ink); }
.section-tag, .mini-label { font: 500 12px "DM Mono", monospace; letter-spacing: .05em; }
.wh-h2 { font: var(--dw) clamp(2.6rem, 6vw, 6.4rem)/.92 var(--display); letter-spacing: -.04em; margin: 0 0 32px; }
.wh-h2 em { font-style: normal; color: var(--orange); }
.text-link { display: inline-block; margin-top: 32px; border-bottom: 2px solid; padding-bottom: 4px; font: 500 13px "DM Mono"; }

/* hero */
.sv-hero { position: relative; overflow: hidden; padding: clamp(3rem, 7vw, 5.5rem) 5vw clamp(3.5rem, 7vw, 6rem); background: var(--pink); border-bottom: 2px solid var(--ink); }
.sv-hero-in { position: relative; z-index: 1; max-width: 980px; }
.sv-hero h1 { font: var(--dw) clamp(2.6rem, 7vw, 6.4rem)/.92 var(--display); letter-spacing: -.04em; text-transform: uppercase; margin: 18px 0 28px; }
.sv-hero h1 em { font-style: normal; color: var(--paper); text-shadow: 4px 4px 0 var(--ink); }
.sv-lede { max-width: 38rem; margin: 0 0 30px; font-size: clamp(1.05rem, 1.7vw, 1.35rem); font-weight: 600; line-height: 1.5; }
.sv-actions { display: flex; flex-wrap: wrap; gap: 14px; }
.sv-sticker { position: absolute; right: 7%; top: 16%; width: clamp(7rem, 12vw, 10rem); aspect-ratio: 1; display: grid; place-items: center; text-align: center; font-weight: 900; font-size: clamp(.8rem, 1.2vw, 1.1rem); line-height: 1.05; color: var(--ink); background: var(--acid); border: 3px solid var(--ink); border-radius: 50%; rotate: -12deg; pointer-events: none; animation: svTilt 3.2s ease-in-out infinite alternate; }
.sv-sticker::before { content: ""; position: absolute; inset: 8px; border: 2px dashed var(--ink); border-radius: 50%; }
@keyframes svTilt { 0% { rotate: -12deg; } 100% { rotate: 10deg; } }

/* the four services */
.sv-services { padding: clamp(70px, 9vw, 120px) 5vw; background: var(--paper); }
.sv-list { max-width: 1100px; margin-top: 48px; display: flex; flex-direction: column; gap: 28px; }
.sv-card { --rot: -.5deg; display: grid; grid-template-columns: 2fr 3fr; gap: clamp(1.5rem, 4vw, 3rem); padding: clamp(1.5rem, 3.4vw, 2.8rem); background: var(--bg); color: var(--tx); border: 3px solid var(--ink); border-radius: 20px; box-shadow: 7px 7px 0 var(--ink); opacity: 0; translate: 0 70px; rotate: 3deg; transition: box-shadow .2s, transform .2s; }
.sv-card:nth-child(even) { --rot: .5deg; }
.sv-list.in-view .sv-card { animation: svRise .8s cubic-bezier(.3,1.4,.5,1) both; animation-delay: calc(var(--i) * 120ms); }
@keyframes svRise { 0% { opacity: 0; translate: 0 70px; rotate: 3deg; } 100% { opacity: 1; translate: 0 0; rotate: var(--rot); } }
.sv-card:hover { transform: translate(-3px, -3px); box-shadow: 10px 10px 0 var(--ink); }
.sv-badge { width: 46px; height: 46px; border-radius: 50%; display: grid; place-items: center; margin-bottom: 18px; background: var(--badge-bg); color: var(--badge-fg); border: 2px solid var(--ink); font: 500 13px "DM Mono", monospace; }
.sv-card .mini-label { display: block; text-transform: uppercase; }
.sv-card h3 { margin: 10px 0 16px; font: var(--dw) clamp(1.6rem, 2.8vw, 2.4rem)/1 var(--display); letter-spacing: -.02em; text-transform: uppercase; color: var(--fg); }
.sv-intro { font-weight: 600; line-height: 1.6; }
.sv-groups { display: flex; flex-direction: column; gap: 22px; }
.sv-group h4 { margin: 0 0 6px; font: 500 12px "DM Mono", monospace; letter-spacing: .05em; text-transform: uppercase; color: var(--fg); }
.sv-group ul { list-style: none; padding: 0; margin: 0; }
.sv-group li { border-top: 1px solid currentColor; padding: 10px 0; font-weight: 600; line-height: 1.45; }
.sv-group li::before { content: "↳"; padding-right: 10px; }

/* how it works */
.sv-how { padding: clamp(70px, 9vw, 120px) 5vw; background: var(--ink); color: var(--paper); }
.sv-how .wh-h2 em { color: var(--acid); }
.sv-steps { max-width: 1100px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-top: 40px; }
.sv-step { --r: -1deg; display: flex; flex-direction: column; gap: 14px; padding: clamp(1.4rem, 2.4vw, 2rem); background: var(--bg); color: var(--ink); border: 3px solid var(--ink); border-radius: 20px; box-shadow: 6px 6px 0 var(--paper); rotate: var(--r); transition: transform .2s, box-shadow .2s; }
.sv-step:nth-child(2) { --r: 1deg; } .sv-step:nth-child(3) { --r: -.5deg; }
.sv-step:hover { transform: translate(-3px, -3px); box-shadow: 9px 9px 0 var(--paper); }
.sv-step .sv-badge { margin-bottom: 4px; }
.sv-step h3 { font: var(--dw) clamp(1.5rem, 2.4vw, 2rem)/1.05 var(--display); letter-spacing: -.02em; text-transform: uppercase; }
.sv-step p { font-weight: 600; line-height: 1.6; }
.sv-note { max-width: 1100px; margin-top: 28px; border: 2px dashed var(--paper); border-radius: 20px; padding: clamp(1.4rem, 3vw, 2.2rem); }
.sv-note .mini-label { display: block; margin-bottom: 12px; text-transform: uppercase; color: var(--acid); }
.sv-note p { max-width: 62rem; font-weight: 600; line-height: 1.65; opacity: .88; }

/* results */
.wh-results { padding: clamp(70px, 9vw, 120px) 4vw; background: var(--acid); border-block: 2px solid var(--ink); }
.wh-results .wh-h2 em { color: var(--blue); }
.sv-results-lede { max-width: 36rem; font-size: 1.15rem; font-weight: 600; line-height: 1.5; }
.wh-stats { max-width: 1100px; display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; margin-top: 40px; padding-bottom: 20px; }
.wh-stat { --r: -1.5deg; display: flex; flex-direction: column; gap: 10px; text-align: left; padding: 26px 24px 20px; background: var(--bg); color: var(--fg); border: 2px solid var(--ink); box-shadow: 7px 7px 0 var(--ink); opacity: 0; transition: transform .2s, box-shadow .2s; }
.wh-stat:nth-child(2) { --r: 1.5deg; } .wh-stat:nth-child(3) { --r: -1deg; } .wh-stat:nth-child(4) { --r: 2deg; }
.wh-stats.in-view .wh-stat { animation: whBounce .8s cubic-bezier(.34,1.56,.64,1) both; animation-delay: calc(var(--i) * 140ms); }
@keyframes whBounce { 0% { opacity: 0; scale: .72; rotate: -8deg; translate: 0 140px; } 100% { opacity: 1; scale: 1; rotate: var(--r); translate: 0 0; } }
.wh-stat:hover { transform: translate(-3px, -3px); box-shadow: 10px 10px 0 var(--ink); }
.wh-stat small { align-self: flex-start; font: 500 10px "DM Mono"; letter-spacing: .08em; text-transform: uppercase; border: 1.5px solid currentColor; border-radius: 99px; padding: 4px 10px; }
.wh-stat b { font: var(--dw) clamp(2.8rem, 5.4vw, 4.6rem)/.95 var(--display); letter-spacing: -.03em; }
.wh-stat span { font-weight: 700; line-height: 1.35; flex-grow: 1; }
.wh-stat i { font: 500 11px "DM Mono"; font-style: normal; border-top: 1px solid currentColor; padding-top: 10px; }
.wh-note { max-width: 640px; margin-top: 30px; font: 500 11px/1.6 "DM Mono"; }
.wh-modal { position: fixed; inset: 0; z-index: 100; background: rgba(18,18,18,.75); display: flex; align-items: center; justify-content: center; padding: 20px; overflow-y: auto; }
.wh-dialog { position: relative; width: 100%; max-width: 620px; padding: clamp(2rem, 5vw, 3rem); background: var(--paper); color: var(--ink); border: 3px solid var(--ink); box-shadow: 10px 10px 0 var(--acid), 10px 10px 0 3px var(--ink); animation: whPop .45s cubic-bezier(.34,1.56,.64,1) both; }
@keyframes whPop { from { opacity: 0; transform: translateY(40px) rotate(-3deg) scale(.94); } }
.wh-x { position: absolute; top: 16px; right: 16px; width: 40px; height: 40px; border-radius: 50%; border: 2px solid var(--ink); background: var(--pink); color: var(--ink); font-size: 1.4rem; line-height: 1; rotate: 45deg; }
.wh-dialog h3 { font: var(--dw) clamp(3.4rem, 10vw, 5.5rem)/.9 var(--display); margin: 8px 0; color: var(--orange); text-shadow: 4px 4px 0 var(--ink); }
.wh-bar-row { margin-bottom: 14px; font: 500 11px "DM Mono"; text-transform: uppercase; }
.wh-bar-row > div:first-child { display: flex; justify-content: space-between; margin-bottom: 5px; }
.wh-track { height: 16px; border: 2px solid var(--ink); border-radius: 99px; background: var(--paper); overflow: hidden; }
.wh-fill { height: 100%; width: 0; transition: width .9s cubic-bezier(.2,.9,.25,1); }
.wh-dialog ul { list-style: none; padding: 0; margin: 12px 0 28px; }
.wh-dialog li { border-top: 1px solid currentColor; padding: 11px 0; font-weight: 600; line-height: 1.5; }
.wh-dialog li::before { content: "↳"; padding-right: 10px; }

/* closing call to action */
.sv-cta { padding: clamp(80px, 9vw, 110px) 8vw; background: var(--pink); text-align: center; border-top: 2px solid var(--ink); }
.sv-cta h2 { font: var(--dw) clamp(2.6rem, 6vw, 5.6rem)/.92 var(--display); letter-spacing: -.04em; text-transform: uppercase; margin-bottom: 26px; }
.sv-cta h2 span { color: var(--paper); text-shadow: 3px 3px 0 var(--ink); }
.sv-cta p { max-width: 600px; margin: 0 auto 36px; font-size: 1.2rem; font-weight: 600; line-height: 1.5; }

/* footer */
.app footer { background: var(--paper); border-top: 2px solid var(--ink); padding: 90px 5vw 30px; }
.wh-fgrid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; padding-bottom: 70px; }
.wh-fgrid h4 { font: 500 12px "DM Mono"; margin: 0 0 16px; }
.wh-fgrid p, .wh-fgrid a { display: block; font-weight: 700; margin: 0 0 8px; }
.wh-fgrid a:hover { color: var(--orange); }
.footer-top { display: flex; justify-content: space-between; align-items: flex-start; padding-bottom: 80px; }
.footer-top p { font: 500 12px "DM Mono"; }
.footer-top a { font: var(--dw) clamp(3rem, 7vw, 7rem)/.88 var(--display); letter-spacing: -.05em; text-align: right; }
.footer-top a:hover { color: var(--orange); }
.footer-bottom { border-top: 2px solid var(--ink); padding-top: 22px; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px; font: 500 10px "DM Mono"; }
.app :focus-visible { outline: 3px solid var(--ink); outline-offset: 3px; }

@media (max-width: 900px) {
  .sv-card { grid-template-columns: 1fr; }
  .sv-steps { grid-template-columns: 1fr; }
}
@media (max-width: 800px) {
  .wh-h2 { font-size: 2.6rem; }
  .sv-hero { padding: 50px 20px 60px 54px; }
  .sv-sticker { display: none; }
  .sv-services, .sv-how, .wh-results { padding-left: 54px; padding-right: 20px; }
  .sv-cta { padding: 90px 20px 75px 54px; }
  .sv-cta h2 { font-size: 2.8rem; }
  .app footer { padding: 70px 20px 25px 54px; }
  .wh-fgrid { grid-template-columns: 1fr; }
  .footer-top { display: block; }
  .footer-top a { display: block; margin-top: 40px; text-align: left; font-size: 3.2rem; }
}
@media (max-width: 700px) { .wh-stats { grid-template-columns: 1fr; } }
@media (prefers-reduced-motion: reduce) {
  .app *, .app *::before, .app *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; scroll-behavior: auto !important; }
  .wh-stat, .sv-card { opacity: 1; translate: none; }
}
`;

/** Fires once, the first time the element scrolls into view. */
function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen] as const;
}

/** Number that counts up once it scrolls into view (respects reduced motion). */
function CountUp({ to, prefix, suffix, active }: { to: number; prefix: string; suffix: string; active: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(to); return; }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min((t - t0) / 1400, 1);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, to]);
  return <>{prefix}{n}{suffix}</>;
}

/** Pop-up with the detail behind a result. Esc, backdrop click or the X closes it. */
function ResultModal({ r, onClose }: { r: Result; onClose: () => void }) {
  const [go, setGo] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const max = Math.max(r.fromNum, r.toNum);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onCloseRef.current(); };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const t = setTimeout(() => setGo(true), 80);
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; clearTimeout(t); };
  }, []);

  const fmt = (n: number) => `${r.numPrefix}${n.toLocaleString("en-AU", { minimumFractionDigits: r.numPrefix ? 2 : 0 })} ${r.unit}`;
  const rows = [{ name: "Before", num: r.fromNum, fill: "rgba(128,128,128,.55)" }, { name: "After", num: r.toNum, fill: "var(--pink)" }];

  return (
    <div className="wh-modal" onClick={onClose}>
      <div className="wh-dialog" role="dialog" aria-modal="true" aria-labelledby={`rt-${r.id}`} onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} className="wh-x" onClick={onClose} aria-label="Close">+</button>
        <span className="mini-label">{r.tag.toUpperCase()}</span>
        <h3 id={`rt-${r.id}`}>{r.prefix}{r.value}{r.suffix}</h3>
        <p style={{ fontWeight: 700, margin: "0 0 24px" }}>{r.label}</p>
        {rows.map((row) => (
          <div className="wh-bar-row" key={row.name}>
            <div><span>{row.name}</span><span>{fmt(row.num)}</span></div>
            <div className="wh-track"><div className="wh-fill" style={{ width: go ? `${Math.max((row.num / max) * 100, 4)}%` : 0, background: row.fill }} /></div>
          </div>
        ))}
        {r.extra && <p style={{ fontWeight: 800, margin: "16px 0 24px" }}>{r.extra}</p>}
        <span className="mini-label">WHAT I DID</span>
        <ul>{r.how.map((h) => <li key={h}>{h}</li>)}</ul>
        <Link href="/contact" className="button-dark">WANT THIS FOR YOUR BUSINESS? <Arrow /></Link>
      </div>
    </div>
  );
}

export default function Services() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [listRef, listSeen] = useInView<HTMLDivElement>(0.05);
  const [statsRef, statsSeen] = useInView<HTMLDivElement>(0.25);
  const open = RESULTS.find((r) => r.id === openId) ?? null;

  // Page title + description (what shows in the browser tab and on Google)
  useEffect(() => {
    document.title = "Services | Workhorse Marketing Consultant, Sydney";
    document.querySelector('meta[name="description"]')?.setAttribute("content",
      "Marketing strategy, Google paid search, Meta paid social and monthly reporting for Sydney small businesses. One consultant, no agency layers.");
  }, []);

  return (
    <div className="app">
      <style>{css}</style>

      <main>
        {/* Hero */}
        <section className="sv-hero">
          <div className="sv-hero-in">
            <div className="section-tag">[ SERVICES ]</div>
            <h1>HERE'S WHAT I DO.<br /><em>EASY TO DIGEST</em></h1>
            <p className="sv-lede">I help small businesses get found, get more enquiries and see exactly where every ad dollar goes. Four things, no jargon.</p>
            <div className="sv-actions">
              <Link href="/contact" className="button-dark">LET'S TALK <Arrow /></Link>
              <Link href="/about" className="button-light">ABOUT ME <Arrow /></Link>
            </div>
          </div>
          <div className="sv-sticker" aria-hidden="true">FOUR<br />THINGS.<br />NO JARGON.</div>
        </section>

        {/* The four services: one open content block each */}
        <section className="sv-services">
          <span className="section-tag">[ WHAT I DO ]</span>
          <h2 className="wh-h2" style={{ marginTop: 18 }}>FOUR WAYS<br /><em>I HELP.</em></h2>
          <div ref={listRef} className={`sv-list${listSeen ? " in-view" : ""}`}>
            {SERVICES_DETAIL_DATA.map((svc, i) => (
              <article key={svc.id} className="sv-card" style={{ "--bg": svc.bg, "--fg": svc.fg, "--tx": svc.tx, "--badge-bg": svc.badgeBg, "--badge-fg": svc.badgeFg, "--i": i } as CSSProperties}>
                <div>
                  <span className="sv-badge">{svc.number}</span>
                  <span className="mini-label">{svc.tag}</span>
                  <h3>{svc.title}</h3>
                  <p className="sv-intro">{svc.intro}</p>
                </div>
                <div className="sv-groups">
                  {svc.groups.map((group) => (
                    <div className="sv-group" key={group.label ?? "default"}>
                      {group.label && <h4>{group.label}</h4>}
                      <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* How it works + not-for-me note */}
        <section className="sv-how">
          <span className="section-tag">[ HOW IT WORKS ]</span>
          <h2 className="wh-h2" style={{ marginTop: 18 }}>THREE STEPS.<br /><em>NO SURPRISES.</em></h2>
          <div className="sv-steps">
            {STEPS.map((s) => (
              <div key={s.number} className="sv-step" style={{ "--bg": s.bg, "--badge-bg": s.badgeBg, "--badge-fg": s.badgeFg } as CSSProperties}>
                <span className="sv-badge">{s.number}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
          <div className="sv-note">
            <span className="mini-label">NEED DESIGN, A WEBSITE OR SOCIAL POSTING?</span>
            <p>I'm not a graphic designer, I don't build or fix websites, and I don't do day-to-day social posting. I'll tell you straight when you need one of those, and I'll put you in touch with the right people, help source photography and videography, and write the briefs so it's done properly.</p>
          </div>
        </section>

        {/* Results: count-up cards with pop-up detail */}
        <section className="wh-results">
          <span className="section-tag">[ RESULTS ]</span>
          <h2 className="wh-h2" style={{ marginTop: 18 }}>NUMBERS,<br /><em>NOT PROMISES.</em></h2>
          <p className="sv-results-lede">Real results from my work leading marketing for a multi-site business. Tap a number to see what changed.</p>
          <div ref={statsRef} className={`wh-stats${statsSeen ? " in-view" : ""}`}>
            {RESULTS.map((r, i) => (
              <button key={r.id} className="wh-stat" onClick={() => setOpenId(r.id)} style={{ "--bg": r.bg, "--fg": r.fg, "--i": i } as CSSProperties} aria-label={`${r.prefix}${r.value}${r.suffix} ${r.label}. Open details`}>
                <small>{r.tag}</small>
                <b><CountUp to={r.value} prefix={r.prefix} suffix={r.suffix} active={statsSeen} /></b>
                <span>{r.label}</span>
                <i>SEE WHAT CHANGED ↗</i>
              </button>
            ))}
          </div>
          <p className="wh-note">Results from my contracted work leading marketing for a multi-site business. Client details withheld.</p>
          {open && <ResultModal key={open.id} r={open} onClose={() => setOpenId(null)} />}
        </section>

        {/* CTA */}
        <section className="sv-cta">
          <h2>READY TO<br /><span>GET STARTED?</span></h2>
          <p>Drop me a line. No pitch decks, no discovery calls that go nowhere, just a straight conversation about your business.</p>
          <Link href="/contact" className="button-dark">LET'S TALK <Arrow /></Link>
        </section>
      </main>

      <footer>
        <div className="wh-fgrid">
          <div><h4>SERVICES</h4>{FOOTER_SERVICES.map((item) => <Link key={item} href="/services">{item}</Link>)}</div>
          <div><h4>GET IN TOUCH</h4><a href="mailto:helloworkhorseco@gmail.com">helloworkhorseco@gmail.com</a><p>Based in Sydney.</p></div>
          <div><h4>FOLLOW</h4>{["Instagram", "LinkedIn", "TikTok"].map((p) => <p key={p}>{p}</p>)}</div>
        </div>
        <div className="footer-top">
          <p>MARKETING CONSULTANT FOR SMALL BUSINESS</p>
          <Link href="/contact">LET'S TALK</Link>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} WORKHORSE MARKETING. ALL RIGHTS RESERVED.</span>
          <span>MARKETING CONSULTANT FOR SMALL BUSINESS</span>
        </div>
      </footer>
    </div>
  );
}
