"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { EASE } from "../../components/constants";
const founderImage = "/Beccmaincrop.jpg";


const CREAM = "var(--paper)";
const BLACK = "var(--ink)";
const PINK = "var(--pink)";
const YELLOW = "var(--acid)";
const ORANGE = "var(--orange)";
const BLUE = "var(--blue)";

const CONTACT_EMAIL = "mailto:helloworkhorseco@gmail.com";

type Principle = {
  number: string;
  title: string;
  text: string;
  bg: string;
  fg: string;
  muted: string;
  accent: string;
};

const PRINCIPLES: Principle[] = [
  {
    number: "01",
    title: "Direct",
    text: "You work with me, not an account manager. One person who knows your business and your numbers.",
    bg: PINK,
    fg: BLACK,
    muted: `${BLACK}B3`,
    accent: YELLOW,
  },
  {
    number: "02",
    title: "Plain English",
    text: "No jargon, no smoke and mirrors. You'll always know what I'm doing, why I'm doing it and what it's delivering.",
    bg: YELLOW,
    fg: BLACK,
    muted: `${BLACK}B3`,
    accent: PINK,
  },
  {
    number: "03",
    title: "Every dollar tracked",
    text: "Every call, form and booking is traced back to the ad that caused it, and I cut what isn't working.",
    bg: BLUE,
    fg: BLACK,
    muted: `${BLACK}B3`,
    accent: ORANGE,
  },
];

const FOOTER_SERVICES = [
  "A plan that fits",
  "Get found",
  "Campaigns, start to finish",
  "Know your numbers, spend less",
];

const css = `
@import url("https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&family=Titan+One&display=swap");

.wh-about {
  min-height: 100vh;
  padding-top: 4.5rem;
  overflow: clip;
  background: var(--paper);
  color: var(--ink);
  font-family: "Manrope", sans-serif;
}

.wh-about *,
.wh-about *::before,
.wh-about *::after {
  box-sizing: border-box;
}

.wh-about h1,
.wh-about h2,
.wh-about h3,
.wh-about p {
  margin-top: 0;
}

.wh-about a {
  color: inherit;
  text-decoration: none;
}

.wh-about .section-tag {
  font: 500 12px "DM Mono", monospace;
  letter-spacing: .08em;
  text-transform: uppercase;
}

.wh-about .display {
  font-family: "Titan One", sans-serif;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: -.035em;
}

.wh-about .about-heading {
  padding: clamp(4rem, 9vw, 8rem) 8vw 3.5rem;
  max-width: 1500px;
  margin: 0 auto;
}

.wh-about .about-heading h1 {
  font-size: clamp(4rem, 12vw, 10rem);
  line-height: .88;
  margin: 1.2rem 0 0;
}

.wh-about .about-heading h1 span {
  color: var(--pink);
}

.wh-about .about-intro {
  display: grid;
  grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr);
  gap: clamp(3rem, 8vw, 8rem);
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  padding: 3rem 8vw 8rem;
}

.wh-about .founder-photo-wrap {
  position: relative;
  width: 100%;
  max-width: 450px;
  margin: 0 auto;
}

.wh-about .founder-photo-accent {
  position: absolute;
  inset: 0;
  transform: translate(16px, 16px) rotate(3deg);
  background: var(--acid);
  border: 2px solid var(--ink);
}

.wh-about .founder-photo {
  position: relative;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border: 2px solid var(--ink);
  background: var(--pink);
}

.wh-about .founder-photo img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: center top;
}

.wh-about .photo-sticker {
  position: absolute;
  right: -24px;
  bottom: 32px;
  z-index: 2;
  width: 112px;
  height: 112px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  border: 2px solid var(--ink);
  border-radius: 50%;
  background: var(--orange);
  color: var(--ink);
  font: 500 11px/1.4 "DM Mono", monospace;
  transform: rotate(9deg);
}

.wh-about .intro-copy h2 {
  font-size: clamp(2.6rem, 5vw, 5rem);
  line-height: .96;
  margin: 1rem 0 2rem;
}

.wh-about .intro-copy h2 span {
  color: var(--pink);
}

.wh-about .intro-copy > p:not(.section-tag) {
  font-size: clamp(1rem, 1.4vw, 1.1rem);
  line-height: 1.85;
  color: var(--ink);
  opacity: .78;
  margin-bottom: 1.2rem;
}

.wh-about .signature {
  border-top: 2px solid var(--ink);
  margin-top: 2rem;
  padding-top: 1.3rem;
}

.wh-about .signature strong {
  display: block;
  font: 400 2rem "Titan One", sans-serif;
  color: var(--pink);
  text-transform: uppercase;
}

.wh-about .signature span {
  display: block;
  margin-top: .4rem;
  font: 500 11px "DM Mono", monospace;
  letter-spacing: .08em;
  text-transform: uppercase;
  opacity: .65;
}

.wh-about .how-section {
  background: var(--ink);
  color: var(--paper);
  padding: clamp(5rem, 9vw, 8rem) 8vw;
}

.wh-about .how-inner {
  max-width: 1200px;
  margin: 0 auto;
}

.wh-about .how-section h2 {
  font-size: clamp(2.8rem, 7vw, 6rem);
  line-height: .95;
  margin: 1rem 0 3.5rem;
}

.wh-about .how-section h2 span {
  color: var(--acid);
}

.wh-about .principles-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.2rem;
}

.wh-about .principle-card {
  min-height: 310px;
  padding: clamp(1.5rem, 3vw, 2.4rem);
  border: 2px solid var(--ink);
  display: flex;
  flex-direction: column;
  transition: transform .25s ease;
}

.wh-about .principle-card:hover {
  transform: translateY(-7px) rotate(-1deg);
}

.wh-about .principle-number {
  width: 46px;
  height: 46px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid var(--ink);
  border-radius: 50%;
  font: 500 12px "DM Mono", monospace;
  margin-bottom: 2rem;
}

.wh-about .principle-card h3 {
  font: 400 clamp(1.5rem, 2.5vw, 2rem) "Titan One", sans-serif;
  text-transform: uppercase;
  line-height: 1.05;
  margin-bottom: 1rem;
}

.wh-about .principle-card p {
  font-size: .95rem;
  line-height: 1.75;
  margin-bottom: 0;
}

.wh-about .honest-note {
  margin-top: 1.5rem;
  padding: clamp(1.8rem, 4vw, 3rem);
  border: 2px solid var(--paper);
  background: transparent;
}

.wh-about .honest-note .section-tag {
  color: var(--acid);
  margin-bottom: .8rem;
}

.wh-about .honest-note p:last-child {
  font-size: 1rem;
  line-height: 1.8;
  opacity: .8;
  margin-bottom: 0;
}

.wh-about .about-cta-section {
  padding: clamp(5rem, 10vw, 9rem) 8vw;
  background: var(--paper);
}

.wh-about .about-cta {
  position: relative;
  max-width: 1050px;
  margin: 0 auto;
  padding: clamp(3rem, 7vw, 6rem);
  border: 2px solid var(--ink);
  background: var(--acid);
  box-shadow: 10px 10px 0 var(--ink);
  text-align: center;
  overflow: hidden;
}

.wh-about .about-cta h2 {
  font: 400 clamp(2.7rem, 7vw, 6rem)/.95 "Titan One", sans-serif;
  text-transform: uppercase;
  margin-bottom: 1.2rem;
}

.wh-about .about-cta p {
  max-width: 550px;
  margin: 0 auto 2rem;
  line-height: 1.7;
}

.wh-about .about-buttons {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.wh-about .about-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
  padding: 14px 20px;
  border: 2px solid var(--ink);
  background: var(--ink);
  color: var(--paper);
  font: 500 12px "DM Mono", monospace;
  text-transform: uppercase;
  transition: transform .2s, box-shadow .2s;
}

.wh-about .about-button:hover {
  transform: translate(-2px, -2px);
  box-shadow: 5px 5px 0 var(--ink);
}

.wh-about .about-button.secondary {
  background: transparent;
  color: var(--ink);
}

.wh-about .about-footer {
  padding: 4rem 8vw 2rem;
  background: var(--paper);
  border-top: 2px solid var(--ink);
}

.wh-about .footer-wordmark {
  font: 400 clamp(3.5rem, 11vw, 8rem)/.9 "Titan One", sans-serif;
  letter-spacing: -.04em;
  margin-bottom: 1rem;
}

.wh-about .footer-rule {
  height: 5px;
  background: var(--pink);
  margin-bottom: 3rem;
}

.wh-about .footer-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 3rem;
  margin-bottom: 4rem;
}

.wh-about .footer-label {
  font: 500 11px "DM Mono", monospace;
  letter-spacing: .12em;
  text-transform: uppercase;
  opacity: .5;
  margin-bottom: 1rem;
}

.wh-about .footer-item {
  display: block;
  font-size: .95rem;
  line-height: 1.8;
  margin-bottom: .4rem;
}

.wh-about .footer-bottom {
  border-top: 1px solid var(--ink);
  padding-top: 1.5rem;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  font: 500 10px "DM Mono", monospace;
  letter-spacing: .08em;
  text-transform: uppercase;
  opacity: .55;
}

@media (max-width: 760px) {
  .wh-about .about-heading {
    padding: 4rem 7vw 2rem;
  }

  .wh-about .about-intro {
    grid-template-columns: 1fr;
    padding: 2rem 8vw 5rem;
    gap: 4rem;
  }

  .wh-about .founder-photo-wrap {
    max-width: 380px;
  }

  .wh-about .principles-grid {
    grid-template-columns: 1fr;
  }

  .wh-about .principle-card {
    min-height: 240px;
  }

  .wh-about .footer-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .wh-about .photo-sticker {
    right: -10px;
    width: 90px;
    height: 90px;
    font-size: 9px;
  }
}
`;

export default function About() {
  return (
    <div className="wh-about">
      <style>{css}</style>

      {/* About heading */}
      <section className="about-heading">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <p className="section-tag">[ A LITTLE ABOUT ME ]</p>
          <h1 className="display">
            THE PERSON
            <br />
            BEHIND <span>WORKHORSE.</span>
          </h1>
        </motion.div>
      </section>

      {/* Meet Becc */}
      <section className="about-intro">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="founder-photo-wrap">
            <div className="founder-photo-accent" aria-hidden="true" />
            <div className="founder-photo">
              <img
                src={founderImage}
                alt="Becc, founder and marketing consultant at Workhorse"
              />
            </div>
            <div className="photo-sticker" aria-hidden="true">
              ZERO
              <br />
              AGENCY
              <br />
              LAYERS
            </div>
          </div>
        </motion.div>

        <motion.div
          className="intro-copy"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
          viewport={{ once: true, amount: 0.15 }}
        >
          <p className="section-tag">[ THE PERSON BEHIND WORKHORSE ]</p>

          <h2 className="display">
            MEET BECC.
            <br />
            <span>NO AGENCY. JUST ME.</span>
          </h2>

          <p>
            Small business owners deserve real marketing support, no matter
            where they are in their journey. Not every business is ready for a
            full agency, and that's completely okay.
          </p>

          <p>
            Workhorse exists to fill that gap. I'm not here to scale an empire.
            I'm here to be a genuine, affordable partner for businesses who
            need clarity, direction, and someone who actually gives a damn.
          </p>

          <p>
            This isn't about flashy awards or big retainers. It's about helping
            you build something sustainable, one smart decision at a time. If
            you win, I win. Simple as that.
          </p>

          <div className="signature">
            <strong>Becc</strong>
            <span>Founder &amp; Marketing Consultant</span>
          </div>
        </motion.div>
      </section>

      {/* How I work */}
      <section className="how-section">
        <motion.div
          className="how-inner"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          viewport={{ once: true, amount: 0.1 }}
        >
          <p className="section-tag" style={{ color: YELLOW }}>
            [ HOW I WORK ]
          </p>

          <h2 className="display">
            SIMPLE, HONEST
            <br />
            <span>AND OUT IN THE OPEN.</span>
          </h2>

          <div className="principles-grid">
            {PRINCIPLES.map((principle, index) => (
              <motion.article
                key={principle.number}
                className="principle-card"
                whileHover={{ y: -7, rotate: index % 2 === 0 ? -1 : 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                style={{
                  background: principle.bg,
                  color: principle.fg,
                }}
              >
                <span
                  className="principle-number"
                  style={{
                    background: principle.accent,
                    color: BLACK,
                  }}
                >
                  {principle.number}
                </span>

                <h3>{principle.title}</h3>

                <p style={{ color: principle.muted }}>
                  {principle.text}
                </p>
              </motion.article>
            ))}
          </div>

          <div className="honest-note">
            <p className="section-tag">[ GOOD TO KNOW ]</p>
            <p>
              I'm not a graphic designer, and I don't build or fix websites.
              When you need design, photography or video, I'll put you in touch
              with the right people and help write the briefs.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Contact CTA */}
      <section className="about-cta-section">
        <motion.div
          className="about-cta"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2>
            READY FOR A PLAN
            <br />
            THAT FITS?
          </h2>

          <p>
            Have a chat with me about your business. No pressure, no jargon.
          </p>

          <div className="about-buttons">
            <a className="about-button" href={CONTACT_EMAIL}>
              LET'S TALK <span aria-hidden="true">↗</span>
            </a>

            <Link className="about-button secondary" href="/services">
              SEE WHAT I DO <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="about-footer">
        <div className="footer-wordmark">WORKHORSE</div>
        <div className="footer-rule" />

        <div className="footer-grid">
          <div>
            <p className="footer-label">Services</p>
            {FOOTER_SERVICES.map((item) => (
              <span className="footer-item" key={item}>
                {item}
              </span>
            ))}
          </div>

          <div>
            <p className="footer-label">Get in touch</p>
            <a
              className="footer-item"
              href="mailto:helloworkhorseco@gmail.com"
              style={{ color: PINK }}
            >
              helloworkhorseco@gmail.com
            </a>
            <span className="footer-item">Based in Australia.</span>
          </div>

          <div>
            <p className="footer-label">Follow</p>
            {["Instagram", "LinkedIn", "TikTok"].map((platform) => (
              <span className="footer-item" key={platform}>
                {platform}
              </span>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Workhorse Marketing. All rights
            reserved.
          </span>
          <span>Marketing Consultant for Small Business</span>
        </div>
      </footer>
    </div>
  );
}
