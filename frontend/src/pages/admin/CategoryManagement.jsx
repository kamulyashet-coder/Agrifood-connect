
import { useState } from "react";

export default function CategoryManagement() {
  const [categories, setCategories] = useState([
    "Vegetables",
    "Fruits",
    "Dairy Products",
    "Grains",
    "Homemade Food",
    "Pickles and Snacks",
  ]);

  const [newCategory, setNewCategory] = useState("");

  const addCategory = (e) => {
    e.preventDefault();

    const value = newCategory.trim();

    if (!value) return;

    const exists = categories.some(
      (category) => category.toLowerCase() === value.toLowerCase()
    );

    if (exists) {
      alert("This category already exists.");
      return;
    }

    setCategories((current) => [...current, value]);
    setNewCategory("");
  };

  const removeCategory = (categoryToRemove) => {
    setCategories((current) =>
      current.filter((category) => category !== categoryToRemove)
    );
  };

  return (
    <section className="admin-panel">
      <h2>Category Management</h2>
      <p>Organize food products into marketplace categories.</p>

      <form className="admin-add-form" onSubmit={addCategory}>
        <input
          type="text"
          placeholder="Enter new food category"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
        />

        <button type="submit" className="admin-primary-button">
          + Add Category
        </button>
      </form>

      <div className="admin-category-list">
        {categories.map((category) => (
          <div className="admin-category" key={category}>
            <span>🥗 {category}</span>

            <button
              onClick={() => removeCategory(category)}
              type="button"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {categories.length === 0 && (
        <p>No categories available. Add your first category.</p>
      )}
    </section>
  );
}
