"use client";

import { useState } from "react";

// Wraps the site's forms. Submissions are not sent anywhere yet: connect an
// email service or API route in `handleSubmit` before launch.
export default function SubmitForm({ children, successTitle = "Thank you!", successMessage, ...props }) {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
    e.currentTarget.closest("section")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (sent) {
    return (
      <div className="form-success" role="status">
        <h2>{successTitle}</h2>
        <p>{successMessage}</p>
      </div>
    );
  }

  return (
    <form {...props} onSubmit={handleSubmit}>
      {children}
    </form>
  );
}
