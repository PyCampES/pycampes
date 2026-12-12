import { Link } from "react-router-dom";
import "./EditionsRow.css";

// The photo of each edition with its year and place, linking to its page.
// Used by the homepage and at the end of each edition's page.
function EditionsRow({ editions }) {
  return (
    <ul className="editions-row">
      {editions.map((item) => (
        <li key={item.year}>
          <Link to={`/previous-editions/${item.year}`}>
            <img src={item.cover} alt="" loading="lazy" />
            <strong>{item.year}</strong>
            <span>{item.location}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default EditionsRow;
