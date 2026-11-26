
const menuItems = [
  { name: "Dashboard", icon: "▦" },
  { name: "User Management", icon: "♙" },
  { name: "Product Approval", icon: "🥬" },
  { name: "Order Monitoring", icon: "📦" },
  { name: "Categories", icon: "▧" },
  { name: "Complaints", icon: "✉" },
  { name: "Reports", icon: "📊" },
];

export default function AdminSidebar({
  activePage,
  setActivePage,
  onLogout,
}) {
  return (
    <aside className="admin-sidebar">

      {/* Admin Brand */}
      <div className="admin-sidebar-brand">
        <div className="admin-sidebar-logo">
          🌿
        </div>

        <div>
          <h2>AgriFood</h2>
          <p>Admin Panel</p>
        </div>
      </div>

      {/* Navigation Heading */}
      <p className="admin-sidebar-heading">
        MAIN MENU
      </p>

      {/* Navigation Items */}
      <nav className="admin-navigation">
        {menuItems.map((item) => (
          <button
            key={item.name}
            className={`admin-menu-item ${
              activePage === item.name ? "active" : ""
            }`}
            onClick={() => setActivePage(item.name)}
          >
            <span className="admin-menu-icon">
              {item.icon}
            </span>

            <span>{item.name}</span>
          </button>
        ))}
      </nav>

      {/* Logout */}
      <button
        className="admin-logout-button"
        onClick={onLogout}
      >
        <span>↪</span>
        Logout
      </button>

    </aside>
  );
}
