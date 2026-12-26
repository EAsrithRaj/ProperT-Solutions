"use client";

import dynamic from "next/dynamic";
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from "react";

const LakeScene = dynamic(() => import("./LakeScene"), { ssr: false });

class SceneBoundary extends Component<{ children: ReactNode; onError: () => void }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function HeroArt() {
  const container = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [compact, setCompact] = useState(false);
  const [failed, setFailed] = useState(false);
  const onFailure = useCallback(() => setFailed(true), []);
  const onReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const small = matchMedia("(max-width: 960px)");
    const root = document.documentElement;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let webgl: boolean | undefined;
    let onscreen = true;
    const update = () => {
      setCompact(small.matches);
      if (reduce.matches || connection?.saveData) {
        setEnabled(false);
        setReady(false);
        return;
      }
      if (root.dataset.intro) return;
      if (webgl === undefined) {
        try {
          const context = document.createElement("canvas").getContext("webgl2");
          webgl = Boolean(context);
          context?.getExtension("WEBGL_lose_context")?.loseContext();
        } catch {
          webgl = false;
        }
      }
      setEnabled(webgl);
    };
    const visibility = () => setVisible(!document.hidden && onscreen && !root.dataset.intro);
    const observer = new IntersectionObserver(([entry]) => {
      onscreen = entry.isIntersecting;
      visibility();
    });
    observer.observe(container.current!);
    const intro = new MutationObserver(() => {
      update();
      visibility();
    });
    intro.observe(root, { attributes: true, attributeFilter: ["data-intro"] });
    reduce.addEventListener("change", update);
    small.addEventListener("change", update);
    document.addEventListener("visibilitychange", visibility);
    update();
    return () => {
      observer.disconnect();
      intro.disconnect();
      document.removeEventListener("visibilitychange", visibility);
      reduce.removeEventListener("change", update);
      small.removeEventListener("change", update);
    };
  }, []);

  const live = enabled && !failed && ready;
  return (
    <div className="hero-stage" ref={container} data-live={live}>
      <div className="hero-art">
        <picture>
          <source media="(max-width: 520px)" srcSet="/scene/lake-mobile.webp" />
          <source media="(max-width: 960px)" srcSet="/scene/lake-tablet.webp" />
          <source media="(min-aspect-ratio: 19/10)" srcSet="/scene/lake-wide.webp" />
          <img
            src="/scene/lake.webp"
            alt="An illustrated Hyderabad skyline showing the Buddha at Hussain Sagar, Charminar, Golconda Fort, Osmania General Hospital and the Durgam Cheruvu cable bridge"
            className="hero-print"
            fetchPriority="high"
          />
        </picture>
        {enabled && !failed && (
          <div className="hero-scene" aria-hidden="true">
            <SceneBoundary onError={onFailure}>
              <LakeScene
                active={visible && !paused}
                compact={compact}
                onReady={onReady}
                onFailure={onFailure}
              />
            </SceneBoundary>
          </div>
        )}
      </div>
      <div className="hero-location">
        <span className="label">Hussain Sagar</span>
        <span>Hyderabad, Telangana</span>
      </div>
      {live && (
        <button
          className="motion-toggle"
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? "Play scene motion" : "Pause scene motion"}
          title={paused ? "Play scene motion" : "Pause scene motion"}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            {paused ? <path d="M4 2.5 13 8 4 13.5Z" /> : <path d="M4 3h2.5v10H4zm5.5 0H12v10H9.5z" />}
          </svg>
        </button>
      )}
    </div>
  );
}
