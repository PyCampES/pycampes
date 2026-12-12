import Button from "../Button/Button";
import "./CTA.css";

// Green block at the end of a page, with a title and one or two buttons:
// primaryButton and secondaryButton are { text, to } or { text, href }. `id`
// lets the title be linked as #<id>. With a photo, it is a card with the
// photo on the right instead of a full-width band.
function CTA({
  id,
  title,
  description,
  primaryButton,
  secondaryButton,
  photo,
}) {
  return (
    <section className={`cta-section ${photo ? "cta-with-photo" : ""}`}>
      <div className="container cta-container">
        <div className="cta-text">
          <h2 id={id} className="cta-title">
            {title}
          </h2>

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
        {photo && (
          <div className="cta-photo">
            <img src={photo} alt="" loading="lazy" />
          </div>
        )}
      </div>
    </section>
  );
}

export default CTA;
