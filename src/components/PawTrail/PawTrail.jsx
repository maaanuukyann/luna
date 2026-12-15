"use client";

import { useEffect } from "react";

export default function PawTrail() {
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return undefined;

    let cursorFrame = 0;
    const cursor = document.createElement("span");
    cursor.className = "paw-cursor";
    cursor.setAttribute("aria-hidden", "true");
    cursor.innerHTML = `
      <span class="paw-cursor__halo"></span>
      <svg viewBox="0 0 32 34" aria-hidden="true">
        <ellipse cx="7.2" cy="9" rx="3.7" ry="5.1" transform="rotate(-22 7.2 9)" />
        <ellipse cx="13.6" cy="5.8" rx="3.7" ry="5.1" transform="rotate(-7 13.6 5.8)" />
        <ellipse cx="20.5" cy="6" rx="3.7" ry="5.1" transform="rotate(8 20.5 6)" />
        <ellipse cx="26.3" cy="10.2" rx="3.7" ry="5.1" transform="rotate(22 26.3 10.2)" />
        <path d="M16.4 12.1c-5.6 0-10.7 6.4-10.7 12.2 0 4.4 3.4 6.7 7.2 5.1 2.2-.9 4.7-.9 7 0 3.8 1.6 7.3-.7 7.3-5.1 0-5.8-5.2-12.2-10.8-12.2Z" />
      </svg>`;
    document.body.appendChild(cursor);
    document.documentElement.classList.add("has-paw-cursor");

    const moveCursor = (event) => {
      if (!cursorFrame) {
        cursorFrame = window.requestAnimationFrame(() => {
          cursor.style.setProperty("--cursor-left", `${event.clientX}px`);
          cursor.style.setProperty("--cursor-top", `${event.clientY}px`);
          cursor.classList.add("paw-cursor--visible");
          cursorFrame = 0;
        });
      }

    };

    const hideCursor = () => cursor.classList.remove("paw-cursor--visible");

    window.addEventListener("pointermove", moveCursor, { passive: true });
    document.documentElement.addEventListener("mouseleave", hideCursor);
    return () => {
      window.removeEventListener("pointermove", moveCursor);
      document.documentElement.removeEventListener("mouseleave", hideCursor);
      if (cursorFrame) window.cancelAnimationFrame(cursorFrame);
      cursor.remove();
      document.documentElement.classList.remove("has-paw-cursor");
    };
  }, []);

  return null;
}
