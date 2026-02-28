import React, { useContext, useState } from "react";
import "./PlaceOrder.css";
import { StoreContext } from "../../context/StoreContext";
import axios from "axios";

const PlaceOrder = () => {
  const { getTotalCartAmount, token, food_list, cartItems, url } =
    useContext(StoreContext);

  const authToken = token || localStorage.getItem("token");

  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
    country: "",
    phone: ""
  });

  const onChangeHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const placeOrder = async (e) => {
    e.preventDefault();

    if (!authToken) {
      alert("Please login first");
      return;
    }

    let orderItems = [];
    food_list.forEach((item) => {
      if (cartItems[item._id] > 0) {
        orderItems.push({
          name: item.name,
          price: item.price,
          _id: item._id,
          quantity: cartItems[item._id]
        });
      }
    });

    if (orderItems.length === 0) {
      alert("Cart is empty");
      return;
    }

    const orderData = {
      address: data,
      items: orderItems,
      amount: (getTotalCartAmount() + 2).toFixed(2)
    };

    try {
      const response = await axios.post(`${url}/api/order/place`, orderData, {
        headers: { Authorization: `Bearer ${authToken}` }
      });

      // ✅ Redirect to PayPal if session_url exists
      if (response.data.success && response.data.session_url) {
        // Open PayPal in the same window
        window.location.href = response.data.session_url;
      } else {
        console.error("PayPal response:", response.data);
        alert("PayPal session not created");
      }
    } catch (error) {
      console.error("Order Error:", error.response?.data || error.message);
      alert("Something went wrong");
    }
  };

  return (
    <form onSubmit={placeOrder} className="place-order">
      <div className="place-order-left">
        <p className="title">Delivery Information</p>

        <div className="multi-fields">
          <input required name="firstName" value={data.firstName} onChange={onChangeHandler} placeholder="First name" />
          <input required name="lastName" value={data.lastName} onChange={onChangeHandler} placeholder="Last name" />
        </div>

        <input required name="email" value={data.email} onChange={onChangeHandler} placeholder="Email address" />
        <input required name="street" value={data.street} onChange={onChangeHandler} placeholder="Street" />

        <div className="multi-fields">
          <input required name="city" value={data.city} onChange={onChangeHandler} placeholder="City" />
          <input required name="state" value={data.state} onChange={onChangeHandler} placeholder="State" />
        </div>

        <div className="multi-fields">
          <input required name="pincode" value={data.pincode} onChange={onChangeHandler} placeholder="Pincode" />
          <input required name="country" value={data.country} onChange={onChangeHandler} placeholder="Country" />
        </div>

        <input required name="phone" value={data.phone} onChange={onChangeHandler} placeholder="Phone" />
      </div>

      <div className="place-order-right">
        <div className="cart-totals">
          <h2>Cart Totals</h2>

          <div className="cart-totals-details">
            <div className="row">
              <p>Subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className="row">
              <p>Delivery Fee</p>
              <p>$2</p>
            </div>
            <div className="row total">
              <b>Total</b>
              <b>${(getTotalCartAmount() + 2).toFixed(2)}</b>
            </div>
          </div>

          <button type="submit" className="proceed-btn">
            PROCEED TO PAYMENT
          </button>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;