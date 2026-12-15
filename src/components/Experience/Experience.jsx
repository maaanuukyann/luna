"use client";

import { useState } from "react";
import Icon from "../Icon/Icon";

export default function Experience({ t }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = t.experience.items[activeIndex];

  return (
    <section className="experience section" aria-labelledby="experience-title">
      <div className="experience__word" aria-hidden="true">LUNA</div>
      <div className="experience__stars" aria-hidden="true">
        {Array.from({ length: 16 }, (_, index) => <i key={index} />)}
      </div>
      <div className="container">
        <div className="experience__heading reveal">
          <div>
            <div className="eyebrow"><span><Icon name="sparkles" size={15} /></span>{t.experience.eyebrow}</div>
            <h2 className="section-title" id="experience-title">{t.experience.title}</h2>
          </div>
          <p>{t.experience.description}</p>
        </div>

        <div className="experience__showcase reveal">
          <div className="experience__tabs" aria-label={t.experience.explore}>
            <span className="experience__tabs-label">{t.experience.explore}</span>
            {t.experience.items.map((item, index) => (
              <button
                className={`experience-tab ${index === activeIndex ? "active" : ""}`}
                type="button"
                key={item.label}
                onClick={() => setActiveIndex(index)}
                aria-pressed={index === activeIndex}
              >
                <span className="experience-tab__icon"><Icon name={item.icon} size={19} /></span>
                <span><small>{item.time}</small><strong>{item.label}</strong></span>
                <Icon name="arrow" size={18} />
              </button>
            ))}
          </div>

          <article className="experience__stage" data-tilt data-tilt-strength="4">
            <img key={activeItem.image} src={activeItem.image} alt={activeItem.alt} loading="lazy" decoding="async" />
            <div className="experience__shade" />
            <div className="experience__live"><i />{t.experience.live}</div>
            <div className="experience__counter"><span>0{activeIndex + 1}</span><small>/ 03</small></div>
            <div className="experience__stage-copy" key={activeItem.title}>
              <span>{activeItem.time} · {activeItem.label}</span>
              <h3>{activeItem.title}</h3>
              <p>{activeItem.text}</p>
            </div>
            <div className="experience__halo" aria-hidden="true">
              <span><Icon name={activeItem.icon} size={25} /></span>
            </div>
          </article>
        </div>

        <div className="experience__stats reveal">
          {t.experience.stats.map((stat) => (
            <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>
          ))}
        </div>
      </div>
    </section>
  );
}
