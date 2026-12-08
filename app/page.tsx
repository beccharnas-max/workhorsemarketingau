
"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";

const beccImage = "/main.PNG";
const contentPhoto = "/image1.jpg";
const photo2160 = "/contentimage.jpg";
const photo566 = "/Laptop1.jpg";
const image1 = "/becc.png";
const image2 = "/chair1.jpg";
const image3 = "/Beccmaincrop.jpg";

/* Self-contained: all the Boredom Project styles are embedded below, so there is no CSS file to import.
   Tailwind is not required for this page. */

const CAROUSEL_IMAGES = [photo566, photo2160, image1, image2, image3];
const Arrow = () => <span aria-hidden="true">↗</span>;

/* Hero wall: how many rows of WORKHORSE, and how many words per row. */
const WALL_ROWS = 8;
const WALL_WORDS = 5;

/* "Sound familiar?" chips become the falling pills that follow the cursor.
   home = resting spot (fx across 0-1, rot tilt; each pill gets its own row so none overlap); follow = how quickly it eases; drift = how far it slides sideways toward the cursor. */
const pills = [
  { label: "QUIET MONTHS", color: "var(--acid)", home: { fx: 0.04, rot: -3 }, follow: 0.07, drift: 160 },
  { label: "NOT SURE HOW TO REACH THE RIGHT PEOPLE", color: "var(--pink)", home: { fx: 0.3, rot: 2.5 }, follow: 0.05, drift: 240 },
  { label: "ENQUIRIES THAT GO NOWHERE", color: "var(--blue)", home: { fx: 0.1, rot: -2 }, follow: 0.036, drift: 190 },
  { label: "SYDNEY & SURROUNDS BASED", color: "var(--orange)", home: { fx: 0.55, rot: 3 }, follow: 0.026, drift: 280 },
];

const SERVICES_DATA = [
  { id: "plan", kicker: "PLAN", title: "Marketing Strategy & Planning", color: "var(--acid)",
    text: "Marketing strategy built around your business, so you grow and show up in the right places, not everywhere. I also work out what to spend and what to expect back.",
    includes: "Strategy & planning · Audience & competitor research · Budgeting & forecasting · Part-time marketing lead" },
  { id: "search", kicker: "ADS", title: "Paid Search", color: "var(--pink)",
    text: "When someone searches for what you do, your ad is right there. I plan, set up and run Google Responsive Search campaigns built to bring in calls, enquiries and bookings, not just clicks.",
    includes: "Google Responsive Search Ads (PPC) · Keyword research · Search term reviews · Landing page briefs & conversion audits" },
  { id: "social", kicker: "ADS", title: "Paid Social", color: "var(--blue)",
    text: "I plan, set up and run your Meta campaigns from first idea to launch to results. Built to put you in front of the right people and bring in leads and sales, not just likes.",
    includes: "Meta (Facebook & Instagram) campaigns · Audience analysis · Ad creative direction · Lead capture & follow-up · Brand campaigns" },
  { id: "numbers", kicker: "NUMBERS", title: "Tracking, Reporting & Optimisation", color: "var(--orange)",
    text: "I set up Google Analytics properly, so you can see which ads and channels drive real results. Each month you get an easy to digest report, and I use the data to cut what isn't working and put more into what is.",
    includes: "Tracking & analytics · Cost per lead · Ad spend optimisation · Monthly reporting" },
];

const FAQS = [
  { q: "How many leads will I get?", a: "It depends on your business, your area and your budget, so I won't promise a number before I've seen your data. I set a realistic target from your own results, then report against it every month." },
  { q: "How much should I spend on ads?", a: "I work backwards from what a new customer is worth to you and what you can afford to pay for an enquiry. Usually that means starting with a test, keeping what works and scaling from there." },
  { q: "How do I know the leads are any good?", a: "More leads isn't the goal; better ones are. Once you tell me which enquiries were good, I use that to find more people like them, instead of chasing the cheapest forms." },
  { q: "How will I know where my money is going?", a: "Every call, form and booking is tracked back to the ad that produced it. Each month you get a plain-English report: what you spent, what came back and what I'm changing next." },
  { q: "Do I need a new website?", a: "Usually not. I work with what you've got. If your site is holding results back I'll tell you straight, but I don't build or fix websites myself." },
  { q: "Will I own my ad accounts?", a: "Yes. Your ad accounts, tracking and data stay yours, always." },
];

// Client details stay anonymous. Check each "how" line matches what actually happened before publishing.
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

const css = `
@import url("https://fonts.googleapis.com/css2?family=Anton&family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&family=Source+Code+Pro:wght@600;700;800&family=Titan+One&display=swap");

/* ---------- Boredom Project globals (scoped to this page) ---------- */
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
.app h1, .app h2, .app h3, .app p, .app figure { margin: 0; }

/* This page has its own footer, so hide the layout's while it is showing */
footer:not(.app *) { display: none !important; }

.button-dark, .button-light { display: inline-flex; justify-content: center; align-items: center; gap: 28px; border: 2px solid var(--ink); padding: 14px 18px; font: 500 12px "DM Mono", monospace; transition: transform .2s, box-shadow .2s; }
.button-dark:hover, .button-light:hover { transform: translate(-2px, -2px); box-shadow: 6px 6px 0 var(--ink); }
.app .button-dark { background: var(--ink); color: var(--paper); }
.app .button-light { background: var(--paper); color: var(--ink); }

.section-tag, .mini-label { font: 500 12px "DM Mono", monospace; letter-spacing: .05em; }

/* hero: static wall of WORKHORSE that slides out on scroll, and a blob that rolls away.
   --w (wall) and --b (blob) are set from scroll progress in Home(). Colours come from the site palette (--ink, --paper, --acid, --pink, --blue), so the colour toggle changes them too. */
.hh-hero {
  --hh-bg: var(--paper, #f6f2e9); --hh-ink: var(--ink, #121212);
  --hh-blob: var(--pink, #ff7eb6); --hh-soft: var(--acid, #ffe062); --hh-deep: var(--blue, #6a75ff); --hh-on: var(--paper, #f6f2e9); --hh-btn: var(--ink, #121212);
  position: relative; background: var(--hh-bg); color: var(--hh-ink); transition: background-color .4s;
}
.hh-stage { position: relative; height: calc(100svh - 4.5rem); overflow: hidden; display: grid; place-items: center; padding: 3rem 1.5rem; background: var(--hh-bg); transition: background-color .4s; }

.hh-wall { position: absolute; inset: 0; z-index: 0; display: flex; flex-direction: column; pointer-events: none; user-select: none; }
.hh-line { overflow: hidden; flex: none; opacity: calc(1 - var(--w, 0) * .7); }
.hh-track { display: flex; width: max-content; font-size: clamp(5.5rem, 11.2vw, 11rem); will-change: transform; }
.hh-line:nth-child(odd) .hh-track { transform: translate3d(calc(var(--w, 0) * -100% * (1 + var(--i) * .06)), 0, 0); }
.hh-line:nth-child(even) .hh-track { margin-left: -2.2em; transform: translate3d(calc(var(--w, 0) * 100% * (1 + var(--i) * .06)), 0, 0); }
.hh-word { flex: none; padding-right: .1em; font: 400 1em/.93 "Anton", sans-serif; letter-spacing: -.005em; text-transform: uppercase; white-space: nowrap; color: var(--hh-ink); }

.hh-blob { --hh-shape: 52% 48% 50% 50% / 52% 50% 50% 48%; position: relative; z-index: 2; isolation: isolate; display: flex; flex-direction: column; align-items: center; justify-content: center; aspect-ratio: 1.2 / 1; width: min(100%, 720px, calc((100svh - 9rem) * 1.2)); padding: clamp(2.5rem, 5vw, 4.5rem) clamp(2rem, 6vw, 5rem); text-align: center; color: var(--hh-on); will-change: transform; transform: translate3d(calc(var(--b, 0) * 120vw), 0, 0) rotate(calc(var(--b, 0) * 560deg)); }
.hh-blob::before, .hh-blob::after { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: var(--hh-shape); transition: background-color .4s; }
.hh-blob::before { background: var(--hh-deep); transform: translate(14px, 28px); }
.hh-blob::after { background: var(--hh-blob); box-shadow: 0 26px 80px rgba(20, 0, 10, .4); }

.hh-hero .hh-kicker { margin: 0; font: 500 12px/1.4 "DM Mono", monospace; letter-spacing: .05em; text-transform: uppercase; color: var(--hh-ink); }
.hh-hero .hh-title { margin: 1.1rem auto 1.7rem; max-width: 11em; font: var(--dw) clamp(2rem, 4.6vw, 3.8rem)/.95 var(--display); letter-spacing: -.03em; text-transform: uppercase; color: var(--hh-on); paint-order: stroke fill; text-shadow: 3px 3px 0 var(--hh-ink); }
.hh-hero .hh-title span { display: block; }
.hh-hero .hh-title .hh-title-2 { color: var(--hh-soft); }

.hh-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: .9rem; }
.hh-hero a.hh-btn { display: inline-flex; align-items: center; justify-content: center; gap: 14px; padding: 14px 20px; border: 2px solid var(--hh-ink); border-radius: 999px; font: 500 12px "DM Mono", monospace; letter-spacing: .05em; text-transform: uppercase; transition: transform .2s, box-shadow .2s; }
.hh-hero a.hh-btn:hover { transform: translate(-2px, -2px); box-shadow: 4px 4px 0 var(--hh-ink); }
.hh-hero a.hh-btn-solid { background: var(--hh-soft); color: var(--hh-btn); }
.hh-hero a.hh-btn-ghost { background: transparent; color: var(--hh-ink); }
.hh-hero a.hh-btn:focus-visible { outline: 3px solid var(--hh-ink); outline-offset: 3px; }

.hh-sticker { position: absolute; z-index: 3; top: 1%; right: -4%; width: clamp(6.2rem, 11vw, 8.5rem); aspect-ratio: 1; display: grid; place-items: center; padding: .6rem; text-align: center; border: 2px solid var(--hh-ink); border-radius: 50%; background: var(--hh-soft); color: var(--hh-ink); font-weight: 800; font-size: clamp(.7rem, 1.05vw, .9rem); line-height: 1.05; text-transform: uppercase; rotate: 12deg; animation: hhStamp .7s cubic-bezier(.3, 1.6, .5, 1) .6s both; transition: background-color .4s; }
@keyframes hhStamp { from { scale: 0; rotate: -20deg; } }

/* about (dark intro block) */
.intro { position: relative; padding: clamp(3rem, 6vw, 5.5rem) 5vw; background: var(--ink); color: var(--paper); overflow: hidden; }
.intro-top { display: grid; grid-template-columns: 36% 64%; gap: 4vw; align-items: center; }
.intro-left { position: relative; }
.intro-photo { margin-top: 24px; max-width: 380px; background: var(--paper); border: 2px solid var(--ink); padding: 10px 10px 15px; box-shadow: 7px 7px 0 var(--acid); rotate: -3deg; }
.intro-photo img { width: 100%; aspect-ratio: 4/5; object-fit: cover; display: block; border: 1px solid var(--ink); filter: saturate(1.15) contrast(1.05); }
.intro-sticker { position: absolute; right: 4%; bottom: -1.2rem; width: clamp(6.5rem, 10vw, 9.5rem); aspect-ratio: 1; display: grid; place-items: center; text-align: center; font-weight: 900; font-size: clamp(.8rem, 1.25vw, 1.2rem); line-height: 1; color: var(--ink); background: var(--pink); border: 4px solid var(--paper); rotate: -12deg; scale: 0; pointer-events: none; z-index: 2; }
.intro-sticker::before { content: ""; position: absolute; inset: 8px; border: 2px dashed var(--ink); }
.intro.in-view .intro-sticker { animation: whStamp .8s cubic-bezier(.3,1.6,.5,1) .9s both, whTilt 3.2s ease-in-out 1.7s infinite alternate; }
@keyframes whStamp { to { scale: 1; } }
@keyframes whTilt { 0% { rotate: -12deg; } 100% { rotate: 12deg; } }
.wh-h2 { font: var(--dw) clamp(2.6rem, 6vw, 6.4rem)/.92 var(--display); letter-spacing: -.04em; margin: 0 0 32px; }
.wh-h2 em { font-style: normal; color: var(--orange); }
.intro .wh-h2 em { color: var(--acid); }
.intro-copy p { max-width: 640px; font-size: clamp(1.1rem, 1.8vw, 1.5rem); line-height: 1.45; font-weight: 600; }
.text-link { display: inline-block; margin-top: 32px; border-bottom: 2px solid; padding-bottom: 4px; font: 500 13px "DM Mono"; }
.intro .text-link { color: var(--acid); }
.intro .text-link:hover { color: var(--pink); }

/* sound familiar: falling pills */
.for-you.pill-zone { position: relative; overflow: hidden; padding: clamp(60px, 8vw, 100px) 4vw; background: var(--paper); color: var(--ink); }
.for-you-title { position: relative; z-index: 1; margin-bottom: clamp(2rem, 4vw, 3rem); }
.for-you-title .section-tag { display: block; margin-bottom: 18px; }
.for-you-title .wh-h2 { width: 100%; margin-bottom: 0; font-size: clamp(2.2rem, 5vw, 5rem); }
.for-you-note { width: 100%; max-width: 34rem; margin: clamp(1.25rem, 3vw, 2rem) 0 0; font-size: clamp(.95rem, 1.3vw, 1.15rem); font-weight: 600; line-height: 1.5; }
.for-you-note .button-dark { margin-top: 22px; }
.pill-field { position: relative; z-index: 2; display: flex; flex-wrap: wrap; gap: .8rem; }
.pill { display: inline-block; padding: .55em 1.4em; border: 3px solid var(--ink); border-radius: 999px; background: var(--pill); color: var(--ink); box-shadow: 4px 4px 0 var(--ink); font-weight: 800; font-size: clamp(1rem, 2.4vw, 2rem); line-height: 1.1; letter-spacing: .02em; user-select: none; }
.pill-zone.is-animated { min-height: 40rem; }
.pill-zone.is-animated .pill-field { position: absolute; inset: 0; display: block; pointer-events: none; }
.pill-zone.is-animated .pill { position: absolute; left: 0; top: 0; opacity: 0; white-space: nowrap; will-change: transform; }

/* results */
.wh-results { padding: clamp(70px, 9vw, 120px) 4vw; background: var(--acid); border-block: 2px solid var(--ink); }
.wh-results .wh-h2 em { color: var(--blue); text-shadow: 3px 3px 0 var(--ink); }
.wh-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-top: 40px; padding-bottom: 20px; }
.wh-stat { --r: -2deg; display: flex; flex-direction: column; gap: 10px; text-align: left; padding: 22px 20px 18px; background: var(--bg); color: var(--fg); border: 2px solid var(--ink); box-shadow: 7px 7px 0 var(--ink); opacity: 0; transition: transform .2s, box-shadow .2s; }
.wh-stat:nth-child(2) { --r: 2deg; } .wh-stat:nth-child(3) { --r: -1deg; } .wh-stat:nth-child(4) { --r: 2.5deg; }
.wh-stats.in-view .wh-stat { animation: whBounce .8s cubic-bezier(.34,1.56,.64,1) both; animation-delay: calc(var(--i) * 140ms); }
@keyframes whBounce { 0% { opacity: 0; scale: .72; rotate: -8deg; translate: 0 140px; } 100% { opacity: 1; scale: 1; rotate: var(--r); translate: 0 0; } }
.wh-stat:hover { transform: translate(-3px, -3px); box-shadow: 10px 10px 0 var(--ink); }
.wh-stat small { align-self: flex-start; font: 500 10px "DM Mono"; letter-spacing: .08em; text-transform: uppercase; border: 1.5px solid currentColor; border-radius: 99px; padding: 4px 10px; }
.wh-stat b { font: var(--dw) clamp(2.6rem, 4.4vw, 4rem)/.95 var(--display); letter-spacing: -.03em; }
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

/* services */
.wh-services { padding: clamp(70px, 9vw, 120px) 4vw; background: var(--paper); }
.wh-services-lede { max-width: 34rem; font-size: 1.15rem; font-weight: 600; line-height: 1.5; }
.sc-grid { max-width: 1200px; margin: 48px 0 0; display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
.sc-card { --rot: -.8deg; display: flex; flex-direction: column; gap: 14px; padding: clamp(1.4rem, 2.4vw, 2.2rem); background: var(--c); color: var(--ink); border: 3px solid var(--ink); border-radius: 20px; box-shadow: 6px 6px 0 var(--ink); opacity: 0; translate: 0 70px; rotate: 4deg; transition: box-shadow .2s, transform .2s; }
.sc-card:nth-child(even) { --rot: .8deg; }
.sc-grid.in-view .sc-card { animation: scRise .8s cubic-bezier(.3,1.4,.5,1) both; animation-delay: calc(var(--i) * 120ms); }
@keyframes scRise { 0% { opacity: 0; translate: 0 70px; rotate: 4deg; } 100% { opacity: 1; translate: 0 0; rotate: var(--rot); } }
.sc-card:hover { transform: translate(-3px, -3px); box-shadow: 10px 10px 0 var(--ink); }
.sc-card h3 { font: var(--dw) clamp(1.5rem, 2.6vw, 2.2rem)/1 var(--display); text-transform: uppercase; }
.sc-card p { font-weight: 600; line-height: 1.55; flex-grow: 1; }
.sc-card small { border-top: 2px solid var(--ink); padding-top: 12px; font: 500 11px/1.6 "DM Mono"; }

/* content & creative */
.wh-creative { padding: clamp(60px, 8vw, 100px) 5vw; background: var(--blue); color: var(--paper); border-block: 2px solid var(--ink); }
.wh-creative-in { display: grid; grid-template-columns: 1fr 1fr; gap: 6vw; align-items: center; }
.wh-creative p { font-size: clamp(1.05rem, 1.6vw, 1.3rem); font-weight: 600; line-height: 1.55; max-width: 560px; }
.wh-creative .wh-h2 { font-size: clamp(2.2rem, 4.4vw, 4.4rem); color: var(--paper); text-shadow: 4px 4px 0 var(--ink); margin: 18px 0 22px; }
.wh-frame { background: var(--paper); border: 2px solid var(--ink); padding: 10px 10px 15px; box-shadow: 8px 8px 0 var(--ink); rotate: 2deg; }
.wh-frame img { width: 100%; aspect-ratio: 4/3; object-fit: cover; display: block; border: 1px solid var(--ink); }

/* faq */
.wh-faq { display: grid; grid-template-columns: .9fr 1.1fr; gap: 6vw; padding: clamp(70px, 9vw, 120px) 5vw; background: var(--ink); color: var(--paper); }
.wh-faq .wh-h2 em { color: var(--acid); }
.wh-list { border-top: 2px solid var(--paper); }
.wh-qi { border-bottom: 2px solid var(--paper); }
.wh-q { width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 1rem; padding: 1.15rem 0; background: none; border: 0; color: inherit; text-align: left; font: 700 clamp(1rem, 1.5vw, 1.25rem) "DM Mono", monospace; }
.wh-q:hover .wh-qt { color: var(--acid); }
.wh-q:focus-visible { outline: 3px solid var(--acid); outline-offset: 2px; }
.wh-plus { font-size: 1.6rem; line-height: 1; transition: rotate .25s; }
.wh-qi.open .wh-plus { rotate: 45deg; }
.wh-a { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .3s ease; }
.wh-qi.open .wh-a { grid-template-rows: 1fr; }
.wh-a > div { overflow: hidden; }
.wh-a p { margin: 0 0 1.25rem; max-width: 34rem; font-weight: 600; line-height: 1.6; opacity: .88; }

/* the deal */
.truth { padding: clamp(80px, 9vw, 110px) 8vw; background: var(--pink); position: relative; text-align: center; border-top: 2px solid var(--ink); }
.truth h2 { font: var(--dw) clamp(3rem, 7vw, 7.6rem)/.9 var(--display); letter-spacing: -.04em; margin-bottom: 30px; }
.truth h2 span { color: var(--paper); text-shadow: 3px 3px 0 var(--ink); }
.truth p { max-width: 640px; margin: 0 auto 38px; font-size: 1.2rem; font-weight: 600; }
.truth-badge { position: absolute; left: 5%; top: 50px; border: 2px solid var(--ink); border-radius: 50%; padding: 20px 15px; font: 500 11px "DM Mono"; transform: rotate(-15deg); background: var(--acid); }

/* image strip */
.wh-strip { background: var(--acid); border-block: 2px solid var(--ink); overflow: hidden; padding: 36px 0; }
.wh-row { display: flex; width: max-content; animation: whScroll 60s linear infinite; }
.wh-strip:hover .wh-row { animation-play-state: paused; }
.wh-row > div { display: flex; gap: 26px; padding-right: 26px; }
.wh-row figure { flex-shrink: 0; width: clamp(220px, 24vw, 340px); background: var(--paper); border: 2px solid var(--ink); padding: 8px 8px 12px; box-shadow: 6px 6px 0 var(--ink); }
.wh-row figure:nth-child(odd) { rotate: -2deg; } .wh-row figure:nth-child(even) { rotate: 1.5deg; translate: 0 8px; }
.wh-row img { width: 100%; aspect-ratio: 3/2; object-fit: cover; display: block; border: 1px solid var(--ink); }
@keyframes whScroll { to { transform: translateX(-50%); } }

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

/* ---------- Homepage preloader ---------- */
.wh-preloader {
  position: fixed;
  inset: 0;
  z-index: 99999;
  display: grid;
  place-items: center;
  background: #FFF7FA;
  animation: whPreloaderFade .35s ease 1.65s forwards;
}

.wh-preloader-spinner {
  width: 27px;
  height: 27px;
  border: 3px solid rgba(255, 238, 140, .28);
  border-top-color: #FFEE8C;
  border-right-color: #FFEE8C;
  border-radius: 50%;
  animation: whPreloaderSpin .75s linear infinite;
}

@keyframes whPreloaderSpin {
  to { transform: rotate(360deg); }
}

@keyframes whPreloaderFade {
  to { opacity: 0; visibility: hidden; }
}

@media (max-width: 900px) {
  .intro-top { grid-template-columns: 1fr; }
  .wh-stats { grid-template-columns: 1fr 1fr; }
  .wh-creative-in, .wh-faq { grid-template-columns: 1fr; gap: 40px; }
}
@media (max-width: 800px) {
  .hh-stage { padding: 2.5rem 1rem 3rem 3.5rem; }
  .hh-sticker { right: -2%; top: -1.5rem; }
  .intro { padding: 60px 20px 60px 54px; }
  .intro-sticker { display: none; }
  .for-you.pill-zone { padding: 75px 20px 75px 54px; }
  .for-you-title { display: block; }
  .for-you-title .wh-h2, .for-you-note { width: 100%; max-width: none; margin-left: 0; }
  .wh-h2 { font-size: 2.6rem; }
  .wh-results, .wh-services, .wh-creative, .wh-faq { padding-left: 54px; padding-right: 20px; }
  .sc-grid { grid-template-columns: 1fr; }
  .truth { padding: 90px 20px 75px 54px; }
  .truth-badge { top: 20px; left: 54px; }
  .truth h2 { font-size: 2.8rem; }
  .app footer { padding: 70px 20px 25px 54px; }
  .wh-fgrid { grid-template-columns: 1fr; }
  .footer-top { display: block; }
  .footer-top a { display: block; margin-top: 40px; text-align: left; font-size: 3.2rem; }
}
@media (max-width: 480px) { .wh-stats { grid-template-columns: 1fr; } }
@media (prefers-reduced-motion: reduce) {
  .app *, .app *::before, .app *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; scroll-behavior: auto !important; }
  .hh-sticker { animation: none !important; }
  .wh-stat, .sc-card { opacity: 1; translate: none; }
  .intro-sticker { scale: 1; }
  .wh-row { animation: none; }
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

export default function Home() {
  const [showPreloader, setShowPreloader] = useState(true);
  const [openResult, setOpenResult] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState(0);

  const [introRef, introSeen] = useInView<HTMLElement>(0.3);
  const [statsRef, statsSeen] = useInView<HTMLDivElement>(0.25);
  const [cardsRef, cardsSeen] = useInView<HTMLDivElement>(0.15);

  // Show the homepage preloader for two seconds on page load.
  useEffect(() => {
    const timer = window.setTimeout(() => setShowPreloader(false), 2000);
    return () => window.clearTimeout(timer);
  }, []);

  // Hero: scroll progress drives the wall sliding out (--w) and the blob rolling away (--b)
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const hero = heroRef.current;
    const stage = stageRef.current;
    if (!hero || !stage) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    const update = () => {
      raf = 0;
      let p = 0;
      if (!reduced.matches) {
        const navH = parseFloat(getComputedStyle(document.documentElement).fontSize) * 4.5;
        const range = stage.offsetHeight * 0.85;
        p = Math.min(Math.max((navH - hero.getBoundingClientRect().top) / range, 0), 1);
      }
      stage.style.setProperty("--w", Math.min(p * 1.25, 1).toFixed(4));
      stage.style.setProperty("--b", Math.pow(p, 1.6).toFixed(4));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Page title and description
  useEffect(() => {
    document.title = "Workhorse | Marketing Consultant for Small Business, Sydney";
    document.querySelector('meta[name="description"]')?.setAttribute("content",
      "Sydney marketing consultant for small businesses. Get found locally, get more enquiries and see where every ad dollar goes. No agency layers.");
  }, []);

  // "Sound familiar?" falling pills
  const [zoneRef, zoneSeen] = useInView<HTMLElement>(0.25);
  const titleRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [pillsAnimated, setPillsAnimated] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const small = window.matchMedia("(max-width: 800px)");
    const check = () => setPillsAnimated(!reduced.matches && !small.matches);
    check();
    reduced.addEventListener?.("change", check);
    small.addEventListener?.("change", check);
    return () => { reduced.removeEventListener?.("change", check); small.removeEventListener?.("change", check); };
  }, []);

  useEffect(() => {
    const zone = zoneRef.current;
    const title = titleRef.current;
    if (!pillsAnimated || !zoneSeen || !zone || !title) return;
    const els = pillRefs.current.filter((el): el is HTMLDivElement => el !== null);
    if (els.length !== pills.length) return;

    type P = { el: HTMLDivElement; w: number; h: number; hx: number; hy: number; hrot: number; drift: number; follow: number; x: number; y: number; vy: number; rot: number; state: "waiting" | "falling" | "landed" };
    const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
    const list: P[] = els.map((el, i) => ({ el, w: 0, h: 0, hx: 0, hy: 0, hrot: pills[i].home.rot, drift: pills[i].drift, follow: pills[i].follow, x: 0, y: 0, vy: 0, rot: pills[i].home.rot, state: "waiting" as const }));

    let width = 0;
    const measure = () => {
      width = zone.clientWidth;
      const titleBottom = title.offsetTop + title.offsetHeight;
      list.forEach((p) => { p.w = p.el.offsetWidth; p.h = p.el.offsetHeight; });
      // one row per pill, spaced by the tallest pill so none can overlap
      const rowH = Math.max(...list.map((p) => p.h)) + 30;
      list.forEach((p, i) => {
        p.hx = pills[i].home.fx * Math.max(width - p.w, 0);
        p.hy = titleBottom + 16 + i * rowH;
      });
      zone.style.minHeight = `${titleBottom + 16 + list.length * rowH + 40}px`;
    };
    measure();

    list.forEach((p) => {
      p.x = p.hx;
      p.y = -p.h - 80;
      p.el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) rotate(${p.rot}deg)`;
      p.el.style.opacity = "1";
    });

    const pointer = { x: 0, y: 0, inside: false };
    const onMove = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; pointer.x = e.clientX; pointer.y = e.clientY; pointer.inside = true; };
    const onLeave = () => { pointer.inside = false; };
    zone.addEventListener("pointermove", onMove);
    zone.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", measure);

    const start = performance.now();
    let last = start;
    let frame = 0;
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 16.667, 2.5);
      last = now;
      const rect = zone.getBoundingClientRect();
      list.forEach((p, i) => {
        if (p.state === "waiting") {
          if (now - start < i * 220) return;
          p.state = "falling";
        }
        if (p.state === "falling") {
          p.vy += 0.9 * dt;
          p.y += p.vy * dt;
          p.x = p.hx;
          p.rot += (p.hrot - p.rot) * 0.1 * dt;
          if (p.y >= p.hy) {
            p.y = p.hy;
            if (p.vy > 6) p.vy = -p.vy * 0.38;
            else { p.vy = 0; p.state = "landed"; }
          }
        } else {
          let tx = p.hx;
          if (pointer.inside) {
            const rel = (pointer.x - rect.left) / width - 0.5;
            tx = clamp(p.hx + rel * p.drift, 0, width - p.w);
          }
          const ease = 1 - Math.pow(1 - p.follow, dt);
          const px = p.x;
          p.x += (tx - p.x) * ease;
          p.y += (p.hy - p.y) * ease;
          const lean = clamp((p.x - px) * 1.2, -4, 4);
          p.rot += (p.hrot + lean - p.rot) * 0.15 * dt;
        }
        p.el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) rotate(${p.rot}deg)`;
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      zone.removeEventListener("pointermove", onMove);
      zone.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", measure);
      list.forEach((p) => { p.el.style.transform = ""; p.el.style.opacity = ""; });
      zone.style.minHeight = "";
    };
  }, [pillsAnimated, zoneSeen, zoneRef]);

  const open = RESULTS.find((r) => r.id === openResult) ?? null;
  const strip = [...CAROUSEL_IMAGES, ...CAROUSEL_IMAGES];

  return (
    <div className="app">
      <style>{css}</style>

      {showPreloader && (
        <div className="wh-preloader" role="status" aria-label="Loading homepage">
          <span className="wh-preloader-spinner" aria-hidden="true" />
        </div>
      )}

      <main>
        {/* Hero */}
        <section ref={heroRef} className="hh-hero">
          <div ref={stageRef} className="hh-stage">
            <div className="hh-wall" aria-hidden="true">
              {Array.from({ length: WALL_ROWS }, (_, row) => (
                <div className="hh-line" key={row} style={{ "--i": row } as CSSProperties}>
                  <div className="hh-track">
                    {Array.from({ length: WALL_WORDS }, (_, w) => (
                      <span className="hh-word" key={w}>WORKHORSE</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="hh-blob">
              <p className="hh-kicker">MARKETING CONSULTANT FOR SMALL BUSINESS</p>
              <h1 className="hh-title">
                <span>Bold campaigns.</span>
                <span className="hh-title-2">No agency run-around.</span>
              </h1>
              <div className="hh-actions">
                <Link href="/contact" className="hh-btn hh-btn-solid">LET'S TALK <Arrow /></Link>
                <Link href="/services" className="hh-btn hh-btn-ghost">SEE HOW I HELP <Arrow /></Link>
              </div>
              <div className="hh-sticker">A consultant, not an agency</div>
            </div>
          </div>
        </section>

        {/* Sound familiar? */}
        <section ref={zoneRef} className={`for-you pill-zone${pillsAnimated ? " is-animated" : ""}`}>
          <div className="for-you-title" ref={titleRef}>
            <span className="section-tag">[ SOUND FAMILIAR? ]</span>
            <h2 className="wh-h2">GREAT AT WHAT YOU DO.<br /><em>NOT ENOUGH PEOPLE KNOW IT.</em></h2>
            <div className="for-you-note">
              <p>If any of these sound like your business, you don't need more noise. You need a plan that gets you found by people searching right now, and turns them into customers, not just clicks.</p>
              <Link href="/contact" className="button-dark">LET'S TALK <Arrow /></Link>
            </div>
          </div>
          <div className="pill-field" role="list">
            {pills.map((item, i) => (
              <div className="pill" role="listitem" key={item.label} ref={(el) => { pillRefs.current[i] = el; }} style={{ "--pill": item.color } as CSSProperties}>
                {item.label}
              </div>
            ))}
          </div>
        </section>

        {/* Results */}
        <section className="wh-results">
          <span className="section-tag">[ RESULTS ]</span>
          <h2 className="wh-h2" style={{ marginTop: 18 }}>NUMBERS, <em>NOT PROMISES.</em></h2>
          <Link href="/services" className="text-link" style={{ marginTop: 0 }}>SEE HOW I WORK <Arrow /></Link>
          <div ref={statsRef} className={`wh-stats${statsSeen ? " in-view" : ""}`}>
            {RESULTS.map((r, i) => (
              <button key={r.id} className="wh-stat" onClick={() => setOpenResult(r.id)} style={{ "--bg": r.bg, "--fg": r.fg, "--i": i } as CSSProperties} aria-label={`${r.prefix}${r.value}${r.suffix} ${r.label}. Open details`}>
                <small>{r.tag}</small>
                <b><CountUp to={r.value} prefix={r.prefix} suffix={r.suffix} active={statsSeen} /></b>
                <span>{r.label}</span>
                <i>SEE WHAT CHANGED ↗</i>
              </button>
            ))}
          </div>
          <p className="wh-note">Results from contracted businesses leading marketing strategy, Ads, and analytics. Client details withheld.</p>
          {open && <ResultModal key={open.id} r={open} onClose={() => setOpenResult(null)} />}
        </section>

        {/* Services */}
        <section className="wh-services">
          <span className="section-tag">[ WHAT I DO ]</span>
          <h2 className="wh-h2" style={{ marginTop: 18 }}>HERE'S WHAT CHANGES<br /><em>FOR YOUR BUSINESS.</em></h2>
          <p className="wh-services-lede">No messing around. A plan that fits, search and social campaigns that bring in enquiries, and full control of your ad spend.</p>
          <div ref={cardsRef} className={`sc-grid${cardsSeen ? " in-view" : ""}`}>
            {SERVICES_DATA.map((s, i) => (
              <article className="sc-card" key={s.id} style={{ "--c": s.color, "--i": i } as CSSProperties}>
                <span className="mini-label">{s.kicker}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <small><b>INCLUDES </b>{s.includes}</small>
              </article>
            ))}
          </div>
          <Link href="/services" className="text-link" style={{ marginTop: 48 }}>ALL SERVICES <Arrow /></Link>
        </section>

        {/* About me */}
        <section ref={introRef} className={`intro${introSeen ? " in-view" : ""}`}>
          <div className="intro-top">
            <div className="intro-left">
              <div className="section-tag">[ ABOUT ME ]</div>
              <figure className="intro-photo"><img src={beccImage} alt="Your marketing consultant" /></figure>
              <div className="intro-sticker" aria-hidden="true">ZERO<br />AGENCY<br />LAYERS</div>
            </div>
            <div className="intro-copy">
              <h2 className="wh-h2">ONE CONSULTANT.<br /><em>ZERO AGENCY LAYERS.</em></h2>
              <p>I'm a marketing consultant, not an agency. I work directly with small business owners to build a plan that fits, run the campaigns and keep a close eye on every dollar. No account managers, no hand-offs. If you're a small business based in Sydney or nearby, I'm here to help.</p>
              <Link href="/about" className="text-link">MORE ABOUT ME <Arrow /></Link>
            </div>
          </div>
        </section>

        {/* Content & creative */}
        <section className="wh-creative">
          <div className="wh-creative-in">
            <div>
              <span className="section-tag">[ CONTENT & CREATIVE ]</span>
              <h2 className="wh-h2">NEED PHOTOS OR VIDEO?</h2>
              <p>I work with some great photographers, videographers and designers. I'll always aim to put you in touch with the right people for your needs. I specialise in leading shoots, writing the briefs and working directly with my contacts.</p>
            </div>
            <figure className="wh-frame"><img src={contentPhoto} alt="Photography and video for small business" /></figure>
          </div>
        </section>

        {/* FAQ */}
        <section className="wh-faq">
          <div>
            <span className="section-tag">[ STRAIGHT ANSWERS ]</span>
            <h2 className="wh-h2" style={{ marginTop: 18 }}>QUESTIONS YOU'RE<br /><em>PROBABLY ASKING.</em></h2>
          </div>
          <div className="wh-list">
            {FAQS.map((f, i) => (
              <div key={f.q} className={`wh-qi${openFaq === i ? " open" : ""}`}>
                <button className="wh-q" type="button" id={`faq-btn-${i}`} aria-expanded={openFaq === i} aria-controls={`faq-${i}`} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                  <span className="wh-qt">{f.q}</span><span className="wh-plus" aria-hidden="true">+</span>
                </button>
                <div className="wh-a" id={`faq-${i}`} role="region" aria-labelledby={`faq-btn-${i}`}><div><p>{f.a}</p></div></div>
              </div>
            ))}
          </div>
        </section>

        {/* No bullshit */}
        <section className="truth">
          <div className="truth-badge">THE<br />DEAL</div>
          <h2>NO BULLSHIT.<br /><span>JUST RESULTS.</span></h2>
          <p>The marketing industry loves to make itself sound complicated. I don't. You'll work directly with me, and you'll always know what I'm doing, why I'm doing it, where your ad spend is going and what it's delivering. That's the whole deal.</p>
          <Link href="/contact" className="button-dark">GET IN TOUCH <Arrow /></Link>
        </section>

        {/* Image strip */}
        <section className="wh-strip" aria-label="Image gallery">
          <div className="wh-row">
            {[0, 1].map((c) => (
              <div key={c} aria-hidden={c === 1}>
                {strip.map((src, i) => <figure key={i}><img src={src} alt="" loading="lazy" /></figure>)}
              </div>
            ))}
          </div>
        </section>

      </main>

      <footer>
        <div className="wh-fgrid">
          <div><h4>SERVICES</h4>{SERVICES_DATA.map((s) => <Link key={s.id} href="/services">{s.title}</Link>)}</div>
          <div><h4>GET IN TOUCH</h4><a href="mailto:helloworkhorseco@gmail.com">helloworkhorseco@gmail.com</a><p>Based in Sydney.</p></div>
          <div><h4>FOLLOW</h4>{["Instagram", "LinkedIn", "TikTok"].map((p) => <p key={p}>{p}</p>)}</div>
        </div>
        <div className="footer-top">
          <p>MARKETING CONSULTANT FOR SMALL BUSINESS</p>
          <Link href="/contact">LET'S TALK</Link>
        </div>
        <div className="footer-bottom">
          <span>© 2026 WORKHORSE MARKETING. ALL RIGHTS RESERVED.</span>
          <span>MARKETING CONSULTANT FOR SMALL BUSINESS</span>
        </div>
      </footer>
    </div>
  );
}
