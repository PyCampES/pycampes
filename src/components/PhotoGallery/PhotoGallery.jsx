import { useEffect, useRef, useState } from "react";
import "./PhotoGallery.css";

// A mosaic of photos (the first one large) that opens each photo bigger in a
// lightbox when clicked. photos: [{ src, thumb, alt, caption, focus }]:
// - src: the big version, for the lightbox. Only downloaded when opened.
// - thumb (optional): a smaller version for the mosaic. Defaults to src.
// - focus (optional): the part of the photo kept when the mosaic crops it, as
//   in CSS object-position.
// visible (optional): how many photos the mosaic shows. The rest are only in
// the lightbox, and the last tile of the mosaic says "+N fotos" (it opens like
// any other tile, at its own photo).
// layout (optional): "mosaic" (default) or "masonry", exactly 9 photos in a
// grid with three tall ones and no gaps (for the pages of past editions).
function PhotoGallery({ photos, visible = photos.length, layout = "mosaic" }) {
  const hidden = photos.length - visible;

  const dialogRef = useRef(null);
  const [current, setCurrent] = useState(null);

  const open = (index) => {
    setCurrent(index);
    dialogRef.current.showModal();
  };

  const close = () => dialogRef.current.close();

  const step = (delta) =>
    setCurrent((index) => (index + delta + photos.length) % photos.length);

  // Arrow keys move between photos while the lightbox is open. Escape is
  // handled by <dialog> itself.
  useEffect(() => {
    if (current === null) {
      return;
    }
    const onKeyDown = (event) => {
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const photo = current === null ? null : photos[current];

  return (
    <>
      <div className={`photo-mosaic photo-${layout}`}>
        {photos.slice(0, visible).map((item, index) => {
          const isMore = hidden > 0 && index === visible - 1;
          return (
            <figure key={index} className="photo-mosaic-item">
              <button
                type="button"
                onClick={() => open(index)}
                aria-label={
                  isMore
                    ? `Ver ${hidden} fotos más`
                    : `Ampliar foto: ${item.caption}`
                }
              >
                <img
                  src={item.thumb ?? item.src}
                  alt={item.alt}
                  loading="lazy"
                  style={item.focus && { objectPosition: item.focus }}
                />
                {isMore && (
                  <span className="photo-mosaic-more">+{hidden} fotos</span>
                )}
              </button>
              {!isMore && <figcaption>{item.caption}</figcaption>}
            </figure>
          );
        })}
      </div>

      <dialog
        ref={dialogRef}
        className="photo-lightbox"
        onClose={() => setCurrent(null)}
        // A click on the dark area around the photo (the dialog itself, not
        // its contents) closes it.
        onClick={(event) => event.target === event.currentTarget && close()}
      >
        {photo && (
          <figure>
            <img src={photo.src} alt={photo.alt} />
            <figcaption>
              {photo.caption}
              <span className="photo-lightbox-count">
                {current + 1} / {photos.length}
              </span>
            </figcaption>
          </figure>
        )}
        <button
          type="button"
          className="photo-lightbox-close"
          onClick={close}
          aria-label="Cerrar"
        >
          ×
        </button>
        <button
          type="button"
          className="photo-lightbox-prev"
          onClick={() => step(-1)}
          aria-label="Foto anterior"
        >
          ‹
        </button>
        <button
          type="button"
          className="photo-lightbox-next"
          onClick={() => step(1)}
          aria-label="Foto siguiente"
        >
          ›
        </button>
      </dialog>
    </>
  );
}

export default PhotoGallery;
