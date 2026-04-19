import React, { Component } from "react";
import "./App.css";
import iphone from "./images/iphone.jpg";
import samsung from "./images/samsung.jpg";
import oneplus from "./images/oneplus.jpg";
import realmegt from "./images/realme gt.jpg";
import readme from "./images/readme.jpg";
import vivo from "./images/vivo.jpg";
import oppo from "./images/oppo.jpg";
import googlepixel from "./images/googlepixel.jpg";
import moto from "./images/moto.jpg";
import iqneo from "./images/iqneo.jpg";
import snikers from "./images/snikers.jpg";

/* shoes imports */

import shoes from "./images/shoes1.jpg";
import addidas from "./images/addidas.jpg";
import puma from "./images/puma.jpg";
import reebookclassic from "./images/reebookclassic.jpg";
import sketchshoes from "./images/skechshoes.jpg";
import woodlandboots from "./images/woodlandboots.jpg";
import batashoes from "./images/batashoes.jpg";
import hrxshoes from "./images/hrxshoes.jpg";
import asicsshoes from "./images/asicsshoes.jpg";

/* watches */

import rolex from "./images/rolex.jpg";
import casio from "./images/casio.jpg";
import fosil from "./images/fosil.jpg";
import titan from "./images/titan.jpg";
import sonata from "./images/sonata.jpg";
import apple from "./images/apple.jpg";
import noise from "./images/noise.jpg";
import boat from "./images/boat.jpg";
import firebolt from "./images/firebolt.jpg";
import timex from "./images/timex.jpg";


/* clothes imports  */
import tshirt from "./images/tshirt.jpg"
import jeans from "./images/jeans.jpg";
import shirts from "./images/shirts.jpg";
import hoodie from "./images/hoodie.jpg";
import jacket from "./images/jacket.jpg";
import kurta from "./images/kurta.jpg";
import blazzer from "./images/blazzer.jpg";
import shorts from "./images/shorts.jpg";
import sweater from "./images/sweater.jpg";
import trackpant from "./images/trackpant.jpg";






/* Reusable Product Card (BONUS) */
class ProductCard extends Component {
  render() {
    const { name, price, category, image } = this.props.product;

    return (
      <div className="product-card">
        <img src={image} alt={name} className="product-img" />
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
  { id: 1, name: "iPhone 13", price: 70000, category: "Phones", image: iphone },
  { id: 2, name: "Samsung Galaxy S21", price: 50000, category: "Phones",image:samsung},
  { id: 3, name: "OnePlus 9", price: 45000, category: "Phones",image:oneplus },
  { id: 4, name: "Realme GT", price: 30000, category: "Phones" ,image:realmegt},
  { id: 5, name: "Redmi Note 12", price: 20000, category: "Phones" ,image:readme },
  { id: 6, name: "Vivo V25", price: 28000, category: "Phones",image:vivo },
  { id: 7, name: "Oppo Reno 8", price: 32000, category: "Phones",image:oppo },
  { id: 8, name: "Google Pixel 6", price: 60000, category: "Phones",image:googlepixel },
  { id: 9, name: "Moto Edge 40", price: 35000, category: "Phones" ,image:moto },
  { id: 10, name: "iQOO Neo 7", price: 29000, category: "Phones",image:iqneo },

  // 👟 Shoes (10)
  { id: 11, name: "Nike Air Max", price: 5000, category: "Shoes" ,image:shoes},
  { id: 12, name: "Adidas Ultraboost", price: 7000, category: "Shoes" ,image:addidas},
  { id: 13, name: "Puma Running Shoes", price: 4000, category: "Shoes",image:puma },
  { id: 14, name: "Reebok Classic", price: 3500, category: "Shoes" ,image:reebookclassic},
  { id: 15, name: "Skechers Go Walk", price: 4500, category: "Shoes" ,image:sketchshoes},
  { id: 16, name: "Campus Sneakers", price: 1500, category: "Shoes",image:snikers },
  { id: 17, name: "Woodland Boots", price: 6000, category: "Shoes",image:woodlandboots },
  { id: 18, name: "Bata Formal Shoes", price: 2500, category: "Shoes" ,image:batashoes},  
  { id: 19, name: "HRX Sports Shoes", price: 3000, category: "Shoes" ,image:hrxshoes},
  { id: 20, name: "Asics Gel Shoes", price: 5500, category: "Shoes",image:asicsshoes },

  // ⌚ Watches (10)
  { id: 21, name: "Rolex Watch", price: 150000, category: "Watches" ,image:rolex},
  { id: 22, name: "Casio Watch", price: 3000, category: "Watches",image:casio},
  { id: 23, name: "Fossil Watch", price: 8000, category: "Watches",image:fosil},
  { id: 24, name: "Titan Watch", price: 5000, category: "Watches" ,image:titan},
  { id: 25, name: "Sonata Watch", price: 2000, category: "Watches",image:sonata },
  { id: 26, name: "Apple Watch", price: 40000, category: "Watches" ,image:apple},
  { id: 27, name: "Noise Smartwatch", price: 2500, category: "Watches",image:noise},
  { id: 28, name: "Boat Watch", price: 3000, category: "Watches",image:boat},
  { id: 29, name: "Fire-Boltt Watch", price: 2000, category: "Watches",image:firebolt},
  { id: 30, name: "Timex Watch", price: 3500, category: "Watches",image:timex},

  // 👕 Clothes (10)
  { id: 31, name: "T-Shirt", price: 800, category: "Clothes" ,image:tshirt},
  { id: 32, name: "Jeans", price: 1500, category: "Clothes" ,image:jeans},
  { id: 33, name: "Shirt", price: 1200, category: "Clothes" ,image:shirts},
  { id: 34, name: "Hoodie", price: 2000, category: "Clothes",image:hoodie },
  { id: 35, name: "Jacket", price: 3000, category: "Clothes",image:jacket},
  { id: 36, name: "Kurta", price: 1000, category: "Clothes",image:kurta},
  { id: 37, name: "Blazer", price: 4000, category: "Clothes",image:blazzer},
  { id: 38, name: "Shorts", price: 700, category: "Clothes",image:shorts },
  { id: 39, name: "Sweater", price: 1800, category: "Clothes",image:sweater },
  { id: 40, name: "Track Pants", price: 1200, category: "Clothes",image:trackpant },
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