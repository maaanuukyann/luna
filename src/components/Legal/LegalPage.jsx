"use client";

import { useEffect, useState } from "react";
import { translations } from "../../data/translations";
import Logo from "../Logo/Logo";
import Icon from "../Icon/Icon";

export default function LegalPage({ type }) {
  const [language, setLanguage] = useState("hy");
  const [theme, setTheme] = useState("light");
  const content = translations[language].legal[type];

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const savedLanguage = localStorage.getItem("luna-language");
      const savedTheme = localStorage.getItem("luna-theme");
      if (translations[savedLanguage]) setLanguage(savedLanguage);
      if (savedTheme === "dark") setTheme("dark");
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => { document.documentElement.dataset.theme = theme; document.documentElement.lang = language; }, [theme, language]);

  return (
    <main className="legal-page">
      <header className="legal-header container"><a href="/" aria-label="Luna Pet Hotel"><Logo /></a><div><div className="legal-languages">{["hy", "en", "ru"].map((code) => <button className={language === code ? "active" : ""} type="button" key={code} onClick={() => { setLanguage(code); localStorage.setItem("luna-language", code); }}>{code.toUpperCase()}</button>)}</div><button className="legal-theme" type="button" onClick={() => { const next = theme === "dark" ? "light" : "dark"; setTheme(next); localStorage.setItem("luna-theme", next); }} aria-label={theme === "dark" ? translations[language].actions.light : translations[language].actions.dark}><Icon name={theme === "dark" ? "sun" : "moon"} size={19} /></button></div></header>
      <article className="legal-content container">
        <a className="legal-back" href="/"><Icon name="arrowLeft" size={17} />{translations[language].legal.back}</a>
        <div className="eyebrow"><span><Icon name={type === "privacy" ? "shield" : "check"} size={14} /></span>Luna Pet Hotel</div>
        <h1>{content.title}</h1><p className="legal-updated">{translations[language].legal.updated}</p><p className="legal-lead">{content.lead}</p>
        {content.sections.map((section) => <section key={section.title}><h2>{section.title}</h2><p>{section.text}</p></section>)}
        <div className="legal-contact"><Icon name="mail" size={20} /><span>{translations[language].legal.questions}</span><a href="mailto:hello@lunapethotel.am">hello@lunapethotel.am</a></div>
      </article>
    </main>
  );
}
