import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata = { title: "Page not found | Maison Matka" };

export default function NotFound() {
  return (
    <>
      <PageHero title="Page not found" crumbs={[{ label: "Home", href: "/" }, { label: "404" }]} />
      <section className="section text-center">
        <div
          className="container"
          style={{ display: "grid", justifyItems: "center", gap: "24px", padding: "80px 20px" }}
        >
          <p>The page you are looking for has moved or no longer exists.</p>
          <Link href="/" className="btn btn-secondary">
            <span className="text text-1">Back to Home</span>
            <span className="text text-2" aria-hidden="true">
              Back to Home
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
