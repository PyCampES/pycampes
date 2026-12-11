import Button from "../../components/Button/Button";
import PageMeta from "../../components/PageMeta";
import "./NotFound.css";

function NotFound() {
  return (
    <>
      <PageMeta title="Página no encontrada" />
      <section className="not-found">
        <div className="container">
          <p className="not-found-code" aria-hidden="true">
            404
          </p>
          <h1>
            Esta página se fue <span className="highlight">de paseo</span>
          </h1>
          <p className="lead">
            La página que buscas no existe o se ha movido. Puede que el enlace
            esté roto o que la dirección sea incorrecta.
          </p>
          <div className="buttons">
            <Button to="/" arrow>
              Volver al inicio
            </Button>
            <Button to="/faqs" variant="secondary">
              Preguntas frecuentes
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

export default NotFound;
