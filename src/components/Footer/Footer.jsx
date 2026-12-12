import {
  logoPycampWhite,
  iconSocialMail,
  iconSocialTelegram,
  iconSocialTwitter,
  iconSocialGithub,
  iconSocialLinkedin,
} from "../../assets";
import { Link } from "react-router-dom";
import { editions } from "../../data/editions";
import "./Footer.css";

const EMAIL = "pycampes@gmail.com";

function Footer() {
  const socialLinks = [
    {
      href: "https://t.me/pycampes",
      icon: iconSocialTelegram,
      label: "Telegram",
    },
    {
      href: "https://twitter.com/PyCampES",
      icon: iconSocialTwitter,
      label: "Twitter",
    },
    {
      href: "https://github.com/PyCampES",
      icon: iconSocialGithub,
      label: "GitHub",
    },
    {
      href: "https://www.linkedin.com/in/pycampes/",
      icon: iconSocialLinkedin,
      label: "LinkedIn",
    },
  ];

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <img
            src={logoPycampWhite}
            alt="PyCamp España"
            className="footer-logo"
          />
          <p className="footer-description">
            Cuatro días programando proyectos open source con la comunidad
            Python, en una casa rural y con todo incluido. Sin ánimo de lucro.
          </p>
          <a className="footer-email" href={`mailto:${EMAIL}`}>
            <img src={iconSocialMail} alt="" />
            {EMAIL}
          </a>
        </div>

        <nav className="footer-links" aria-label="El evento">
          <h3>El evento</h3>
          <ul>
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

        <nav className="footer-links" aria-label="Archivo">
          <h3>Archivo</h3>
          <ul>
            {editions.map((item) => (
              <li key={item.year}>
                <Link to={`/previous-editions/${item.year}`}>
                  PyCamp {item.year}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/press">Artículos y charlas</Link>
            </li>
          </ul>
        </nav>

        <div className="footer-social">
          <h3>Síguenos</h3>
          <div className="social-icons">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="social-icon"
                aria-label={social.label}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={social.icon} alt="" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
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
