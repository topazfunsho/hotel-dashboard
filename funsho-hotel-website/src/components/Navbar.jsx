import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import "../css/Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setMenuOpen(false);

  const sectionLink = (section) => {
    closeMenu();

    if (location.pathname === "/") {
      document.getElementById(section)?.scrollIntoView({
        behavior: "smooth",
      });
    } else {
      window.location.href = `/#${section}`;
    }
  };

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

          <button onClick={() => sectionLink("about")}>About Us</button>

          <button onClick={() => sectionLink("facilities")}>Facilities</button>

          <button onClick={() => sectionLink("contact")}>Contact</button>
        </div>

        <Link to="/booking" className="nav-book-button" onClick={closeMenu}>
          <Phone size={15} />
          Book Your Stay
        </Link>
      </nav>
    </header>
  );
}

export default Navbar;
