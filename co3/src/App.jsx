/**import BuggyTimer from "./BuggyTimer";
import FixedTimer from "./FixedTimer";

export default function App() {
  return (
    <div>
      <BuggyTimer />
      <FixedTimer />
    </div>    
  );
}**/



/**function Product(props) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>Price: ₹{props.price}</p>
    </div>
  );
}

function App() {
  return (
    <Product name="Laptop" price="55000" />
  );
}
export default App;**/



/**import { useState } from "react";

function Cart() {
  const [quantity, setQuantity] = useState(1);

  return (
    <div>
      <h2>Quantity: {quantity}</h2>

      <button onClick={() => setQuantity(quantity + 1)}>
        Add More
      </button>
    </div>
  );
}

export default Cart;**/



/**import { useState } from "react";

function Product(props) {
  const [likes, setLikes] = useState(0);

  return (
    <div>
      <h2>{props.name}</h2>

      <p>Likes: {likes}</p>

      <button onClick={() => setLikes(likes + 1)}>
        Like Product
      </button>
    </div>
  );
}

function App() {
  return <Product name="Headphones" />;
}**/


/**import { useEffect } from "react";

function ProductPage() {

  useEffect(() => {
    console.log("Fetching Product Details...");
  }, []);

  return <h1>Product Details</h1>;
}

export default ProductPage;

**/



/**import { useEffect, useState } from "react";

function Product() {

  const [views, setViews] = useState(0);

  useEffect(() => {
    setViews(views + 1);
  }, []);

  return <h2>Viewed: {views}</h2>;
}
export default Product;**/



/**import { useState } from "react";

function Cart() {

  const [total, setTotal] = useState(1000);

  return (
    <div>
      <h2>Total: ₹{total}</h2>

      <button onClick={() => setTotal(total + 500)}>
        Add Item
      </button>
    </div>
  );
}

export default Cart;**/



/**import { useState } from "react";

function Search() {

  const [text, setText] = useState("");

  return (
    <div>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Search Product"
      />

      <p>You searched: {text}</p>
    </div>
  );
}**/







/**import { useRef } from "react";

function Coupon() {

  const inputRef = useRef();

  function applyCoupon() {
    alert(inputRef.current.value);
  }

  return (
    <div>
      <input type="text" ref={inputRef} />

      <button onClick={applyCoupon}>
        Apply Coupon
      </button>
    </div>
  );
}

export default Coupon;**/



/**function ProductName() {
  return <h2>Smart Watch</h2>;
}

function ProductPrice() {
  return <p>₹4500</p>;
}

function ProductCard() {
  return (
    <div>
      <ProductName />
      <ProductPrice />
    </div>
  );
}

export default ProductCard;**/



/**function Button(props) {
  return (
    <button>
      {props.label}
    </button>
  );
}

function App() {
  return (
    <div>
      <Button label="Buy Now" />
      <Button label="Add to Cart" />
    </div>
  );
}

export default App;**/




/**function Product() {

  function addToCart() {
    alert("Product Added to Cart");
  }

  return (
    <button onClick={addToCart}>
      Add to Cart
    </button>
  );
}

export default Product;**/




function Card(props) {
  return (
    <div style={{border:"1px solid black", padding:"10px"}}>
      {props.children}
    </div>
  );
}

function App() {
  return (
    <Card>
      <h2>Arduino UNO Q</h2>
      <p>₹43000</p>
    </Card>
  );
}
export default App;