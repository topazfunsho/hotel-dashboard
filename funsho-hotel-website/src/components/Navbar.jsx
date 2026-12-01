import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import "../css/Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="navbar">
        <Link to="/" className="nav-brand" onClick={closeMenu}>
          <span className="brand-mark">F</span>
          <span className="brand-name">
            FUNSHO
            <small>HOTEL</small>
          </span>
        </Link>

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          <Link to="/" onClick={closeMenu}>
            Home
          </Link>
          <Link to="/rooms" onClick={closeMenu}>
            Our Rooms
          </Link>
          <a href="#about" onClick={closeMenu}>
            About Us
          </a>
          <a href="#facilities" onClick={closeMenu}>
            Facilities
          </a>
          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>
        </div>

        <a href="#booking" className="nav-book-button">
          <Phone size={15} />
          Book Your Stay
        </a>
      </nav>
    </header>
  );
}

export default Navbar;
