import { lazy, Suspense, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Menu,
  X,
  Pause,
  Play,
} from "lucide-react";
import { motion, MotionConfig, useReducedMotion } from "framer-motion";
import { profile, sections } from "@/portfolio/data";
import { usePortfolioMotion } from "@/portfolio/motion";
import { About, Stack } from "@/portfolio/Profile";
import Work from "@/portfolio/Work";
import Contact from "@/portfolio/Contact";
import "@/portfolio/site.css";

const Orbit = lazy(() => import("@/portfolio/Orbit"));

export default function Index() {
  const [open, setOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const still = !!reduced || paused;
  const active = usePortfolioMotion(still);
  return (
    <MotionConfig reducedMotion="user">
      <div className={still ? "folio still" : "folio"}>
        <a className="skip" href="#intro">
          Skip to content
        </a>
        <header
          onKeyDown={(e) => {
            if (e.key === "Escape") setOpen(false);
          }}
        >
          <a
            className="identity"
            href="#intro"
            aria-label={profile.name + " home"}
            onClick={() => setOpen(false)}
          >
            <span>K</span>
            <span>B</span>
          </a>
          <nav id="menu" className={open ? "expanded" : ""}>
            {sections.map((s, i) => (
              <a
                key={s}
                href={"#" + s.toLowerCase()}
                aria-current={active === i ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                {s}
                {active === i && <motion.b layoutId="marker" />}
              </a>
            ))}
          </nav>
          <div className="flex gap-4 items-center">
            {!reduced && (
              <button
                className="play"
                aria-label={paused ? "Enable motion" : "Pause motion"}
                onClick={() => setPaused(!paused)}
              >
                {paused ? <Play size={15} /> : <Pause size={15} />}
              </button>
            )}
            <a className="resume" href={profile.resume} download>
              Résumé <ArrowUpRight size={17} />
            </a>
            <button
              className="menu"
              aria-controls="menu"
              aria-expanded={open}
              aria-label="Toggle navigation"
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </header>
        <main>
          <section id="intro" tabIndex={-1}>
            <div className="hero-stage">
              <div className="scene" aria-hidden="true">
                <Suspense fallback={null}>
                  <Orbit still={still} />
                </Suspense>
              </div>
              <div className="opening">
                <div className="caption role">
                  Full Stack Developer <span>/</span> Product Engineer{" "}
                  <span>/</span> AI Enthusiast
                </div>
                <h1>
                  {[
                    "I build digital",
                    "products that",
                    "solve real",
                    "problems.",
                  ].map((line) => (
                    <span key={line}>
                      <strong>{line}</strong>{" "}
                    </span>
                  ))}
                </h1>
                <div className="actions flex gap-6 items-center">
                  <a className="cta magnet" href="#work">
                    Explore work <ArrowDownRight size={20} />
                  </a>
                  <a className="under magnet" href="#contact">
                    Contact me <ArrowUpRight size={18} />
                  </a>
                </div>
              </div>
              <div className="coordinates caption">
                <a href="#about">Scroll to discover ↓</a>
                <span>{profile.location}</span>
              </div>
            </div>
          </section>
          <About />
          <Stack />
          <Work still={still} />
          <Contact />
        </main>
        <div className="pointer" aria-hidden="true" />
      </div>
    </MotionConfig>
  );
}
