import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { iconChevronUp } from "../../assets";
import "./Accordion.css";

// Questions that open and close on click, with <details>: the browser does
// it, with no state. All the lists with the same `name` on a page behave as
// one: opening a question closes the one that was open.
//
// items: [{ id, question, answer }]. With an id, the question can be linked
// as #faq-<id> and opens when the page loads with that link. Don't change an
// id once it's been shared (the 13-que-llevo email links to
// #faq-comida-y-bebida).
function Accordion({ name, icon, items, openFirst = false }) {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash.startsWith("#faq-")) {
      document.getElementById(hash.slice(1))?.setAttribute("open", "");
    }
  }, [hash]);

  return items.map(({ id, question, answer }, index) => (
    <details
      key={id || question}
      id={id && `faq-${id}`}
      name={name}
      open={openFirst && index === 0}
      className="card accordion-item"
    >
      <summary>
        <img src={icon} alt="" className="accordion-icon" />
        <span>{question}</span>
        <img src={iconChevronUp} alt="" className="accordion-chevron" />
      </summary>
      <div className="accordion-answer">
        {typeof answer === "string" ? <p>{answer}</p> : answer}
      </div>
    </details>
  ));
}

export default Accordion;
