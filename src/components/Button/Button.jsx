import { Link } from "react-router-dom";
import Icon from "../Icon/Icon";
import "./Button.css";

// A link or button that looks like a button.
// - to: a page of the site; href: anything else (external links open in a new
//   tab, "#…" and "mailto:" don't); neither: a <button>.
// - variant: "primary" (mustard, the main action), "secondary" (outlined) or
//   "light" (white, on dark sections).
// - arrow: adds an arrow after the text.
function Button({
  children,
  variant = "primary",
  size,
  to,
  href,
  arrow = false,
  className = "",
  ...props
}) {
  const classes = `btn btn-${variant} ${size ? `btn-${size}` : ""} ${className}`;
  const content = (
    <>
      {children}
      {arrow && <Icon name="arrow" size={20} />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
}

export default Button;
