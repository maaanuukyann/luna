import Icon from "../Icon/Icon";

export default function Services({ t }) {
  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="services__heading reveal">
          <div>
            <div className="eyebrow"><span><Icon name="heart" size={14} /></span>{t.services.eyebrow}</div>
            <h2 className="section-title">{t.services.title}</h2>
          </div>
          <p className="section-copy">{t.services.description}</p>
        </div>
        <div className="services__grid">
          {t.services.items.map((service, index) => (
            <article data-tilt data-tilt-strength="4" className="service-card reveal" key={service.title} style={{ "--delay": `${index * 70}ms` }}>
              <span className="service-card__number">0{index + 1}</span>
              <div className="service-card__icon"><Icon name={service.icon} size={27} /></div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <span className="service-card__arrow"><Icon name="arrow" size={17} /></span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
