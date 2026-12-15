import Icon from "../Icon/Icon";
import Logo from "../Logo/Logo";

export default function Footer({ t }) {
  const links = ["home", "about", "rooms", "services", "gallery", "reviews"];
  return (
    <footer className="footer">
      <div className="container footer__top">
        <div className="footer__brand">
          <Logo light />
          <p>{t.footer.description}</p>
          <div className="footer__socials" aria-label={t.footer.follow}>
            <a href="https://instagram.com/lunapethotel" target="_blank" rel="noreferrer" aria-label="Instagram"><Icon name="instagram" size={18} /></a>
            <a href="https://facebook.com/lunapethotel" target="_blank" rel="noreferrer" aria-label="Facebook"><Icon name="facebook" size={18} /></a>
          </div>
        </div>
        <div className="footer__links"><h3>{t.footer.explore}</h3><nav>{links.map((link) => <a key={link} href={`#${link}`}>{t.nav[link]}</a>)}</nav></div>
        <div className="footer__contact"><h3>{t.footer.contact}</h3><address><a href="tel:+37410123456"><Icon name="phone" size={17} />+374 10 12 34 56</a><a href="mailto:hello@lunapethotel.am"><Icon name="mail" size={17} />hello@lunapethotel.am</a><p><Icon name="pin" size={17} />{t.footer.address}</p></address></div>
      </div>
      <div className="container footer__bottom"><p>{t.footer.rights}</p><nav className="footer__legal"><a href="/privacy">{t.footer.privacy}</a><a href="/terms">{t.footer.terms}</a></nav><span><Icon name="moon" size={14} /> Luna Pet Hotel</span></div>
    </footer>
  );
}
