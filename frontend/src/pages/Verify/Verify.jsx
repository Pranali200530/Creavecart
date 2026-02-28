import React, { useContext, useEffect } from 'react';
import './Verify.css';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';

const Verify = () => {
  const [searchParams] = useSearchParams();
  const success = searchParams.get("success");
  const orderId = searchParams.get("orderId");

  const { url, clearCart } = useContext(StoreContext);
  const navigate = useNavigate();

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        if (!success || !orderId) {
          navigate("/");
          return;
        }

        const storedToken = localStorage.getItem("token");
        if (!storedToken) {
          navigate("/");
          return;
        }

        const response = await axios.post(
          url + "/api/order/verify",
          { success, orderId },
          {
            headers: {
              Authorization: `Bearer ${storedToken}`
            }
          }
        );

        if (response.data.success) {
          clearCart();              // ✅ clear cart
          navigate("/myorders");    // ✅ go to orders
        } else {
          navigate("/");
        }

      } catch (error) {
        console.error("Verification failed:", error);
        navigate("/");
      }
    };

    verifyPayment();
  }, [success, orderId, url, navigate, clearCart]);

  return (
    <div className="verify">
      <div className="spinner"></div>
      <p>Verifying payment...</p>
    </div>
  );
};

export default Verify;