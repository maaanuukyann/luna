import Icon from "../Icon/Icon";

export default function Schedule({ t }) {
  return (
    <section className="section schedule">
      <div className="container">
        <div className="section-heading section-heading--center reveal">
          <div className="eyebrow"><span><Icon name="clock" size={14} /></span>{t.schedule.eyebrow}</div>
          <h2 className="section-title">{t.schedule.title}</h2>
          <p className="section-copy">{t.schedule.description}</p>
        </div>
        <div className="schedule__timeline">
          {t.schedule.items.map((item, index) => (
            <article className="schedule-item reveal" key={`${item.time}-${item.title}`} style={{ "--delay": `${index * 60}ms` }}>
              <time>{item.time}</time>
              <div className="schedule-item__dot"><Icon name={item.icon} size={21} /></div>
              <h3>{item.title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
