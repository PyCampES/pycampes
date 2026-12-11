import { Link } from "react-router-dom";
import "./Button.css";

// A link to a page of the site (to), a link to another site (href, opens in a
// new tab) or a button (onClick), all with the same look.
function Button({
  children,
  variant = "primary",
  to,
  href,
  onClick,
  icon,
  type = "button",
}) {
  const className = `btn btn-${variant}`;
  const content = (
    <>
      {children}
      {icon && <span className="btn-icon">{icon}</span>}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={className}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={className} onClick={onClick}>
      {content}
    </button>
  );
}

export default Button;
