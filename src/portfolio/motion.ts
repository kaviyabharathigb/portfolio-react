import { useLayoutEffect, useState } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { sections } from "./data";

gsap.registerPlugin(ScrollTrigger);

export function usePortfolioMotion(still: boolean) {
  const [active, setActive] = useState(0);
  useLayoutEffect(() => {
    const lenis = still
      ? null
      : new Lenis({
          lerp: 0.105,
          anchors: true,
          allowNestedScroll: true,
          prevent: (node) => node.closest("dialog") !== null,
        });
    const tick = (t: number) => lenis?.raf(t * 1000);
    lenis?.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    const scroll = (event: Event) => {
      const y = (event as CustomEvent<number>).detail;
      if (lenis) lenis.scrollTo(y, { duration: 0.85 });
      else window.scrollTo(0, y);
    };
    window.addEventListener("folio-scroll", scroll);
    const targets = sections.map((id) =>
      document.getElementById(id.toLowerCase())!,
    );
    const update = () => {
      let index = 0;
      targets.forEach((el, i) => {
        if (el.getBoundingClientRect().top <= innerHeight * 0.42) index = i;
      });
      setActive(index);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    const cleanup = new AbortController();
    const ctx = gsap.context(() => {
      if (still) return;
      gsap
        .timeline()
        .from("h1 strong", {
          yPercent: 110,
          duration: 0.85,
          ease: "power4.out",
          stagger: 0.09,
        })
        .from(
          ".role,.actions",
          { opacity: 0, y: 16, duration: 0.55, stagger: 0.1 },
          0.38,
        );
      gsap.to(".scene", {
        yPercent: 24,
        scale: 0.86,
        opacity: 0.35,
        ease: "none",
        scrollTrigger: {
          trigger: "#intro",
          start: () =>
            "top+=" +
            Math.max(0, targets[0].offsetHeight - innerHeight) +
            " top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.utils
        .toArray<HTMLElement>("[data-reveal], .visual")
        .forEach((el) => {
          gsap.from(el, {
            clipPath: "inset(0% 0% 100% 0%)",
            y: 28,
            duration: 1,
            ease: "power3.out",
            clearProps: "transform,clipPath",
            scrollTrigger: { trigger: el, start: "top 93%", once: true },
          });
        });
      document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        const final = Number(el.dataset.count);
        const value = { n: 0 };
        gsap.to(value, {
          n: final,
          duration: 1.15,
          ease: "power2.out",
          onUpdate: () => (el.textContent = String(Math.round(value.n))),
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });
      if (!matchMedia("(pointer:fine)").matches) return;
      const pointer = document.querySelector<HTMLElement>(".pointer")!;
      const x = gsap.quickTo(pointer, "x", { duration: 0.24 });
      const y = gsap.quickTo(pointer, "y", { duration: 0.24 });
      window.addEventListener(
        "pointermove",
        (e) => {
          pointer.style.opacity = "1";
          x(e.clientX);
          y(e.clientY);
          pointer.style.borderWidth = (e.target as Element).closest(
            "a,button,summary",
          )
            ? "5px"
            : "1px";
        },
        { signal: cleanup.signal },
      );
      document.querySelectorAll<HTMLElement>(".magnet").forEach((el) => {
        const mx = gsap.quickTo(el, "x", { duration: 0.3 }),
          my = gsap.quickTo(el, "y", { duration: 0.3 });
        el.addEventListener(
          "pointermove",
          (e) => {
            const r = el.getBoundingClientRect();
            mx((e.clientX - r.left - r.width / 2) * 0.14);
            my((e.clientY - r.top - r.height / 2) * 0.2);
          },
          { signal: cleanup.signal },
        );
        el.addEventListener(
          "pointerleave",
          () => {
            mx(0);
            my(0);
          },
          { signal: cleanup.signal },
        );
      });
    });
    const refresh = () => {
      if (!cleanup.signal.aborted) ScrollTrigger.refresh();
    };
    document.fonts.ready.then(refresh);
    return () => {
      cleanup.abort();
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis?.destroy();
      window.removeEventListener("scroll", update);
      window.removeEventListener("folio-scroll", scroll);
      document
        .querySelectorAll<HTMLElement>("[data-count]")
        .forEach((el) => (el.textContent = el.dataset.count!));
    };
  }, [still]);
  return active;
}
