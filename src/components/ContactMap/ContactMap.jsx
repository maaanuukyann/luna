import { useState } from "react";
import Icon from "../Icon/Icon";

export default function ContactMap({ t }) {
  const [mapLoaded, setMapLoaded] = useState(false);

  return (
    <section className="contact-map section" id="contact">
      <div className="container">
        <div className="section-heading section-heading--center reveal"><div className="eyebrow"><span><Icon name="pin" size={14} /></span>{t.contactSection.eyebrow}</div><h2 className="section-title">{t.contactSection.title}</h2><p className="section-copy">{t.contactSection.description}</p></div>
        <div className="contact-map__shell reveal">
          {mapLoaded ? (
            <iframe title={t.contactSection.mapTitle} src="https://www.google.com/maps?q=42%20Komitas%20Avenue%2C%20Yerevan&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          ) : (
            <button className="contact-map__load" type="button" onClick={() => setMapLoaded(true)}>
              <Icon name="pin" size={22} />
              <span>{t.contactSection.mapTitle}</span>
            </button>
          )}
          <div className="contact-map__card">
            <span className="contact-map__open"><i />{t.contactSection.open}</span>
            <h3>Luna Pet Hotel</h3>
            <p><Icon name="pin" size={18} />{t.footer.address}</p>
            <a href="tel:+37410123456"><Icon name="phone" size={18} />+374 10 12 34 56</a>
            <a href="mailto:hello@lunapethotel.am"><Icon name="mail" size={18} />hello@lunapethotel.am</a>
            <a className="button" href="https://www.google.com/maps/search/?api=1&query=42+Komitas+Avenue+Yerevan" target="_blank" rel="noreferrer">{t.contactSection.directions}<Icon name="arrow" size={18} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
