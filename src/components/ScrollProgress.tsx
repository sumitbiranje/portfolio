"use client";

import { useEffect, useRef } from "react";
import styles from "./ScrollProgress.module.scss";

// Reading progress across the top of the page. The bar eases towards the scroll position each frame,
// so it glides instead of jumping when the page scrolls in large steps.
export const ScrollProgress = () => {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = bar.current;
    if (!element) return;
    let target = 0;
    let current = 0;
    let frame = 0;

    const measure = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      target = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const tick = () => {
      current += (target - current) * 0.18;
      if (Math.abs(target - current) < 0.0005) current = target;
      element.style.setProperty("--progress", current.toFixed(4));
      frame = current === target ? 0 : requestAnimationFrame(tick);
    };

    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className={styles.track} aria-hidden="true">
      <div ref={bar} className={styles.bar} />
    </div>
  );
};
