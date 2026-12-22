import { Brand } from "./header";
import { legalName } from "./site";

export default function Footer() {
  return <footer className="shell">
    <div className="footer-row">
      <Brand/>
      <div className="footer-links">
        <a href="/#research">Research</a>
        <a href="/#engineering">Engineering</a>
        <a href="/#about">About</a>
        <a href="/#faq">FAQ</a>
        <a href="/contact">Partner with us</a>
        <a href="/contact#offices">Offices</a>
      </div>
    </div>
    <div className="footer-row footer-meta">
      <small>© {new Date().getFullYear()} {legalName}</small>
      <div className="footer-links">
        <a href="mailto:hello@infinitica.com">hello@infinitica.com</a>
        <a href="/privacy">Privacy</a>
        <a href="/terms">Terms</a>
        <a href="#home">Back to top ↑</a>
      </div>
    </div>
  </footer>;
}
