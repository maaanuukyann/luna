import { useEffect, useState } from "react";
import Icon from "../Icon/Icon";

export default function Reviews({ t }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setActive((current) => (current + 1) % t.reviews.items.length), 6500);
    return () => window.clearInterval(timer);
  }, [t.reviews.items.length]);

  const move = (direction) => setActive((current) => (current + direction + t.reviews.items.length) % t.reviews.items.length);
  const review = t.reviews.items[active];

  return (
    <section className="section reviews" id="reviews">
      <div className="reviews__shape reviews__shape--one" aria-hidden="true"><Icon name="paw" size={120} strokeWidth={1} /></div>
      <div className="container reviews__grid">
        <div className="reviews__intro reveal">
          <div className="eyebrow"><span><Icon name="heart" size={14} /></span>{t.reviews.eyebrow}</div>
          <h2 className="section-title">{t.reviews.title}</h2>
          <p className="section-copy">{t.reviews.description}</p>
          <div className="reviews__controls">
            <button type="button" onClick={() => move(-1)} aria-label={t.actions.previous}><Icon name="arrowLeft" size={20} /></button>
            <button type="button" onClick={() => move(1)} aria-label={t.actions.next}><Icon name="arrow" size={20} /></button>
          </div>
        </div>

        <div className="review-card reveal reveal--right" key={`${active}-${review.name}`}>
          <div className="review-card__quote"><Icon name="quote" size={30} /></div>
          <div className="review-card__stars" aria-label="5 stars">★★★★★</div>
          <blockquote>“{review.text}”</blockquote>
          <div className="review-card__footer">
            <img src={review.image} alt={review.name} loading="lazy" decoding="async" />
            <div><strong>{review.name}</strong><span>{t.reviews.petLabel} {review.pet}</span></div>
            <div className="review-card__dots" aria-label="Review navigation">
              {t.reviews.items.map((item, index) => <button key={item.name} type="button" className={index === active ? "active" : ""} onClick={() => setActive(index)} aria-label={`${index + 1}`} aria-pressed={index === active} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
