
import { useState } from "react";

const initialOrders = [
  {
    id: "AF1001",
    buyer: "Rahul Shetty",
    product: "Fresh Tomatoes",
    amount: 200,
    status: "Placed",
  },
  {
    id: "AF1002",
    buyer: "Sneha Bhat",
    product: "Organic Mangoes",
    amount: 480,
    status: "Processing",
  },
  {
    id: "AF1003",
    buyer: "Kiran Rao",
    product: "Homemade Pickle",
    amount: 180,
    status: "Delivered",
  },
];

export default function OrderMonitoring() {
  const [orders, setOrders] = useState(initialOrders);

  const updateOrder = (id, status) => {
    setOrders((current) =>
      current.map((order) =>
        order.id === id ? { ...order, status } : order
      )
    );
  };

  return (
    <section className="admin-panel">
      <h2>Order Monitoring</h2>
      <p>View and monitor customer orders.</p>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Buyer</th>
              <th>Product</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Update Status</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.buyer}</td>
                <td>{order.product}</td>
                <td>₹{order.amount}</td>
                <td>
                  <span className={`admin-status ${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>
                </td>
                <td>
                  <select
                    className="admin-select"
                    value={order.status}
                    onChange={(e) => updateOrder(order.id, e.target.value)}
                  >
                    <option value="Placed">Placed</option>
                    <option value="Processing">Processing</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
