import { redirect } from "next/navigation";
import LoginForm from "@/components/admin/LoginForm";
import { adminConfigured, isAdmin } from "@/lib/auth";

export default async function AdminLoginPage() {
  if (await isAdmin()) redirect("/admin");

  return (
    <div className="admin-login">
      <h1>Listings admin</h1>
      {adminConfigured() ? (
        <>
          <p>Sign in to add and edit properties.</p>
          <LoginForm />
        </>
      ) : (
        <p className="admin-alert">
          The admin password hasn&apos;t been set up yet. Add an <code>ADMIN_PASSWORD</code> environment
          variable to the project on Vercel, then redeploy.
        </p>
      )}
    </div>
  );
}
