import { Link } from "react-router-dom";
import Icon from "../Icon/Icon";
import { logoPycampWhite } from "../../assets";
import { editions } from "../../data/editions";
import "./Footer.css";

const EMAIL = "pycampes@gmail.com";

const social = [
  { href: "https://t.me/pycampes", icon: "telegram", label: "Telegram" },
  { href: "https://twitter.com/PyCampES", icon: "twitter", label: "Twitter" },
  { href: "https://github.com/PyCampES", icon: "github", label: "GitHub" },
  {
    href: "https://www.linkedin.com/in/pycampes/",
    icon: "linkedin",
    label: "LinkedIn",
  },
];

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img
            src={logoPycampWhite}
            alt="PyCamp España"
            width="1002"
            height="213"
          />
          <p>
            Cuatro días programando proyectos open source con la comunidad
            Python, en una casa rural y con todo incluido. Sin ánimo de lucro.
          </p>
          <a className="footer-email" href={`mailto:${EMAIL}`}>
            <Icon name="mail" size={20} />
            {EMAIL}
          </a>
        </div>

        <nav className="footer-column" aria-label="El evento">
          <h2>El evento</h2>
          <ul role="list">
            <li>
              <Link to="/event">Próximo PyCamp</Link>
            </li>
            <li>
              <Link to="/faqs">Preguntas frecuentes</Link>
            </li>
            <li>
              <Link to="/diversity">Código de conducta</Link>
            </li>
          </ul>
        </nav>

        <nav className="footer-column" aria-label="Archivo">
          <h2>Archivo</h2>
          <ul role="list">
            {editions.map((item) => (
              <li key={item.year}>
                <Link to={`/previous-editions/${item.year}`}>
                  PyCamp {item.year}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-column">
          <h2>Síguenos</h2>
          <ul className="footer-social" role="list">
            {social.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                >
                  <Icon name={item.icon} size={20} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} PyCamp España</p>
        <p>
          Organiza{" "}
          <a
            href="https://es.python.org/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Python España
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
