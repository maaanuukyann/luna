"use client";

import { useEffect, useState } from "react";
import Icon from "../Icon/Icon";

export default function QuickActions({ t }) {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (selector) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <aside className={`quick-actions ${visible ? "quick-actions--visible" : ""} ${open ? "quick-actions--open" : ""}`} aria-label={t.ux.quickActions}>
      <div className="quick-actions__menu">
        <button type="button" onClick={() => goTo("#home")} aria-label={t.ux.toTop} data-label={t.ux.toTop}>
          <Icon name="arrowLeft" size={19} className="quick-actions__up" />
        </button>
        <a href="tel:+37410555555" aria-label={t.ux.call} data-label={t.ux.call}>
          <Icon name="phone" size={18} />
        </a>
        <button type="button" onClick={() => goTo("#booking")} aria-label={t.actions.book} data-label={t.actions.book}>
          <Icon name="calendar" size={19} />
        </button>
      </div>
      <button className="quick-actions__main" type="button" onClick={() => setOpen((current) => !current)} aria-expanded={open} aria-label={open ? t.actions.close : t.ux.quickActions}>
        <Icon name={open ? "close" : "paw"} size={22} />
        <span>{t.ux.help}</span>
      </button>
    </aside>
  );
}
