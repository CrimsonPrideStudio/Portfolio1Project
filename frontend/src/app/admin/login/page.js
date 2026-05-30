import AdminLoginForm from "../../../components/AdminLoginForm.js";

export const metadata = {
  title: "Admin Login"
};

export default function AdminLoginPage() {
  return (
    <div className="auth-layout">
      <div className="auth-card">
        <div>
          <p className="eyebrow">Admin access</p>
          <h1>Sign in</h1>
        </div>
        <AdminLoginForm />
      </div>
    </div>
  );
}
