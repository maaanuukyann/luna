"use client";

import { lazy, Suspense, useEffect, useState } from "react";
import { translations } from "../../data/translations";
import Header from "../Header/Header";
import Hero from "../Hero/Hero";
import Signature from "../Signature/Signature";
import About from "../About/About";
import Rooms from "../Rooms/Rooms";
import Services from "../Services/Services";
const Experience = lazy(() => import("../Experience/Experience"));
const Schedule = lazy(() => import("../Schedule/Schedule"));
const Gallery = lazy(() => import("../Gallery/Gallery"));
const Reviews = lazy(() => import("../Reviews/Reviews"));
const FAQ = lazy(() => import("../FAQ/FAQ"));
const Booking = lazy(() => import("../Booking/Booking"));
const ContactMap = lazy(() => import("../ContactMap/ContactMap"));
const Footer = lazy(() => import("../Footer/Footer"));
const QuickActions = lazy(() => import("../QuickActions/QuickActions"));
const PawTrail = lazy(() => import("../PawTrail/PawTrail"));
import { trackEvent } from "../../lib/analytics";

export default function LunaApp() {
  const [language, setLanguage] = useState("hy");
  const [theme, setTheme] = useState("light");
  const t = translations[language];

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const savedLanguage = window.localStorage.getItem("luna-language");
      const savedTheme = window.localStorage.getItem("luna-theme");
      if (savedLanguage && translations[savedLanguage]) setLanguage(savedLanguage);
      if (savedTheme === "dark" || savedTheme === "light") setTheme(savedTheme);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (window.sessionStorage.getItem("luna-page-view")) return;
    window.sessionStorage.setItem("luna-page-view", "1");
    trackEvent("page_view", language);
  }, [language]);

  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem("luna-language", language);
  }, [language]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("luna-theme", theme);
  }, [theme]);

  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal:not(.visible)");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -45px" },
    );
    revealElements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [language]);

  useEffect(() => {
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!hasFinePointer || reduceMotion || window.innerWidth <= 760) return undefined;

    const tiltElements = [...document.querySelectorAll("[data-tilt]")];
    const cleanups = tiltElements.map((element) => {
      const strength = Number(element.dataset.tiltStrength || 6);

      const handleMove = (event) => {
        const bounds = element.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width;
        const y = (event.clientY - bounds.top) / bounds.height;
        element.style.setProperty("--tilt-x", `${(0.5 - y) * strength}deg`);
        element.style.setProperty("--tilt-y", `${(x - 0.5) * strength}deg`);
        element.style.setProperty("--shine-x", `${x * 100}%`);
        element.style.setProperty("--shine-y", `${y * 100}%`);
        element.classList.add("is-tilting");
      };

      const resetTilt = () => {
        element.style.setProperty("--tilt-x", "0deg");
        element.style.setProperty("--tilt-y", "0deg");
        element.classList.remove("is-tilting");
      };

      element.addEventListener("pointermove", handleMove);
      element.addEventListener("pointerleave", resetTilt);
      return () => {
        element.removeEventListener("pointermove", handleMove);
        element.removeEventListener("pointerleave", resetTilt);
      };
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    let scrollableHeight = 0;
    const updateScrollableHeight = () => {
      scrollableHeight = Math.max(0, root.scrollHeight - window.innerHeight);
    };
    const updateScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        root.style.setProperty("--scroll-progress", scrollableHeight > 0 ? String(window.scrollY / scrollableHeight) : "0");
        frame = 0;
      });
    };
    const updatePointer = (event) => {
      root.style.setProperty("--cursor-x", `${event.clientX}px`);
      root.style.setProperty("--cursor-y", `${event.clientY}px`);
    };

    updateScrollableHeight();
    updateScroll();
    window.addEventListener("resize", updateScrollableHeight, { passive: true });
    window.addEventListener("scroll", updateScroll, { passive: true });
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (finePointer) window.addEventListener("pointermove", updatePointer, { passive: true });
    return () => {
      window.removeEventListener("resize", updateScrollableHeight);
      window.removeEventListener("scroll", updateScroll);
      if (finePointer) window.removeEventListener("pointermove", updatePointer);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const changeLanguage = (nextLanguage) => {
    setLanguage(nextLanguage);
    window.localStorage.setItem("luna-language", nextLanguage);
  };
  const toggleTheme = () => setTheme((current) => current === "dark" ? "light" : "dark");

  return (
    <>
      <div className="scroll-progress" aria-hidden="true"><span /></div>
      <div className="ambient-spotlight" aria-hidden="true" />
      <Suspense fallback={null}><PawTrail /></Suspense>
      <Header t={t} language={language} setLanguage={changeLanguage} theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero t={t} />
        <Signature items={t.hero.ribbon} />
        <About t={t} />
        <Rooms t={t} language={language} />
        <Services t={t} />
        <Suspense fallback={null}>
          <Experience t={t} />
          <Schedule t={t} />
          <Gallery t={t} language={language} />
          <Reviews key={language} t={t} />
          <FAQ t={t} />
          <Booking t={t} language={language} />
          <ContactMap t={t} />
        </Suspense>
      </main>
      <Suspense fallback={null}><Footer t={t} /></Suspense>
      <Suspense fallback={null}><QuickActions t={t} /></Suspense>
    </>
  );
}
