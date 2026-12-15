"use client";

import { useEffect, useState } from "react";
import Icon from "../Icon/Icon";
import { trackEvent } from "../../lib/analytics";

const roomKeys = ["cozy", "deluxe", "vip"];
const roomGalleries = [
  ["/images/gallery/cat-room.webp", "/images/rooms/cozy-room.webp", "/images/gallery/hotel-room.webp"],
  ["/images/gallery/dogs-playing.webp", "/images/rooms/deluxe-suite.webp", "/images/gallery/grooming.webp"],
  ["/images/rooms/vip-suite.webp", "/images/gallery/hotel-room.webp", "/images/gallery/playground.webp"],
];

export default function Rooms({ t, language }) {
  const [activeRoom, setActiveRoom] = useState(null);

  useEffect(() => {
    if (activeRoom === null) return undefined;
    const close = (event) => event.key === "Escape" && setActiveRoom(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", close);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", close); };
  }, [activeRoom]);

  const openRoom = (index) => {
    setActiveRoom(index);
    trackEvent("room_view", language);
  };

  const chooseRoom = (index) => {
    window.dispatchEvent(new CustomEvent("luna-select-room", { detail: roomKeys[index] }));
    setActiveRoom(null);
    window.setTimeout(() => document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" }), 80);
  };

  return (
    <section className="section rooms" id="rooms">
      <div className="container">
        <div className="section-heading section-heading--center reveal">
          <div className="eyebrow"><span><Icon name="home" size={14} /></span>{t.rooms.eyebrow}</div>
          <h2 className="section-title">{t.rooms.title}</h2>
          <p className="section-copy">{t.rooms.description}</p>
        </div>
        <div className="rooms__grid">
          {t.rooms.cards.map((room, index) => (
            <article data-tilt data-tilt-strength="5" className={`room-card reveal ${room.popular ? "room-card--popular" : ""}`} key={room.name} style={{ "--delay": `${index * 100}ms` }}>
              <div className="room-card__image">
                <img src={room.image} alt={room.alt} loading="lazy" decoding="async" />
                {room.popular && <span className="room-card__popular"><Icon name="sparkles" size={14} />{t.rooms.popular}</span>}
              </div>
              <div className="room-card__body">
                <div className="room-card__title"><h3>{room.name}</h3><p><strong>{room.price}</strong><span>{t.rooms.perDay}</span></p></div>
                <p className="room-card__description">{room.description}</p>
                <ul>{room.features.map((feature) => <li key={feature}><span><Icon name="check" size={14} strokeWidth={2.4} /></span>{feature}</li>)}</ul>
                <button className="room-card__link" type="button" onClick={() => openRoom(index)}>{t.actions.details}<Icon name="arrow" size={17} /></button>
              </div>
            </article>
          ))}
        </div>
      </div>
      {activeRoom !== null && (
        <div className="room-modal" role="dialog" aria-modal="true" aria-label={t.rooms.cards[activeRoom].name} onMouseDown={(event) => event.target === event.currentTarget && setActiveRoom(null)}>
          <article className="room-modal__panel">
            <button className="room-modal__close" type="button" onClick={() => setActiveRoom(null)} aria-label={t.actions.close}><Icon name="close" size={20} /></button>
            <div className="room-modal__gallery">
              <img className="room-modal__hero" src={roomGalleries[activeRoom][0]} alt={t.rooms.cards[activeRoom].alt} decoding="async" />
              <div>{roomGalleries[activeRoom].slice(1).map((image) => <img src={image} alt="" key={image} loading="lazy" decoding="async" />)}</div>
            </div>
            <div className="room-modal__content">
              <div className="eyebrow"><span><Icon name="moon" size={14} /></span>{t.rooms.modal.exclusive}</div>
              <div className="room-modal__title"><h3>{t.rooms.cards[activeRoom].name}</h3><p><strong>{t.rooms.cards[activeRoom].price}</strong><span>{t.rooms.perDay}</span></p></div>
              <p>{t.rooms.cards[activeRoom].details}</p>
              <div className="room-modal__best"><Icon name="heart" size={18} /><span><small>{t.rooms.modal.bestFor}</small><strong>{t.rooms.cards[activeRoom].bestFor}</strong></span></div>
              <h4>{t.rooms.modal.included}</h4>
              <ul>{t.rooms.cards[activeRoom].features.map((feature) => <li key={feature}><Icon name="check" size={15} />{feature}</li>)}</ul>
              <button className="button" type="button" onClick={() => chooseRoom(activeRoom)}>{t.rooms.modal.choose}<Icon name="arrow" size={18} /></button>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
