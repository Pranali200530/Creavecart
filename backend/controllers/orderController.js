import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import fetch from "node-fetch";

const frontend_url = "http://localhost:5173";
const PAYPAL_BASE = "https://api-m.sandbox.paypal.com";

/* ---------------- PAYPAL TOKEN ---------------- */
const getPayPalToken = async () => {
  const auth = Buffer.from(
    `${process.env.PAYPAL_CLIENT_ID}:${process.env.PAYPAL_SECRET}`
  ).toString("base64");

  const res = await fetch(`${PAYPAL_BASE}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });

  const data = await res.json();

  if (!data.access_token) {
    console.log("❌ PAYPAL TOKEN ERROR:", data);
    throw new Error("PayPal auth failed");
  }

  return data.access_token;
};

/* ---------------- PLACE ORDER ---------------- */
const placeOrder = async (req, res) => {
  try {
    const { items, amount, address } = req.body;

    // 1️⃣ Save order
    const newOrder = await orderModel.create({
      userId: req.user.id,
      items,
      amount: Number(amount),
      address,
      payment: false,
      status: "Pending",
    });

    // 2️⃣ Get PayPal token
    const accessToken = await getPayPalToken();

    // 3️⃣ Create PayPal order
    const paypalRes = await fetch(`${PAYPAL_BASE}/v2/checkout/orders`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        intent: "CAPTURE",
        purchase_units: [
          {
            amount: {
              currency_code: "USD",
              value: Number(newOrder.amount).toFixed(2),
            },
          },
        ],
        application_context: {
          brand_name: "CreaveCart",
          landing_page: "LOGIN",   
          user_action: "CONTINUE", 
          return_url: `${frontend_url}/paypal-success?orderId=${newOrder._id}`,
          cancel_url: `${frontend_url}/paypal-cancel?orderId=${newOrder._id}`,
        },
      }),
    });

    const paypalData = await paypalRes.json();

    console.log("🟢 PAYPAL RESPONSE:", paypalData);

    if (!paypalData.links) {
      throw new Error("PayPal order creation failed");
    }

    const approveLink = paypalData.links.find(
      (link) => link.rel === "approve"
    );

    if (!approveLink) {
      throw new Error("PayPal approval link missing");
    }

    // 4️⃣ Send PayPal UI URL
    res.json({
      success: true,
      session_url: approveLink.href,
    });

  } catch (error) {
    console.error("❌ PAYPAL ERROR:", error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ---------------- VERIFY PAYMENT ---------------- */
const verifyOrder = async (req, res) => {
  try {
    const { token, orderId } = req.query;

    const accessToken = await getPayPalToken();

    const captureRes = await fetch(
      `${PAYPAL_BASE}/v2/checkout/orders/${token}/capture`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      }
    );

    const captureData = await captureRes.json();

    if (captureData.status !== "COMPLETED") {
      throw new Error("Payment not completed");
    }

    const order = await orderModel.findById(orderId);
    order.payment = true;
    order.status = "Paid";
    await order.save();

    await userModel.findByIdAndUpdate(order.userId, {
      cartData: {},
    });

    res.redirect(`${frontend_url}/order-success`);

  } catch (error) {
    console.error("❌ VERIFY ERROR:", error.message);
    res.redirect(`${frontend_url}/order-failed`);
  }
};

/* ---------------- OTHERS ---------------- */
const userOrders = async (req, res) => {
  const orders = await orderModel.find({ userId: req.user.id });
  res.json({ success: true, data: orders });
};

const listOrders = async (req, res) => {
  const orders = await orderModel.find();
  res.json({ success: true, data: orders });
};

const updateStatus = async (req, res) => {
  await orderModel.findByIdAndUpdate(req.body.orderId, {
    status: req.body.status,
  });
  res.json({ success: true });
};

export {
  placeOrder,
  verifyOrder,
  userOrders,
  listOrders,
  updateStatus,
};