"use client";

import { useEffect, useState } from "react";
import Icon from "../Icon/Icon";
import { trackEvent } from "../../lib/analytics";

export default function Gallery({ t, language }) {
  const [activeImage, setActiveImage] = useState(null);
  const total = t.gallery.items.length;
  const move = (direction) => setActiveImage((current) => (current + direction + total) % total);

  useEffect(() => {
    if (activeImage === null) return undefined;
    const handleKey = (event) => {
      if (event.key === "Escape") setActiveImage(null);
      if (event.key === "ArrowLeft") setActiveImage((current) => (current - 1 + total) % total);
      if (event.key === "ArrowRight") setActiveImage((current) => (current + 1) % total);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", handleKey); };
  }, [activeImage, total]);

  const openImage = (index) => {
    setActiveImage(index);
    trackEvent("gallery_open", language);
  };

  return (
    <section className="section gallery" id="gallery">
      <div className="container">
        <div className="gallery__heading reveal">
          <div>
            <div className="eyebrow"><span><Icon name="sparkles" size={14} /></span>{t.gallery.eyebrow}</div>
            <h2 className="section-title">{t.gallery.title}</h2>
          </div>
          <p className="section-copy">{t.gallery.description}</p>
        </div>
        <div className="gallery__grid">
          {t.gallery.items.map((item, index) => (
            <figure data-tilt data-tilt-strength="4" className={`gallery-item gallery-item--${index + 1} reveal`} key={item.label} style={{ "--delay": `${index * 60}ms` }}>
              <button type="button" onClick={() => openImage(index)} aria-label={`${t.gallery.open}: ${item.label}`}>
                <img src={item.src} alt={item.alt} loading={index > 1 ? "lazy" : "eager"} decoding="async" />
                <span className="gallery-item__caption"><span><Icon name="sparkles" size={15} /></span><p>{item.label}</p></span>
              </button>
            </figure>
          ))}
        </div>
      </div>
      {activeImage !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label={t.gallery.items[activeImage].label} onMouseDown={(event) => event.target === event.currentTarget && setActiveImage(null)}>
        <button className="lightbox__close" type="button" onClick={() => setActiveImage(null)} aria-label={t.actions.close}><Icon name="close" size={22} /></button>
        <button className="lightbox__nav lightbox__nav--prev" type="button" onClick={() => move(-1)} aria-label={t.actions.previous}><Icon name="arrowLeft" size={23} /></button>
        <figure><img src={t.gallery.items[activeImage].src} alt={t.gallery.items[activeImage].alt} decoding="async" /><figcaption><span>0{activeImage + 1} / 0{total}</span><strong>{t.gallery.items[activeImage].label}</strong></figcaption></figure>
        <button className="lightbox__nav lightbox__nav--next" type="button" onClick={() => move(1)} aria-label={t.actions.next}><Icon name="arrow" size={23} /></button>
      </div>}
    </section>
  );
}
