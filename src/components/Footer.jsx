import { Link } from "react-router-dom";
import Logo from "./Logo";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <Logo />
          <p>Creating brighter futures for children in need.</p>
        </div>
        <nav className="site-footer__nav" aria-label="Footer">
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/programs">Our Programs</Link>
          <Link to="/gallery">Gallery</Link>
        </nav>
      </div>
      <p className="site-footer__copy">© {year} Amani Village of Hope</p>
    </footer>
  );
}

export default Footer;
