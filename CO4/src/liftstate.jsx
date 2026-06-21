import React, { useState } from "react";

function App() {

  // Cart state in parent component
  const [cart, setCart] = useState([]);

  // Function to add product to cart
  function addToCart(product) {
    setCart([...cart, product]);
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Simple E-Commerce App</h1>

      <h2>Products</h2>

      {/* Child Components */}
      <Product
        name="Laptop"
        price={50000}
        addToCart={addToCart}
      />

      <Product
        name="Mobile"
        price={20000}
        addToCart={addToCart}
      />

      <Product
        name="Headphones"
        price={3000}
        addToCart={addToCart}
      />

      <Cart cart={cart} />
    </div>
  );
}

// Product Component
function Product(props) {

  return (
    <div
      style={{
        border: "1px solid black",
        padding: "10px",
        margin: "10px",
        width: "200px"
      }}
    >
      <h3>{props.name}</h3>

      <p>Price: ₹{props.price}</p>

      <button
        onClick={() =>
          props.addToCart({
            name: props.name,
            price: props.price
          })
        }
      >
        Add to Cart
      </button>
    </div>
  );
}

// Cart Component
function Cart(props) {

  return (
    <div>
      <h2>Cart Items</h2>

      {props.cart.length === 0 ? (
        <p>Cart is Empty</p>
      ) : (
        props.cart.map((item, index) => (
          <div key={index}>
            {item.name} - ₹{item.price}
          </div>
        ))
      )}
    </div>
  );
}

export default App;