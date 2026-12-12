import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { logoPycampWhite } from "../../assets";
import "./Navbar.css";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <img src={logoPycampWhite} alt="PyCamp España" />
        </Link>

        <button
          className={`hamburger ${isMenuOpen ? "active" : ""}`}
          onClick={toggleMenu}
          aria-label="Menú de navegación"
          aria-expanded={isMenuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* NavLink marca "active" en el navegador y acepta la barra final
            (/previous-editions/), así el HTML estático y React coinciden. */}
        <ul className={`navbar-links ${isMenuOpen ? "active" : ""}`}>
          <li>
            <NavLink
              to="/event"
              className="navbar-link"
              onClick={closeMenu}
            >
              Próxima edición
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/previous-editions"
              className="navbar-link"
              onClick={closeMenu}
            >
              Ediciones anteriores
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/faqs"
              className="navbar-link"
              onClick={closeMenu}
            >
              Preguntas frecuentes
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/diversity"
              className="navbar-link"
              onClick={closeMenu}
            >
              Código de conducta
            </NavLink>
          </li>
          <li>
            <Link
              to="/event"
              className="navbar-link navbar-cta"
              onClick={closeMenu}
            >
              Reservar plaza
            </Link>
          </li>
        </ul>
      </div>

      {isMenuOpen && <div className="navbar-overlay" onClick={closeMenu}></div>}
    </nav>
  );
}

export default Navbar;
