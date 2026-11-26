
import { useState } from "react";
import AdminSidebar from "./AdminSidebar";
import UserManagement from "./UserManagement";
import ProductApproval from "./ProductApproval";
import OrderMonitoring from "./OrderMonitoring";
import CategoryManagement from "./CategoryManagement";
import Complaints from "./Complaints";
import Reports from "./Reports";

export default function AdminDashboard({ onLogout }) {
  const [activePage, setActivePage] = useState("Dashboard");

  const renderPage = () => {
    switch (activePage) {
      case "User Management":
        return <UserManagement />;

      case "Product Approval":
        return <ProductApproval />;

      case "Order Monitoring":
        return <OrderMonitoring />;

      case "Categories":
        return <CategoryManagement />;

      case "Complaints":
        return <Complaints />;

      case "Reports":
        return <Reports />;

      default:
        return (
          <>
            <div className="admin-welcome">
              <div>
                <h2>Welcome back, Admin! 👋</h2>
                <p>
                  Here's what's happening in your AgriFood marketplace.
                </p>
              </div>
              <span>🌱</span>
            </div>

            <div className="admin-stats">
              <div className="admin-stat-card">
                <span>👥</span>
                <p>Total Users</p>
                <h2>125</h2>
                <small>Registered buyers and sellers</small>
              </div>

              <div className="admin-stat-card">
                <span>🥬</span>
                <p>Total Products</p>
                <h2>86</h2>
                <small>Marketplace food listings</small>
              </div>

              <div className="admin-stat-card">
                <span>⏳</span>
                <p>Pending Approvals</p>
                <h2>12</h2>
                <small>Products awaiting review</small>
              </div>

              <div className="admin-stat-card">
                <span>📩</span>
                <p>Open Complaints</p>
                <h2>5</h2>
                <small>Need administrator attention</small>
              </div>
            </div>

            <div className="admin-panel">
              <h3>Marketplace Overview</h3>
              <p>
                Manage your AgriFood marketplace from one place.
                Use the sidebar to review users, approve food products,
                monitor orders and manage complaints.
              </p>

              <div className="admin-quick-links">
                <button onClick={() => setActivePage("User Management")}>
                  Manage Users
                </button>

                <button onClick={() => setActivePage("Product Approval")}>
                  Review Products
                </button>

                <button onClick={() => setActivePage("Reports")}>
                  View Reports
                </button>
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="admin-layout">
      <AdminSidebar
        activePage={activePage}
        setActivePage={setActivePage}
        onLogout={onLogout}
      />

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <h1>{activePage}</h1>
            <p>AgriFood Connect Administration</p>
          </div>

          <div className="admin-profile">
            <span className="admin-avatar">A</span>
            <div>
              <strong>Administrator</strong>
              <small>Super Admin</small>
            </div>
          </div>
        </header>

        {renderPage()}
      </main>
    </div>
  );
}
