import "./admin.css";

export const metadata = {
  title: "Admin | Maison Matka",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return (
    <section className="admin">
      <div className="container">{children}</div>
    </section>
  );
}
