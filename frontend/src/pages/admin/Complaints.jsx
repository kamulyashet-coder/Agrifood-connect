
import { useState } from "react";

const initialComplaints = [
  {
    id: 1,
    user: "Rahul Shetty",
    message: "The quality of vegetables was not satisfactory.",
    status: "Open",
  },
  {
    id: 2,
    user: "Sneha Bhat",
    message: "Seller did not respond to my enquiry.",
    status: "Open",
  },
  {
    id: 3,
    user: "Kiran Rao",
    message: "Incorrect product quantity received.",
    status: "Resolved",
  },
];

export default function Complaints() {
  const [complaints, setComplaints] = useState(initialComplaints);

  const updateComplaint = (id, status) => {
    setComplaints((current) =>
      current.map((complaint) =>
        complaint.id === id ? { ...complaint, status } : complaint
      )
    );
  };

  return (
    <section className="admin-panel">
      <h2>Customer Complaints</h2>
      <p>Review and manage complaints submitted by marketplace users.</p>

      <div className="admin-complaint-list">
        {complaints.map((complaint) => (
          <div className="admin-complaint" key={complaint.id}>
            <div className="admin-complaint-content">
              <strong>Complaint #{complaint.id}</strong>

              <p>Reported by: {complaint.user}</p>

              <p>{complaint.message}</p>

              <span className={`admin-status ${complaint.status.toLowerCase()}`}>
                {complaint.status}
              </span>
            </div>

            <button
              className={
                complaint.status === "Open"
                  ? "admin-approve"
                  : "admin-action-button"
              }
              onClick={() =>
                updateComplaint(
                  complaint.id,
                  complaint.status === "Open" ? "Resolved" : "Open"
                )
              }
            >
              {complaint.status === "Open" ? "Mark Resolved" : "Reopen"}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
