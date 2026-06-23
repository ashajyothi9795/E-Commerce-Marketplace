import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/cart", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCartItems(res.data.cartItems);
    } catch (error) {
      console.error(error);
    }
  };

  const placeOrder = async () => {
    try {
      const token = localStorage.getItem("token");

      await API.post(
        "/orders",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Order Placed Successfully 📦");

      navigate("/orders");
    } catch (error) {
      console.error(error);
      alert("Failed To Place Order");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>My Cart</h1>

      {cartItems.length === 0 ? (
        <p>Cart is Empty</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div
              key={item._id}
              style={{
                border: "1px solid #ccc",
                padding: "15px",
                marginBottom: "15px",
                borderRadius: "8px",
              }}
            >
              <h3>{item.product.name}</h3>

              <p>
                Price: ₹{item.product.price}
              </p>

              <p>
                Quantity: {item.quantity}
              </p>

              <p>
                Total: ₹
                {item.product.price *
                  item.quantity}
              </p>
            </div>
          ))}

          <button
            onClick={placeOrder}
            style={{
              padding: "10px 20px",
              fontSize: "16px",
              cursor: "pointer",
            }}
          >
            Place Order 📦
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;