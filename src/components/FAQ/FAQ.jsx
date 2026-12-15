import Icon from "../Icon/Icon";

export default function FAQ({ t }) {
  return (
    <section className="faq section" id="faq">
      <div className="container faq__layout">
        <div className="faq__intro reveal">
          <div className="eyebrow"><span><Icon name="paw" size={14} /></span>{t.faq.eyebrow}</div>
          <h2 className="section-title">{t.faq.title}</h2>
          <p className="section-copy">{t.faq.description}</p>
          <a className="button button--ghost" href="tel:+37410123456"><Icon name="phone" size={18} />{t.faq.call}</a>
        </div>
        <div className="faq__list reveal">
          {t.faq.items.map((item, index) => <details key={item.question} open={index === 0}><summary><span>0{index + 1}</span><strong>{item.question}</strong><i><Icon name="arrow" size={18} /></i></summary><p>{item.answer}</p></details>)}
        </div>
      </div>
    </section>
  );
}
