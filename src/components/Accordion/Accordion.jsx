import { useEffect } from "react";
import { useLocation } from "react-router-dom";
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

  // Opening a question closes the one that was open; when that one is above,
  // the page gets shorter and the question just tapped moves up, under the
  // fixed navbar or off the screen. Bring it back into view.
  const showOpened = (event) => {
    const details = event.currentTarget;
    const navbarBottom = document.querySelector(".navbar")?.offsetHeight ?? 0;
    if (details.open && details.getBoundingClientRect().top < navbarBottom) {
      details.scrollIntoView({ block: "start" });
    }
  };

  return items.map(({ id, question, answer }, index) => (
    <details
      key={id || question}
      id={id && `faq-${id}`}
      name={name}
      open={openFirst && index === 0}
      className="accordion-item"
      onToggle={showOpened}
    >
      <summary>
        <img src={icon} alt="" className="accordion-icon" />
        <span>{question}</span>
        <span className="accordion-toggle" aria-hidden="true" />
      </summary>
      <div className="accordion-answer">
        {typeof answer === "string" ? <p>{answer}</p> : answer}
      </div>
    </details>
  ));
}

export default Accordion;
