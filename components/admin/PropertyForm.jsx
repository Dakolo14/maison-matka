"use client";

import { upload } from "@vercel/blob/client";
import { useActionState, useRef, useState } from "react";
import { saveProperty } from "@/app/admin/actions";
import { STATUSES, TYPES } from "@/lib/properties";

const CITIES = ["Calgary", "Red Deer", "Edmonton", "Airdrie", "Cochrane", "Okotoks", "Lethbridge"];

function Field({ label, name, error, hint, children }) {
  return (
    <div className={`admin-field${error ? " has-error" : ""}`}>
      <label htmlFor={name}>{label}</label>
      {children}
      {hint && !error && <small>{hint}</small>}
      {error && <small className="admin-error">{error}</small>}
    </div>
  );
}

function Photos({ images, setImages, uploading, setUploading, error }) {
  const input = useRef(null);
  const [uploadError, setUploadError] = useState("");

  async function onFiles(e) {
    const files = [...e.target.files];
    e.target.value = "";
    if (!files.length) return;
    setUploadError("");
    setUploading((n) => n + files.length);
    await Promise.all(
      files.map(async (file) => {
        try {
          const safe = file.name.toLowerCase().replace(/[^a-z0-9.]+/g, "-");
          const blob = await upload(`properties/${safe}`, file, {
            access: "public",
            handleUploadUrl: "/api/admin/upload",
          });
          setImages((list) => [...list, blob.url]);
        } catch {
          setUploadError(`Couldn't upload ${file.name}. Use a JPG, PNG or WebP under 15 MB.`);
        } finally {
          setUploading((n) => n - 1);
        }
      }),
    );
  }

  const move = (i, to) =>
    setImages((list) => {
      const next = [...list];
      const [item] = next.splice(i, 1);
      next.splice(to, 0, item);
      return next;
    });

  return (
    <div className={`admin-field${error ? " has-error" : ""}`}>
      <label>Photos</label>
      <small>The first photo is the cover shown on listing cards.</small>
      <div className="admin-photos">
        {images.map((src, i) => (
          <figure key={src}>
            <img src={src} alt={`Photo ${i + 1}`} />
            {i === 0 && <span className="admin-cover">Cover</span>}
            <figcaption>
              {i > 0 && (
                <button type="button" onClick={() => move(i, 0)} title="Make cover photo">
                  ★
                </button>
              )}
              {i > 0 && (
                <button type="button" onClick={() => move(i, i - 1)} title="Move left">
                  ←
                </button>
              )}
              {i < images.length - 1 && (
                <button type="button" onClick={() => move(i, i + 1)} title="Move right">
                  →
                </button>
              )}
              <button
                type="button"
                onClick={() => setImages((list) => list.filter((_, j) => j !== i))}
                title="Remove photo"
              >
                ✕
              </button>
            </figcaption>
          </figure>
        ))}
        {Array.from({ length: uploading }, (_, i) => (
          <figure key={`up-${i}`} className="is-uploading">
            <span>Uploading…</span>
          </figure>
        ))}
        <button type="button" className="admin-photo-add" onClick={() => input.current?.click()}>
          + Add photos
        </button>
      </div>
      <input
        ref={input}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        multiple
        hidden
        onChange={onFiles}
      />
      {(uploadError || error) && <small className="admin-error">{uploadError || error}</small>}
    </div>
  );
}

export default function PropertyForm({ property }) {
  const [state, action, pending] = useActionState(saveProperty, null);
  const [images, setImages] = useState(property?.images ?? []);
  const [uploading, setUploading] = useState(0);
  const e = state?.errors ?? {};
  const p = property ?? { status: "For Sale", published: true };

  return (
    <form action={action} className="admin-card admin-form">
      {p.id && <input type="hidden" name="id" value={p.id} />}
      <input type="hidden" name="images" value={JSON.stringify(images)} />

      <Field label="Title" name="title" error={e.title}>
        <input
          id="title"
          name="title"
          defaultValue={p.title}
          placeholder="e.g. Modern Downtown Condo"
          required
        />
      </Field>

      <div className="admin-row">
        <Field label="Listing type" name="status">
          <select id="status" name="status" defaultValue={p.status}>
            {STATUSES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>
        <Field label="Price (CAD)" name="price" error={e.price} hint="For rentals, the monthly rent.">
          <input
            id="price"
            name="price"
            inputMode="numeric"
            defaultValue={p.price}
            placeholder="450000"
            required
          />
        </Field>
      </div>

      <div className="admin-row">
        <Field label="City" name="city" error={e.city}>
          <input id="city" name="city" list="city-list" defaultValue={p.city} required />
          <datalist id="city-list">
            {CITIES.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </Field>
        <Field label="Property type" name="type">
          <input id="type" name="type" list="type-list" defaultValue={p.type} placeholder="House" />
          <datalist id="type-list">
            {TYPES.map((t) => (
              <option key={t} value={t} />
            ))}
          </datalist>
        </Field>
      </div>

      <div className="admin-row admin-row-3">
        <Field label="Bedrooms" name="beds">
          <input id="beds" name="beds" defaultValue={p.beds} placeholder="3 or Studio" />
        </Field>
        <Field label="Bathrooms" name="baths">
          <input id="baths" name="baths" defaultValue={p.baths} placeholder="2" />
        </Field>
        <Field label="Size (sq ft)" name="sqft">
          <input id="sqft" name="sqft" defaultValue={p.sqft} placeholder="1,200" />
        </Field>
      </div>

      <Field label="Short summary" name="summary" hint="One line, shown on the home page cards.">
        <input id="summary" name="summary" maxLength={200} defaultValue={p.summary} />
      </Field>

      <Field label="Full description" name="desc">
        <textarea id="desc" name="desc" rows={6} defaultValue={p.desc} />
      </Field>

      <Photos
        images={images}
        setImages={setImages}
        uploading={uploading}
        setUploading={setUploading}
        error={e.images}
      />

      <div className="admin-checks">
        <label>
          <input type="checkbox" name="published" defaultChecked={p.published} /> Show on site
        </label>
        <label>
          <input type="checkbox" name="featured" defaultChecked={p.featured} /> Feature on home page
        </label>
      </div>

      {state?.error && (
        <p className="admin-error" role="alert">
          {state.error}
        </p>
      )}
      <div className="admin-form-actions">
        <button
          type="submit"
          className="admin-btn"
          disabled={pending || uploading > 0 || images.length === 0}
        >
          {pending ? "Saving…" : p.id ? "Save changes" : "Add property"}
        </button>
        {uploading > 0 && <small>Waiting for photos to finish uploading…</small>}
        {!uploading && images.length === 0 && <small>Add at least one photo to save.</small>}
      </div>
    </form>
  );
}
