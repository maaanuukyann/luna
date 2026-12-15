import Icon from "../Icon/Icon";

export default function Logo({ light = false }) {
  return (
    <a className={`logo ${light ? "logo--light" : ""}`} href="#home" aria-label="Luna Pet Hotel">
      <span className="logo__mark"><Icon name="moon" size={23} strokeWidth={2.2} /></span>
      <span className="logo__copy">
        <strong>Luna</strong>
        <small>Pet Hotel</small>
      </span>
    </a>
  );
}
