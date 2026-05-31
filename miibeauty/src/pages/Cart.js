import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Cart.css";

function Cart({ cart , removeFromCart }) {

  const [showForm, setShowForm] = useState(false);

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
    payment: "",
    email:""
  });

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value
    });
  };

  const handleCheckout = () => {
    if(cart.length===0){
      return;
    }
    setShowForm(true);
  };

const [success , setSuccess]=useState(false);
  const handleConfirm = (e) => {

  e.preventDefault();

  const form = e.target.closest("form");

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  

  setCustomer({
    name: "",
    phone: "",
    email: "",
    address: "",
    payment: ""
  });

  setShowForm(false);
  setSuccess(true);
}

 
  return(
    <div className="cart-box">

      <h1>Your Cart</h1>

{cart.length ===0 && (
  <p>Your Cart is Empty</p>
)}
      <table className="cart-table">

        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
          </tr>
        </thead>

        <tbody>
          {cart.map((item, index) => (
            <tr key={index}>
              <td>{item.name}</td>
              <td>${item.price}</td>
              <td>
                <button className="cart-btn"
                onClick={()=>
                  removeFromCart(index)
                }
                >Remove</button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>

      <p className="cart-total">
        Total: ${total}
      </p>

      <Link to="/">
        <button className="cart-btn-home">
          Continue Shopping
        </button>
      </Link>

      <button
        className="cart-btn"
        onClick={handleCheckout}
      >
        Checkout
      </button>
{success &&(
  <p className="Order">Order placed successfully!</p>
)}

{showForm && (

  <form className="checkout-form">

    <h2>Order Details</h2>

    <input
      type="text"
      name="name"
      placeholder="Enter your name"
      required
      value={customer.name}
      onChange={handleChange}
    />

    <input
      type="tel"
      name="phone"
      placeholder="Phone Number"
      pattern="[0-9]+"
      required
      value={customer.phone}
      onChange={handleChange}
    />

    <input
      type="email"
      name="email"
      placeholder="Email"
      required
      value={customer.email}
      onChange={handleChange}
    />

    <input
      type="text"
      name="address"
      placeholder="Address"
      required
      value={customer.address}
      onChange={handleChange}
    />

    <select
      name="payment"
      required
      value={customer.payment}
      onChange={handleChange}
    >
      <option value="">
        Payment Method
      </option>
      <option value="Credit Card">
        Credit Card
      </option>

      <option value="Cash on Delivery">
        Cash on Delivery
      </option>

    </select>

    <button
      type="button"
      className="cart-btn"
      onClick={handleConfirm}
    >
      Confirm Order
    </button>

  </form>
)}
    

    </div>
  );
}

export default Cart;