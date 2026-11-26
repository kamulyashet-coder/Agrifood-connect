
import { useState } from "react";

const initialProducts = [
  {
    id: 1,
    name: "Fresh Tomatoes",
    seller: "Priya Rao",
    category: "Vegetables",
    price: 40,
    status: "Pending",
  },
  {
    id: 2,
    name: "Organic Mangoes",
    seller: "Arun Kumar",
    category: "Fruits",
    price: 120,
    status: "Pending",
  },
  {
    id: 3,
    name: "Homemade Pickle",
    seller: "Sneha Bhat",
    category: "Homemade Food",
    price: 90,
    status: "Approved",
  },
];

export default function ProductApproval() {
  const [products, setProducts] = useState(initialProducts);

  const updateStatus = (id, status) => {
    setProducts((current) =>
      current.map((product) =>
        product.id === id ? { ...product, status } : product
      )
    );
  };

  return (
    <section className="admin-panel">
      <div className="admin-section-heading">
        <div>
          <h2>Product Approval</h2>
          <p>Review food listings submitted by marketplace sellers.</p>
        </div>
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Seller</th>
              <th>Category</th>
              <th>Price</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.name}</td>
                <td>{product.seller}</td>
                <td>{product.category}</td>
                <td>₹{product.price}</td>
                <td>
                  <span className={`admin-status ${product.status.toLowerCase()}`}>
                    {product.status}
                  </span>
                </td>
                <td>
                  {product.status === "Pending" ? (
                    <div className="admin-actions">
                      <button
                        className="admin-approve"
                        onClick={() => updateStatus(product.id, "Approved")}
                      >
                        Approve
                      </button>

                      <button
                        className="admin-reject"
                        onClick={() => updateStatus(product.id, "Rejected")}
                      >
                        Reject
                      </button>
                    </div>
                  ) : (
                    <span>Reviewed</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
