import { useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects, studies, Project } from "./data";
import { Preview } from "./Preview";

const order = ["06", "11", "02", "10"];
const featured = order.flatMap((id) => projects.filter((p) => p.id === id));
const others = projects.filter((p) => !featured.includes(p));

function Study({ project: p, close }: { project: Project; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const info = studies[p.id];
  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = before;
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className="case"
      data-lenis-prevent
      aria-labelledby="case-title"
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div>
        <button className="close" aria-label="Close case study" onClick={close}>
          <X />
        </button>
        <div className="caption label">{p.subtitle}</div>
        <h2 id="case-title">{p.title}</h2>
        <p>{info?.overview || p.description}</p>
        <Preview project={p} />
        {info?.screenshots?.slice(1).map((img) => (
          <img key={img.src} {...img} loading="lazy" />
        ))}
        <h3>My contribution</h3>
        <p>{p.description}</p>
        {info && (
          <>
            <h3>Challenge</h3>
            <p>{info.challenge}</p>
            <h3>Solution</h3>
            <p>{info.solution}</p>
          </>
        )}
        <h3>Technologies</h3>
        <p>{p.tech.join(" · ")}</p>
        {p.sourceUrl && (
          <a className="under" href={p.sourceUrl}>
            GitHub <ArrowUpRight />
          </a>
        )}
        {info?.demo && (
          <a className="under" href={info.demo}>
            Live demo <ArrowUpRight />
          </a>
        )}
      </div>
    </dialog>
  );
}

export default function Work({ still }: { still: boolean }) {
  const stage = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const pin = useRef<ScrollTrigger>();
  const [page, setPage] = useState(0);
  const [current, setCurrent] = useState<Project>();
  useLayoutEffect(() => {
    if (still) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(min-width: 961px) and (min-height: 540px)", () => {
      const rail = track.current!;
      rail.scrollLeft = 0;
      const last = featured.length - 1;
      let settle: number;
      const slide = gsap.to(rail, {
        xPercent: -100 * last,
        ease: "none",
        scrollTrigger: {
          trigger: stage.current,
          pin: true,
          start: "top top",
          end: () => "+=" + rail.clientWidth * last,
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const position = self.progress * last;
            const nearest = Math.round(position);
            setPage(nearest);
            window.clearTimeout(settle);
            // Use the page's Lenis instance for settling, so native scroll and
            // GSAP never write competing positions during a wheel gesture.
            if (
              !self.isActive ||
              Math.abs(position - nearest) * rail.clientWidth < 3
            )
              return;
            const target =
              self.direction > 0 ? Math.ceil(position) : Math.floor(position);
            settle = window.setTimeout(() => {
              if (!self.isActive || document.querySelector("dialog[open]"))
                return;
              const detail = self.start + target * rail.clientWidth;
              window.dispatchEvent(new CustomEvent("folio-scroll", { detail }));
            }, 140);
          },
        },
      });
      pin.current = slide.scrollTrigger;
      return () => {
        window.clearTimeout(settle);
        pin.current = undefined;
        setPage(0);
      };
    });
    return () => media.revert();
  }, [still]);
  function go(i: number) {
    const target = pin.current;
    if (target) {
      const top =
        target.start +
        ((target.end - target.start) * i) / (featured.length - 1);
      window.dispatchEvent(new CustomEvent("folio-scroll", { detail: top }));
    } else {
      const rail = track.current!;
      rail.scrollTo({
        left: i * rail.clientWidth,
        behavior: still ? "instant" : "smooth",
      });
    }
  }
  return (
    <section id="work">
      <div
        className="stage"
        ref={stage}
        role="region"
        aria-label="Featured projects"
        onKeyDown={(e) => {
          if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
          e.preventDefault();
          const next = page + (e.key === "ArrowRight" ? 1 : -1);
          if (next >= 0 && next < featured.length) go(next);
        }}
      >
        <div className="workTop">
          <div>
            <span className="caption label">What I’ve done</span>
            <h2>Selected work.</h2>
          </div>
          <div className="controls flex items-center gap-3" aria-live="polite">
            <span className="caption">
              0{page + 1} / 0{featured.length}
            </span>
            <button
              aria-label="Previous project"
              disabled={!page}
              onClick={() => go(page - 1)}
            >
              <ArrowLeft />
            </button>
            <button
              aria-label="Next project"
              disabled={page === featured.length - 1}
              onClick={() => go(page + 1)}
            >
              <ArrowRight />
            </button>
          </div>
        </div>
        <div
          className="rail"
          ref={track}
          data-lenis-prevent-touch
          onScroll={(e) => {
            if (!pin.current)
              setPage(
                Math.round(
                  e.currentTarget.scrollLeft / e.currentTarget.clientWidth,
                ),
              );
          }}
        >
          {featured.map((p, i) => (
            <article key={p.id} aria-hidden={i !== page}>
              <button
                className="visual"
                tabIndex={i === page ? 0 : -1}
                aria-label={"Open " + p.title}
                onClick={() => setCurrent(p)}
                onPointerMove={(e) => {
                  if (still || e.pointerType !== "mouse") return;
                  const r = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.transform = `perspective(1000px) rotateY(${8 * ((e.clientX - r.left) / r.width - 0.5)}deg) rotateX(${-8 * ((e.clientY - r.top) / r.height - 0.5)}deg)`;
                }}
                onPointerLeave={(e) => (e.currentTarget.style.transform = "")}
              >
                <Preview project={p} />
              </button>
              <div className="projectText">
                <span className="label caption">
                  {p.id === "11" ? "Own Product" : p.subtitle}
                </span>
                <h3>{p.title}</h3>
                <p>{studies[p.id]?.overview || p.description}</p>
                <button
                  className="under"
                  tabIndex={i === page ? 0 : -1}
                  onClick={() => setCurrent(p)}
                >
                  View case study <ArrowUpRight />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
      <details className="archive" onToggle={() => ScrollTrigger.refresh()}>
        <summary>
          More projects ({others.length}) <span>+</span>
        </summary>
        {others.map((p) => (
          <button key={p.id} onClick={() => setCurrent(p)}>
            {p.title}
            <ArrowUpRight />
          </button>
        ))}
      </details>
      {current && (
        <Study project={current} close={() => setCurrent(undefined)} />
      )}
    </section>
  );
}
