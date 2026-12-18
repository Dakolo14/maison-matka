import Link from "next/link";
import { logout, togglePublished } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/auth";
import { getAllProperties, hasDatabase } from "@/lib/db";
import { formatPrice } from "@/lib/properties";

export default async function AdminPage({ searchParams }) {
  await requireAdmin();
  const { saved, deleted } = await searchParams;
  const properties = await getAllProperties();
  const live = properties.filter((p) => p.published).length;

  return (
    <>
      <div className="admin-head">
        <div>
          <h1>Listings</h1>
          <p>
            {properties.length} listings, {live} live on the site
          </p>
        </div>
        <div className="admin-head-actions">
          <Link href="/admin/new" className="admin-btn">
            + Add property
          </Link>
          <form action={logout}>
            <button type="submit" className="admin-btn admin-btn-ghost">
              Sign out
            </button>
          </form>
        </div>
      </div>

      {!hasDatabase && (
        <p className="admin-alert">
          No database is connected here, so these are the built-in sample listings and changes can&apos;t be
          saved.
        </p>
      )}
      {saved && (
        <p className="admin-notice" role="status">
          Saved. The change is live on the site now.{" "}
          <Link href={`/listings/${saved}`} target="_blank">
            View listing
          </Link>
        </p>
      )}
      {deleted && (
        <p className="admin-notice" role="status">
          Listing deleted.
        </p>
      )}

      <ul className="admin-list">
        {properties.map((p) => (
          <li key={p.id} className={p.published ? "" : "is-hidden"}>
            <img src={p.images[0]} alt="" />
            <div className="admin-list-info">
              <Link href={`/admin/${p.id}`} className="admin-list-title">
                {p.title}
              </Link>
              <span>
                {p.city} · {p.type} · {p.status} · {formatPrice(p)}
              </span>
              <span className="admin-tags">
                {p.published ? <em className="tag-live">Live</em> : <em className="tag-hidden">Hidden</em>}
                {p.featured && <em>Featured on home page</em>}
              </span>
            </div>
            <div className="admin-list-actions">
              <Link href={`/admin/${p.id}`} className="admin-btn admin-btn-small">
                Edit
              </Link>
              <form action={togglePublished}>
                <input type="hidden" name="id" value={p.id} />
                <input type="hidden" name="published" value={String(!p.published)} />
                <button type="submit" className="admin-btn admin-btn-small admin-btn-ghost">
                  {p.published ? "Hide" : "Show"}
                </button>
              </form>
            </div>
          </li>
        ))}
      </ul>
      {!properties.length && <p className="admin-empty">No listings yet. Add your first property.</p>}
    </>
  );
}
