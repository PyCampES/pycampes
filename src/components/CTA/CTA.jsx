import "./CTA.css";

// The dark green card that closes a page: a title, a sentence and its
// buttons (children). photo is optional and sits on the right on wide
// screens.
function CTA({ title, text, photo, children }) {
  return (
    <section className="section cta" aria-labelledby="cta-title">
      <div className="container">
        <div className={`cta-card ${photo ? "cta-with-photo" : ""}`}>
          <div className="cta-text">
            <h2 id="cta-title">{title}</h2>
            {text && <p>{text}</p>}
            <div className="buttons">{children}</div>
          </div>
          {photo && (
            <img src={photo} alt="" className="cta-photo" loading="lazy" />
          )}
        </div>
      </div>
    </section>
  );
}

export default CTA;
