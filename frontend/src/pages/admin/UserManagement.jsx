
import { useState } from "react";

const initialUsers = [
  {
    id: 1,
    name: "Rahul Shetty",
    email: "rahul@gmail.com",
    role: "Buyer",
    status: "Active",
  },
  {
    id: 2,
    name: "Priya Rao",
    email: "priya@gmail.com",
    role: "Seller",
    status: "Active",
  },
  {
    id: 3,
    name: "Arun Kumar",
    email: "arun@gmail.com",
    role: "Seller",
    status: "Blocked",
  },
  {
    id: 4,
    name: "Sneha Bhat",
    email: "sneha@gmail.com",
    role: "Buyer",
    status: "Active",
  },
];

export default function UserManagement() {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState("");

  const toggleStatus = (id) => {
    setUsers((current) =>
      current.map((user) =>
        user.id === id
          ? {
              ...user,
              status: user.status === "Active" ? "Blocked" : "Active",
            }
          : user
      )
    );
  };

  const filteredUsers = users.filter((user) =>
    `${user.name} ${user.email} ${user.role}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <section className="admin-panel">
      <div className="admin-section-heading">
        <div>
          <h2>User Management</h2>
          <p>Manage registered buyers and sellers.</p>
        </div>

        <span className="admin-count">{users.length} Users</span>
      </div>

      <input
        className="admin-search"
        type="text"
        placeholder="Search by name, email or role..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>
                  <span className={`admin-status ${user.status.toLowerCase()}`}>
                    {user.status}
                  </span>
                </td>
                <td>
                  <button
                    className="admin-action-button"
                    onClick={() => toggleStatus(user.id)}
                  >
                    {user.status === "Active" ? "Block" : "Unblock"}
                  </button>
                </td>
              </tr>
            ))}

            {filteredUsers.length === 0 && (
              <tr>
                <td colSpan="5">No users found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
