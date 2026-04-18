import React, { Component } from "react";
import "./App.css";
import iphone from "./images/iphone.jpg";

/* Reusable Product Card (BONUS) */
class ProductCard extends Component {
  render() {
    const { name, price, category } = this.props.product;

    return (
      <div className="product-card">
        <h3>{name}</h3>
        <p className="price">₹ {price}</p>
        <span className="category">{category}</span>
      </div>
    );
  }
}

class App extends Component {
  constructor() {
    super();
    this.state = {
      selectedCategory: "All",
     products: [
  // 📱 Phones (10)
  { id: 1, name: "iPhone 13", price: 70000, category: "Phones"},
  { id: 2, name: "Samsung Galaxy S21", price: 50000, category: "Phones" },
  { id: 3, name: "OnePlus 9", price: 45000, category: "Phones" },
  { id: 4, name: "Realme GT", price: 30000, category: "Phones" },
  { id: 5, name: "Redmi Note 12", price: 20000, category: "Phones" },
  { id: 6, name: "Vivo V25", price: 28000, category: "Phones" },
  { id: 7, name: "Oppo Reno 8", price: 32000, category: "Phones" },
  { id: 8, name: "Google Pixel 6", price: 60000, category: "Phones" },
  { id: 9, name: "Moto Edge 40", price: 35000, category: "Phones" },
  { id: 10, name: "iQOO Neo 7", price: 29000, category: "Phones" },

  // 👟 Shoes (10)
  { id: 11, name: "Nike Air Max", price: 5000, category: "Shoes" },
  { id: 12, name: "Adidas Ultraboost", price: 7000, category: "Shoes" },
  { id: 13, name: "Puma Running Shoes", price: 4000, category: "Shoes" },
  { id: 14, name: "Reebok Classic", price: 3500, category: "Shoes" },
  { id: 15, name: "Skechers Go Walk", price: 4500, category: "Shoes" },
  { id: 16, name: "Campus Sneakers", price: 1500, category: "Shoes" },
  { id: 17, name: "Woodland Boots", price: 6000, category: "Shoes" },
  { id: 18, name: "Bata Formal Shoes", price: 2500, category: "Shoes" },
  { id: 19, name: "HRX Sports Shoes", price: 3000, category: "Shoes" },
  { id: 20, name: "Asics Gel Shoes", price: 5500, category: "Shoes" },

  // ⌚ Watches (10)
  { id: 21, name: "Rolex Watch", price: 150000, category: "Watches" },
  { id: 22, name: "Casio Watch", price: 3000, category: "Watches" },
  { id: 23, name: "Fossil Watch", price: 8000, category: "Watches" },
  { id: 24, name: "Titan Watch", price: 5000, category: "Watches" },
  { id: 25, name: "Sonata Watch", price: 2000, category: "Watches" },
  { id: 26, name: "Apple Watch", price: 40000, category: "Watches" },
  { id: 27, name: "Noise Smartwatch", price: 2500, category: "Watches" },
  { id: 28, name: "Boat Watch", price: 3000, category: "Watches" },
  { id: 29, name: "Fire-Boltt Watch", price: 2000, category: "Watches" },
  { id: 30, name: "Timex Watch", price: 3500, category: "Watches" },

  // 👕 Clothes (10)
  { id: 31, name: "T-Shirt", price: 800, category: "Clothes" },
  { id: 32, name: "Jeans", price: 1500, category: "Clothes" },
  { id: 33, name: "Shirt", price: 1200, category: "Clothes" },
  { id: 34, name: "Hoodie", price: 2000, category: "Clothes" },
  { id: 35, name: "Jacket", price: 3000, category: "Clothes" },
  { id: 36, name: "Kurta", price: 1000, category: "Clothes" },
  { id: 37, name: "Blazer", price: 4000, category: "Clothes" },
  { id: 38, name: "Shorts", price: 700, category: "Clothes" },
  { id: 39, name: "Sweater", price: 1800, category: "Clothes" },
  { id: 40, name: "Track Pants", price: 1200, category: "Clothes" }
]
    };
  }

  /* Handle Category Click */
  handleCategory = (category) => {
    this.setState({ selectedCategory: category });
  };

  /* Filter Products */
  getFilteredProducts = () => {
    const { products, selectedCategory } = this.state;

    if (selectedCategory === "All") {
      return products;
    }

    return products.filter(
      (p) => p.category === selectedCategory
    );
  };

  render() {
    const categories = ["All", "Phones", "Shoes", "Watches", "Clothes"];
    const filteredProducts = this.getFilteredProducts();

    return (
      <div className="container">

        {/* 🔥 Header Logo */}
        <h1 className="logo">🛍️ Ecommerce Store</h1>

        {/* 🔘 Category Buttons */}
        <div className="buttons">
          {categories.map((cat) => (
            <button
              key={cat}
              className={
                this.state.selectedCategory === cat ? "active" : ""
              }
              onClick={() => this.handleCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 📦 Product List */}
        <div className="product-list">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <p className="no-data">No Products Found</p>
          )}
        </div>

      </div>
    );
  }
}

export default App;