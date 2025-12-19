import { useState } from "react";

import espresso from "../assets/menu/espresso.jpg";
import cappuccino from "../assets/menu/cappuccino.jpg";
import latte from "../assets/menu/latte.jpg";
import mocha from "../assets/menu/mocha.jpg";
import coldcoffee from "../assets/menu/coldcoffee.jpg";
import tea from "../assets/menu/tea.jpg";

import vegsandwich from "../assets/menu/vegsandwich.jpg";
import cheesesandwich from "../assets/menu/cheesesandwich.jpg";
import burger from "../assets/menu/burger.jpg";
import fries from "../assets/menu/fries.jpg";

import cake from "../assets/menu/cake.jpg";
import croissant from "../assets/menu/croissant.jpg";

const products = [
  { id: 1, name: "Espresso", price: 90, category: "Drinks", img: espresso },
  { id: 2, name: "Cappuccino", price: 120, category: "Drinks", img: cappuccino },
  { id: 3, name: "Latte", price: 140, category: "Drinks", img: latte },
  { id: 4, name: "Mocha", price: 150, category: "Drinks", img: mocha },
  { id: 5, name: "Cold Coffee", price: 160, category: "Drinks", img: coldcoffee },
  { id: 6, name: "Tea", price: 60, category: "Drinks", img: tea },

  { id: 7, name: "Veg Sandwich", price: 100, category: "Snacks", img: vegsandwich },
  { id: 8, name: "Cheese Sandwich", price: 120, category: "Snacks", img: cheesesandwich },
  { id: 9, name: "Burger", price: 180, category: "Snacks", img: burger },
  { id: 10, name: "French Fries", price: 90, category: "Snacks", img: fries },

  { id: 11, name: "Chocolate Cake", price: 130, category: "Desserts", img: cake },
  { id: 12, name: "Croissant", price: 110, category: "Desserts", img: croissant },
];

const categories = ["All", "Drinks", "Snacks", "Desserts"];

function Menu({ addToCart }) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (item) => item.category === selectedCategory
        );

  return (
    <div className="page">
      <h2 style={{ textAlign: "center", marginBottom: 20 }}>
        ☕ Café Menu
      </h2>

    
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 12,
          marginBottom: 30,
          flexWrap: "wrap",
        }}
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              padding: "8px 16px",
              borderRadius: 20,
              border: "none",
              cursor: "pointer",
              background:
                selectedCategory === cat ? "#6f4e37" : "#e0e0e0",
              color:
                selectedCategory === cat ? "#fff" : "#000",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

    
      <div className="menu-grid">
        {filteredProducts.map((item) => (
          <div key={item.id} className="menu-card">
            <img
              src={item.img}
              alt={item.name}
              className="menu-image"
            />

            <h3>{item.name}</h3>
            <p className="price">₹{item.price}</p>

            <button onClick={() => addToCart(item)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu;
