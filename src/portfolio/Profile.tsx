import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { categories, experiences, profile, projects } from "./data";

export function About() {
  return (
    <section id="about" className="chapter">
      <div className="bio">
        <span className="label caption">About me</span>
        <h2 data-reveal>{profile.name}</h2>
        <p>{profile.bio}</p>
        <div className="stats">
          {[
            [5, "Years coding"],
            [projects.length, "Projects"],
            [3, "Developers mentored"],
          ].map(([n, label], i) => (
            <div key={label}>
              <strong>
                <span data-count={n}>{n}</span>
                {i === 2 ? "+" : ""}
              </strong>
              {label}
            </div>
          ))}
        </div>
      </div>
      <div className="history">
        <span className="label caption">Experience & education</span>
        <div>
          {experiences.map((job) => (
            <details onToggle={() => ScrollTrigger.refresh()} key={job.company}>
              <summary>
                <span>
                  <small>{job.period}</small>
                  {job.company.replace(" Pvt Ltd", "")}
                </span>
                <Plus />
              </summary>
              <p>
                {job.title} · {job.company}
              </p>
              <ul>
                {job.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </details>
          ))}
          <details onToggle={() => ScrollTrigger.refresh()}>
            <summary>
              Education & certifications
              <Plus />
            </summary>
            <p>{profile.education.join(" · ")}</p>
            <p>Udemy — {profile.courses.join(" / ")}</p>
          </details>
        </div>
      </div>
    </section>
  );
}

export function Stack() {
  const [active, setActive] = useState(0);
  const [group, ...items] = categories[active];
  const nodes = items.map((item, i) => {
    const angle = (Math.PI * 2 * i) / items.length - Math.PI / 2;
    return { item, x: 50 + 35 * Math.cos(angle), y: 50 + 37 * Math.sin(angle) };
  });
  return (
    <section className="chapter" id="stack">
      <span className="caption label">Technology</span>
      <h2 data-reveal>What I use.</h2>
      <div className="tools">
        <div className="choices">
          {categories.map(([name], i) => (
            <button
              key={name}
              aria-pressed={active === i}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
            >
              {name}
              <span>↗</span>
            </button>
          ))}
        </div>
        <div aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              className="network"
              key={group}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r="37" />
                <circle cx="50" cy="50" r="23" />
                {nodes.map(({ item, x, y }) => (
                  <path key={item} d={`M50 50 Q${x} 50 ${x} ${y}`} />
                ))}
              </svg>
              <strong>{group}</strong>
              {nodes.map(({ item, x, y }) => (
                <span key={item} style={{ left: x + "%", top: y + "%" }}>
                  {item}
                </span>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
