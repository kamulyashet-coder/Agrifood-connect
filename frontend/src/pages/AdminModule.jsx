
import { useState } from "react";
import AdminLogin from "./admin/AdminLogin";
import AdminDashboard from "./admin/AdminDashboard";

export default function AdminModule() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return (
      <AdminLogin onLogin={() => setIsLoggedIn(true)} />
    );
  }

  return (
    <AdminDashboard onLogout={() => setIsLoggedIn(false)} />
  );
}
