import Link from "next/link";
import PropertyForm from "@/components/admin/PropertyForm";
import { requireAdmin } from "@/lib/auth";

export default async function NewPropertyPage() {
  await requireAdmin();
  return (
    <>
      <Link href="/admin" className="admin-back">
        ← All listings
      </Link>
      <h1>Add property</h1>
      <PropertyForm />
    </>
  );
}
