import Link from "next/link";
import { notFound } from "next/navigation";
import { removeProperty } from "@/app/admin/actions";
import ConfirmButton from "@/components/admin/ConfirmButton";
import PropertyForm from "@/components/admin/PropertyForm";
import { requireAdmin } from "@/lib/auth";
import { getPropertyById } from "@/lib/db";

export default async function EditPropertyPage({ params }) {
  await requireAdmin();
  const { id } = await params;
  const property = await getPropertyById(id);
  if (!property) notFound();

  return (
    <>
      <Link href="/admin" className="admin-back">
        ← All listings
      </Link>
      <div className="admin-head">
        <h1>Edit: {property.title}</h1>
        {property.published && (
          <Link href={`/listings/${property.id}`} target="_blank" className="admin-btn admin-btn-ghost">
            View on site
          </Link>
        )}
      </div>
      <PropertyForm property={property} />

      <form action={removeProperty} className="admin-danger">
        <input type="hidden" name="id" value={property.id} />
        <div>
          <strong>Delete this listing</strong>
          <p>
            This removes it for good. To take it off the site for now, untick &quot;Show on site&quot;
            instead.
          </p>
        </div>
        <ConfirmButton message={`Delete "${property.title}" permanently? This can't be undone.`}>
          Delete listing
        </ConfirmButton>
      </form>
    </>
  );
}
