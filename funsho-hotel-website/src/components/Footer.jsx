import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import "../css/Footer.css";

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-main">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span className="footer-logo-mark">F</span>
            <span>
              FUNSHO
              <small>HOTEL</small>
            </span>
          </Link>

          <p>
            Stay relaxed. Feel at home. Experience comfort, thoughtful
            hospitality and memorable moments at FUNSHO HOTEL.
          </p>
        </div>

        <div className="footer-column">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/rooms">Our Rooms</Link>
          <Link to="/about">About Us</Link>
          <a href="#facilities">Facilities</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-column">
          <h3>Contact Us</h3>
          <span>
            <MapPin size={16} /> Lagos, Nigeria
          </span>
          <span>
            <Phone size={16} /> +234 800 000 0000
          </span>
          <span>
            <Mail size={16} /> info@funshohotel.com
          </span>
        </div>

        <div className="footer-column footer-newsletter">
          <h3>Stay Connected</h3>
          <p>We look forward to welcoming you.</p>
          <Link to="/rooms" className="footer-book-link">
            Explore Our Rooms <ArrowRight size={15} />
          </Link>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} FUNSHO HOTEL. All rights reserved.</p>
        <p>Stay Relaxed. Feel at Home.</p>
      </div>
    </footer>
  );
}

export default Footer;
