import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { logoPycampWhite } from "../../assets";
import { edition } from "../../data/edition";
import "./Navbar.css";

const links = [
  { to: "/event", text: "Próximo PyCamp" },
  { to: "/previous-editions", text: "Ediciones anteriores" },
  { to: "/faqs", text: "Preguntas frecuentes" },
  { to: "/diversity", text: "Código de conducta" },
];

// A floating bar at the top of every page. On narrow screens the links fold
// into a menu, but "Reservar plaza" stays visible.
function Navbar() {
  // The menu is open on the page where it was opened: changing page closes it.
  const location = useLocation();
  const [openOn, setOpenOn] = useState(null);
  const open = openOn === location.key;
  const setOpen = (value) => setOpenOn(value ? location.key : null);

  // Escape closes it too.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => event.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="navbar">
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>
      <nav className="navbar-bar" aria-label="Principal">
        <Link to="/" className="navbar-logo">
          <img
            src={logoPycampWhite}
            alt="PyCamp España, inicio"
            width="1002"
            height="213"
          />
        </Link>

        <ul
          id="navbar-menu"
          className={`navbar-links ${open ? "open" : ""}`}
          role="list"
        >
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} className="navbar-link" end>
                {link.text}
              </NavLink>
            </li>
          ))}
        </ul>

        <Link
          to={edition.dates ? "/event#reservar" : "/event#aviso"}
          className="btn btn-primary navbar-cta"
        >
          Reservar plaza
        </Link>

        <button
          type="button"
          className="navbar-toggle"
          aria-expanded={open}
          aria-controls="navbar-menu"
          onClick={() => setOpen(!open)}
        >
          <span className="visually-hidden">
            {open ? "Cerrar menú" : "Abrir menú"}
          </span>
          <span className="navbar-toggle-lines" aria-hidden="true" />
        </button>
      </nav>
    </header>
  );
}

export default Navbar;
