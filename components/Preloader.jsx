"use client";

import { useEffect, useState } from "react";
import LogoMark from "./LogoMark";

// Brief branded intro. It shows once per browser session, hides as soon as
// the page is interactive (at most ~0.9s), and a CSS fallback hides it even
// if JavaScript fails, so it can never get stuck on screen.
export default function Preloader() {
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("mm-intro") === "1";
      sessionStorage.setItem("mm-intro", "1");
    } catch {}
    const t1 = setTimeout(() => setDone(true), seen ? 0 : 700);
    const t2 = setTimeout(() => setGone(true), seen ? 0 : 1300);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (gone) return null;
  return (
    <div className={`mm-preload${done ? " is-done" : ""}`} aria-hidden="true">
      <LogoMark className="mm-preload-mark" />
      <p className="mm-preload-text">Maison Matka</p>
    </div>
  );
}
