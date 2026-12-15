import Icon from "../Icon/Icon";

export default function Signature({ items }) {
  const repeatedItems = [...items, ...items];

  return (
    <aside className="signature" aria-label={items.join(", ")}>
      <div className="signature__track">
        {repeatedItems.map((item, index) => (
          <span key={`${item}-${index}`} aria-hidden={index >= items.length}>
            {item}<i><Icon name={index % 2 ? "moon" : "paw"} size={15} /></i>
          </span>
        ))}
      </div>
    </aside>
  );
}
