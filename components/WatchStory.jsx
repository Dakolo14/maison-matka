"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// "Watch Our Story" banner. With a video it opens a player; until the client
// supplies one (set `site.storyVideo`), it links to the written story instead.
export default function WatchStory({ videoSrc }) {
  const [open, setOpen] = useState(false);
  const video = useRef(null);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    video.current?.play().catch(() => {});
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <section className="watch-story-section" style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}>
        <div className="watch-story-content">
          <h2 className="watch-story-title">{videoSrc ? "Watch Our Story" : "Discover Our Story"}</h2>
          {videoSrc ? (
            <button
              type="button"
              className="watch-story-play-btn"
              aria-label="Play video"
              onClick={() => setOpen(true)}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z"></path>
              </svg>
            </button>
          ) : (
            <Link href="/story" className="btn btn-primary">
              <span className="text text-1">Read Our Story</span>
              <span className="text text-2" aria-hidden="true">
                Read Our Story
              </span>
            </Link>
          )}
        </div>
      </section>

      {videoSrc && (
        <div
          className={`video-modal${open ? " active" : ""}`}
          onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <div className="video-modal-content">
            <button
              type="button"
              className="video-modal-close"
              aria-label="Close video"
              onClick={() => setOpen(false)}
            >
              ×
            </button>
            {open && (
              <video ref={video} controls>
                <source src={videoSrc} type="video/mp4" />
              </video>
            )}
          </div>
        </div>
      )}
    </>
  );
}
