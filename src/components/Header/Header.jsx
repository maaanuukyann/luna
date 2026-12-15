import { useEffect, useState } from "react";
import Icon from "../Icon/Icon";
import Logo from "../Logo/Logo";

const languages = ["hy", "en", "ru"];

function HeaderControls({ t, language, setLanguage, theme, toggleTheme, mobile = false }) {
  return (
    <div className={`header-controls ${mobile ? "header-controls--mobile" : ""}`}>
      <div className="language-switcher" role="group" aria-label={t.languageName}>
        {languages.map((item) => (
          <button key={item} type="button" className={language === item ? "active" : ""} onClick={() => setLanguage(item)} aria-pressed={language === item}>
            {item.toUpperCase()}
          </button>
        ))}
      </div>
      <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={theme === "dark" ? t.actions.light : t.actions.dark} title={theme === "dark" ? t.actions.light : t.actions.dark}>
        <span className={theme === "light" ? "active" : ""}><Icon name="sun" size={16} /></span>
        <span className={theme === "dark" ? "active" : ""}><Icon name="moon" size={16} /></span>
      </button>
    </div>
  );
}

export default function Header({ t, language, setLanguage, theme, toggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = [...document.querySelectorAll("main section[id]")];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-28% 0px -58%", threshold: [0, 0.15, 0.35] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMenuOpen]);

  const navItems = ["home", "about", "rooms", "services", "gallery", "reviews", "contact"];
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={`site-header ${isScrolled ? "site-header--scrolled" : ""}`}>
      <div className="site-header__inner container">
        <Logo />

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => <a key={item} className={activeSection === item ? "active" : ""} href={`#${item}`} aria-current={activeSection === item ? "page" : undefined}>{t.nav[item]}</a>)}
        </nav>

        <div className="site-header__actions">
          <HeaderControls t={t} language={language} setLanguage={setLanguage} theme={theme} toggleTheme={toggleTheme} />
          <a className="button button--small header-book" href="#booking">{t.actions.book}</a>
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setIsMenuOpen((current) => !current)}
            aria-label={isMenuOpen ? t.actions.close : t.actions.menu}
            aria-expanded={isMenuOpen}
          >
            <Icon name={isMenuOpen ? "close" : "menu"} size={24} />
          </button>
        </div>
      </div>

      <div className={`mobile-panel ${isMenuOpen ? "mobile-panel--open" : ""}`} aria-hidden={!isMenuOpen}>
        <nav aria-label="Mobile navigation">
          {navItems.map((item, index) => (
            <a key={item} className={activeSection === item ? "active" : ""} href={`#${item}`} onClick={closeMenu} style={{ "--nav-delay": `${index * 35}ms` }}>
              <span>0{index + 1}</span>{t.nav[item]}<Icon name="arrow" size={18} />
            </a>
          ))}
        </nav>
        <HeaderControls t={t} language={language} setLanguage={setLanguage} theme={theme} toggleTheme={toggleTheme} mobile />
        <a className="button mobile-book" href="#booking" onClick={closeMenu}>{t.actions.book}<Icon name="arrow" size={18} /></a>
      </div>
    </header>
  );
}
