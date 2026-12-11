import Button from "../Button/Button";
import "./CTA.css";

// Green block at the end of a page, with a title and one or two buttons:
// primaryButton and secondaryButton are { text, to } or { text, href }.
function CTA({ title, description, primaryButton, secondaryButton }) {
  return (
    <section className="cta-section">
      <div className="container cta-container">
        <h2 className="cta-title">{title}</h2>

        {description && <p className="cta-description">{description}</p>}

        <div className="cta-buttons">
          {primaryButton && (
            <Button
              variant="primary"
              to={primaryButton.to}
              href={primaryButton.href}
            >
              {primaryButton.text}
            </Button>
          )}

          {secondaryButton && (
            <Button
              variant="secondary"
              to={secondaryButton.to}
              href={secondaryButton.href}
            >
              {secondaryButton.text}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

export default CTA;
