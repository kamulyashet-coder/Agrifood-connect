
export default function Reports() {
  const reports = [
    {
      title: "Total Users",
      value: "125",
      icon: "👥",
    },
    {
      title: "Active Sellers",
      value: "42",
      icon: "🌾",
    },
    {
      title: "Approved Products",
      value: "74",
      icon: "🥬",
    },
    {
      title: "Total Orders",
      value: "230",
      icon: "📦",
    },
    {
      title: "Pending Products",
      value: "12",
      icon: "⏳",
    },
    {
      title: "Resolved Complaints",
      value: "18",
      icon: "✅",
    },
  ];

  return (
    <section className="admin-panel">
      <h2>Reports & Analytics</h2>

      <p>
        View a summary of AgriFood Connect marketplace activity.
      </p>

      <div className="admin-report-grid">
        {reports.map((report) => (
          <div className="admin-report-card" key={report.title}>
            <span>{report.icon}</span>
            <p>{report.title}</p>
            <h2>{report.value}</h2>
          </div>
        ))}
      </div>

      <div className="admin-report-note">
        These figures are sample demonstration data.
        Live reports will be connected to the database during backend integration.
      </div>
    </section>
  );
}
