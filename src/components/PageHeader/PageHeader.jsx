import "./PageHeader.css";

// The top of every page except the home page: eyebrow, title, lead text and,
// as children, whatever the page needs under them (facts, a search box…).
function PageHeader({ eyebrow, title, lead, children }) {
  return (
    <header className="page-header">
      <div className="container">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </header>
  );
}

export default PageHeader;
