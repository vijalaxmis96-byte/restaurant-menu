import React from "react";

export default function MenuItem({ name, category, price, description, isVegetarian }) {
  return (
    <div className="menu-card">
      <h3>{name}</h3>

      {isVegetarian && <span className="veg-badge">Vegetarian</span>}

      <p><strong>Category:</strong> {category}</p>
      <p><strong>Price:</strong> ₹{price}</p>
      <p>{description}</p>
    </div>
  );
}
