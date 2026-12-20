"use client";

import { useEffect, useRef } from "react";

export function BrandIntro() {
  const layer = useRef<HTMLDivElement>(null);
  const finishRef = useRef<() => void>(() => {});

  useEffect(() => {
    const root = document.documentElement;
    const overlay = layer.current!;
    const logo = document.querySelector<HTMLElement>(".site-header .brand")!;
    const t = logo.querySelector<SVGSVGElement>(".signature-t")!;
    const word = overlay.querySelector<HTMLElement>(".intro-word")!;
    const slot = word.querySelector<HTMLElement>(".intro-position")!;
    const rest = word.querySelector<HTMLElement>(".intro-rest")!;
    const replay = document.querySelector<HTMLButtonElement>("[data-replay]");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let timeout: number | undefined;
    let frame = 0;
    let running = false;
    const animations: Animation[] = [];

    function end() {
      if (!running) return;
      running = false;
      delete root.dataset.intro;
      window.clearTimeout(timeout);
      cancelAnimationFrame(frame);
      animations.splice(0).forEach((animation) => animation.cancel());
      try {
        sessionStorage.setItem("propert.intro", "seen");
      } catch {}
      if (overlay.contains(document.activeElement)) {
        document.getElementById("main")?.focus({ preventScroll: true });
      }
    }

    function run() {
      if (!running) return;
      try {
        // The animated element lives in the header for the entire sequence.
        const target = t.getBoundingClientRect();
        const start = slot.getBoundingClientRect();
        if (!target.height || !start.height || reduced.matches) return end();
        const scale = start.height / target.height;
        const transform = (x: number, y: number, size: number) =>
          `translate(${x - target.x - target.width / 2}px, ${y - target.y - target.height / 2}px) scale(${size})`;
        const first = transform(start.x + start.width / 2, start.y + start.height / 2, scale);
        const center = transform(window.innerWidth / 2, window.innerHeight / 2, scale);
        const ease = "cubic-bezier(.64,0,.23,1)";
        const animate = (element: Element, frames: Keyframe[], startMS: number, duration: number) => {
          const motion = element.animate(frames, { duration, delay: startMS, fill: "both", easing: ease });
          animations.push(motion);
          return motion;
        };

        root.dataset.intro = "play";
        animate(
          t,
          [
            { transform: first + " translateY(2px)", opacity: 0, color: "#20201e", offset: 0, easing: ease },
            { transform: first, opacity: 1, color: "#20201e", offset: 0.14 },
            { transform: first, opacity: 1, color: "#20201e", offset: 0.18 },
            { transform: first, opacity: 1, color: "#ed6527", offset: 0.26 },
            { transform: first, opacity: 1, color: "#ed6527", offset: 0.39, easing: ease },
            { transform: center, opacity: 1, color: "#ed6527", offset: 0.576 },
            { transform: center, opacity: 1, color: "#ed6527", offset: 0.696, easing: ease },
            {
              transform: transform(target.x + target.width / 2, target.y + target.height / 2, 1),
              opacity: 1,
              color: "#ed6527",
            },
          ],
          0,
          2360,
        ).effect!.updateTiming({ easing: "linear" });
        animate(
          rest,
          [
            { opacity: 0, transform: `translateY(${scale * 2}px)` },
            { opacity: 1, transform: "translateY(0)" },
          ],
          0,
          330,
        );
        animate(rest, [{ opacity: 1 }, { opacity: 0 }], 630, 285).effect!.updateTiming({ fill: "forwards" });
        logo
          .querySelectorAll(".brand-symbol, .brand-name img")
          .forEach((element, i) => animate(element, [{ opacity: 0 }, { opacity: 1 }], 1515 + i * 135, 470));
        const fade = animate(overlay, [{ opacity: 1 }, { opacity: 0 }], 2340, 560);
        fade.onfinish = end;
      } catch {
        replay?.removeAttribute("data-ready");
        end();
      }
    }

    function begin() {
      if (running) return;
      running = true;
      if (reduced.matches || !Element.prototype.animate) return end();
      window.scrollTo({ top: 0, behavior: "instant" });
      root.dataset.intro = "start";
      timeout = window.setTimeout(end, 3300);
      frame = requestAnimationFrame(run);
    }

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape" || event.key === "Tab") end();
    }

    finishRef.current = end;
    if (root.dataset.intro === "start") begin();
    if (typeof Element.prototype.animate === "function") replay?.setAttribute("data-ready", "");
    replay?.addEventListener("click", begin);
    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", end, { passive: true });
    window.addEventListener("touchmove", end, { passive: true });
    window.addEventListener("resize", end);
    reduced.addEventListener("change", end);
    return () => {
      // React's development mount check can run before the first animation frame.
      if (root.dataset.intro === "start" && !animations.length) {
        cancelAnimationFrame(frame);
        window.clearTimeout(timeout);
      } else end();
      replay?.removeAttribute("data-ready");
      replay?.removeEventListener("click", begin);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", end);
      window.removeEventListener("touchmove", end);
      window.removeEventListener("resize", end);
      reduced.removeEventListener("change", end);
    };
  }, []);

  return (
    <div className="intro" ref={layer}>
      <span className="intro-word" aria-hidden="true">
        <span className="intro-position" />
        <span className="intro-rest">ELANGANA</span>
      </span>
      <button type="button" onClick={() => finishRef.current()}>
        Skip intro <span aria-hidden="true">↗</span>
      </button>
    </div>
  );
}
