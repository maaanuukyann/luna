import Icon from "../Icon/Icon";

export default function Hero({ t }) {
  return (
    <section className="hero" id="home">
      <div className="hero__constellation" aria-hidden="true">
        {Array.from({ length: 12 }, (_, index) => <i key={index} />)}
      </div>
      <div className="hero__glow hero__glow--one" />
      <div className="hero__glow hero__glow--two" />
      <div className="hero__inner container">
        <div className="hero__copy">
          <div className="eyebrow hero__eyebrow"><span><Icon name="paw" size={15} /></span>{t.hero.eyebrow}</div>
          <h1>{t.hero.titleBefore} <em>{t.hero.titleAccent}</em></h1>
          <p>{t.hero.description}</p>
          <div className="hero__buttons">
            <a className="button" href="#booking">{t.actions.book}<Icon name="arrow" size={18} /></a>
            <a className="button button--ghost" href="#gallery">{t.actions.tour}<span className="play-icon">▶</span></a>
          </div>
          <div className="hero__stats" aria-label="Luna Pet Hotel statistics">
            {t.hero.stats.map((stat, index) => (
              <div className="hero-stat" key={stat.label}>
                <strong>{index === 0 && <span>★</span>}{stat.value}</strong>
                <small>{stat.label}</small>
              </div>
            ))}
          </div>
        </div>

        <div className="hero__visual" aria-hidden="false">
          <div className="hero__scene" data-tilt data-tilt-strength="10">
            <div className="hero__portal" aria-hidden="true"><span /><span /><span /></div>
            <div className="hero__image-frame">
              <img src="/images/hero/hero-cocker.webp" alt={t.hero.imageAlt} width="900" height="900" fetchPriority="high" decoding="async" />
            </div>
            <div className="hero__availability">
              <i aria-hidden="true" />
              <span>{t.hero.availability}</span>
            </div>
            <div className="hero__moon"><Icon name="moon" size={25} /></div>
            <div className="hero__paw hero__paw--one"><Icon name="paw" size={28} /></div>
            <div className="hero__paw hero__paw--two"><Icon name="paw" size={19} /></div>
            <div className="hero__orbit" aria-hidden="true"><span><Icon name="paw" size={15} /></span></div>
            <div className="hero__care-card">
              <span><Icon name="heart" size={20} /></span>
              <div><strong>100%</strong><small>{t.about.benefits[1].title}</small></div>
            </div>
            <div className="hero__update-card">
              <span><Icon name="camera" size={18} /></span>
              <div><strong>{t.hero.updateTitle}</strong><small>{t.hero.updateText}</small></div>
            </div>
          </div>
        </div>
      </div>
      <a className="hero__scroll" href="#about" aria-label={t.nav.about}><span /></a>
    </section>
  );
}
