import React from "react";
import MenuItem from "./components/MenuItem";

const mainCourses = [
  {
    id: 1,
    name: "Paneer Butter Masala",
    category: "Main Course",
    price: 240,
    description: "Creamy & delicious paneer gravy.",
    isVegetarian: true
  },
  {
    id: 2,
    name: "Chicken Biryani",
    category: "Main Course",
    price: 280,
    description: "Aromatic biryani with spices.",
    isVegetarian: false
  },
  {
    id: 3,
    name: "Veg Fried Rice",
    category: "Main Course",
    price: 150,
    description: "Classic Indo-Chinese fried rice.",
    isVegetarian: true
  },
  {
    id: 4,
    name: "Fish Curry",
    category: "Main Course",
    price: 260,
    description: "Tangy coastal-style curry.",
    isVegetarian: false
  }
];

const desserts = [
  {
    id: 5,
    name: "Gulab Jamun",
    category: "Dessert",
    price: 90,
    description: "Soft, sweet milk dumplings.",
    isVegetarian: true
  },
  {
    id: 6,
    name: "Chocolate Brownie",
    category: "Dessert",
    price: 120,
    description: "Rich chocolate goodness.",
    isVegetarian: true
  },
  {
    id: 7,
    name: "Ice Cream Sundae",
    category: "Dessert",
    price: 110,
    description: "Vanilla ice cream with toppings.",
    isVegetarian: true
  }
];

export default function App() {
  const totalItems = mainCourses.length + desserts.length;
  const year = new Date().getFullYear();

  return (
    <div>
      <header>
        <h1>The Green Spoon Restaurant</h1>
        <p>Delicious Food, Made Fresh Daily</p>
      </header>

      <h2>Main Courses</h2>
      {mainCourses.map(item => (
        <MenuItem key={item.id} {...item} />
      ))}

      <h2>Desserts</h2>
      {desserts.map(item => (
        <MenuItem key={item.id} {...item} />
      ))}

      <section>
        <h3>Restaurant Info</h3>
        <p>Total Items: {totalItems}</p>
        <p>Open Daily: 9 AM – 10 PM</p>
        <p>Phone: +91 6364826774</p>
      </section>

      <footer>
        <p>© {year} The Green Spoon</p>
        <p>Email: greenspoon@gmail.com</p>
      </footer>
    </div>
  );
}
