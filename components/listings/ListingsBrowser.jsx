"use client";

import { useMemo, useState } from "react";
import Icon from "@/components/Icon";
import ListingCard from "./ListingCard";

const EMPTY = { q: "", city: "", type: "", min: "", max: "" };

export default function ListingsBrowser({ properties }) {
  const [f, setF] = useState(EMPTY);
  const set = (key) => (e) => setF((prev) => ({ ...prev, [key]: e.target.value }));

  const cities = useMemo(() => [...new Set(properties.map((p) => p.city))].sort(), [properties]);
  const types = useMemo(() => [...new Set(properties.map((p) => p.type))].sort(), [properties]);

  const results = properties.filter((p) => {
    const q = f.q.trim().toLowerCase();
    const haystack = `${p.title} ${p.city} ${p.type} ${p.status} ${p.summary}`.toLowerCase();
    const min = parseFloat(f.min) || 0;
    const max = parseFloat(f.max) || Infinity;
    return (
      (!q || haystack.includes(q)) &&
      (!f.city || p.city === f.city) &&
      (!f.type || p.type === f.type) &&
      p.price >= min &&
      p.price <= max
    );
  });

  return (
    <div className="search-container">
      <div className="search-bar-wrapper">
        <Icon name="search" className="search-icon" />
        <input
          type="search"
          className="search-bar-input"
          placeholder="Search by property name, city, or keyword..."
          aria-label="Search properties"
          value={f.q}
          onChange={set("q")}
        />
      </div>

      <div className="filters-row">
        <div className="filter-group">
          <label className="filter-label" htmlFor="locationSelect">
            Location:
          </label>
          <select id="locationSelect" className="filter-select" value={f.city} onChange={set("city")}>
            <option value="">All Cities</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <label className="filter-label" htmlFor="typeSelect">
            Type:
          </label>
          <select id="typeSelect" className="filter-select" value={f.type} onChange={set("type")}>
            <option value="">All Types</option>
            {types.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <label className="filter-label" htmlFor="minPrice">
            Price:
          </label>
          <input
            type="number"
            id="minPrice"
            className="price-input"
            placeholder="Min"
            value={f.min}
            onChange={set("min")}
          />
          <span style={{ color: "#0a1a2f" }}>-</span>
          <input
            type="number"
            className="price-input"
            placeholder="Max"
            aria-label="Maximum price"
            value={f.max}
            onChange={set("max")}
          />
        </div>
        <button type="button" className="view-all-btn" onClick={() => setF(EMPTY)}>
          Clear Selection
        </button>
      </div>

      <div className="listing-grid">
        {results.map((p) => (
          <ListingCard key={p.id} p={p} />
        ))}
        <div className={`no-results${results.length ? "" : " visible"}`}>
          <p>No properties found matching your criteria.</p>
        </div>
      </div>
    </div>
  );
}
