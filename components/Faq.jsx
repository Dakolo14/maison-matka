"use client";

import { useState } from "react";
import Icon from "./Icon";

export default function Faq({ title, items }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="faq-custom-scope">
      <div className="faq-custom-scope__container">
        <h2 className="faq-custom-scope__headline">{title}</h2>
        {items.map((item, i) => {
          const open = openIndex === i;
          return (
            <div className={`faq-custom-scope__item${open ? " active" : ""}`} key={item.q}>
              <button
                type="button"
                className="faq-custom-scope__header"
                aria-expanded={open}
                onClick={() => setOpenIndex(open ? null : i)}
              >
                <h3 className="faq-custom-scope__question">{item.q}</h3>
                <Icon name="chevron-down" className="faq-custom-scope__icon" />
              </button>
              <div className="faq-custom-scope__content" style={{ maxHeight: open ? "500px" : undefined }}>
                <p className="faq-custom-scope__answer">{item.a}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
