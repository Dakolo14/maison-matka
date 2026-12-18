import Link from "next/link";
import Icon from "@/components/Icon";
import { formatPrice } from "@/lib/properties";

export default function ListingCard({ p }) {
  return (
    <Link href={`/listings/${p.id}`} className="listing-card-link">
      <div className="listing-card">
        <div className="listing-image-container">
          <img src={p.images[0]} alt={p.title} className="listing-img" loading="lazy" />
          <div className="listing-badges">
            <span className="badge">{p.status}</span>{" "}
            {p.featured && (
              <span className="badge" style={{ backgroundColor: "#fff", color: "#0a1a2f" }}>
                Featured
              </span>
            )}
          </div>
          <div className="listing-stats-overlay">
            <div className="stat-box">
              <Icon name="bed" className="stat-icon" /> {p.beds}
            </div>
            <div className="stat-box">
              <Icon name="bath" className="stat-icon" /> {p.baths}
            </div>
            <div className="stat-box">
              <Icon name="maximize" className="stat-icon" /> {p.sqft} sqft
            </div>
          </div>
        </div>
        <h3 className="listing-title">{p.title}</h3>
        <div className="listing-location">
          <Icon name="map-pin" className="location-icon" /> {p.city}, AB
        </div>
        <div className="listing-price">{formatPrice(p)}</div>
      </div>
    </Link>
  );
}
