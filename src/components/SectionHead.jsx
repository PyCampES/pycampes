// The eyebrow, title and lead text that open a section (see .section-head in
// global.css).
function SectionHead({ eyebrow, title, lead, center = false, id }) {
  return (
    <div className={`section-head ${center ? "center" : ""}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id}>{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}

export default SectionHead;
