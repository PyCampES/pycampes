import Button from "../Button/Button";
import "./CTA.css";

function CTA({
  title,
  description,
  primaryButton,
  secondaryButton,
  tertiaryButton,
  background = "green",
}) {
  const buttons = [
    [primaryButton, "primary"],
    [secondaryButton, "secondary"],
    [tertiaryButton, "secondary"],
  ].filter(([button]) => button);

  return (
    <section className={`cta-section cta-${background}`}>
      <div className="container cta-container">
        <h2 className="cta-title">{title}</h2>

        {description && <p className="cta-description">{description}</p>}

        <div className="cta-buttons">
          {buttons.map(([button, defaultVariant]) => (
            <Button
              key={button.text}
              variant={button.variant || defaultVariant}
              to={button.to}
              href={button.href}
            >
              {button.text}
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CTA;
