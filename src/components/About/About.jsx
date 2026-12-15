import Icon from "../Icon/Icon";

export default function About({ t }) {
  return (
    <section className="section about" id="about">
      <div className="container about__grid">
        <div className="about__visual reveal">
          <div className="about__image"><img src="/images/about/about-suite.webp" alt={t.about.imageAlt} loading="lazy" decoding="async" /></div>
          <div className="about__badge"><span>8+</span><p>{t.about.badge}</p></div>
          <div className="about__dots" aria-hidden="true" />
        </div>
        <div className="about__content reveal reveal--right">
          <div className="eyebrow"><span><Icon name="moon" size={14} /></span>{t.about.eyebrow}</div>
          <h2 className="section-title">{t.about.title}</h2>
          <p className="section-copy">{t.about.description}</p>
          <div className="about__benefits">
            {t.about.benefits.map((benefit) => (
              <article key={benefit.title} className="about-benefit">
                <span><Icon name={benefit.icon} size={23} /></span>
                <div><h3>{benefit.title}</h3><p>{benefit.text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
