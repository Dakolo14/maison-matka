"use client";

import { useCallback, useEffect, useState } from "react";

export default function PropertyGallery({ images, title }) {
  const [index, setIndex] = useState(null);
  const open = index !== null;

  const step = useCallback((n) => setIndex((i) => (i + n + images.length) % images.length), [images.length]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  return (
    <>
      <div className="property-gallery">
        <div className="gallery-main">
          <img src={images[0]} alt={title} className="img-cover" onClick={() => setIndex(0)} />
        </div>
        <div className="gallery-side">
          {images.slice(1, 3).map((src, i) => (
            <div className="gallery-item" key={src}>
              <img
                src={src}
                alt={`${title}, view ${i + 2}`}
                className="img-cover"
                onClick={() => setIndex(i + 1)}
              />
            </div>
          ))}
        </div>
      </div>

      <div
        className="lightbox"
        style={{ display: open ? "block" : "none" }}
        onClick={(e) => e.target === e.currentTarget && setIndex(null)}
        role="dialog"
        aria-modal="true"
        aria-label={`${title} photos`}
      >
        <button type="button" className="close-lightbox" aria-label="Close" onClick={() => setIndex(null)}>
          ×
        </button>
        {open && (
          <img className="lightbox-content" src={images[index]} alt={`${title}, photo ${index + 1}`} />
        )}
        <button type="button" className="prev" aria-label="Previous photo" onClick={() => step(-1)}>
          ❮
        </button>
        <button type="button" className="next" aria-label="Next photo" onClick={() => step(1)}>
          ❯
        </button>
      </div>
    </>
  );
}
