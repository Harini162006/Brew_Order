import axios from "axios";
import { useState, useEffect } from "react";

import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import OrderConfirmation from "./pages/OrderConfirmation";
import AdminDashboard from "./pages/AdminDashboard";
import Login from "./pages/Login";
import OrderHistory from "./pages/OrderHistory";

function App() {
  const [page, setPage] = useState("menu");
  const [cart, setCart] = useState([]);
  const [order, setOrder] = useState(null);
  const [orders, setOrders] = useState([]);
  const [user, setUser] = useState(null); // { role }
  const [notification, setNotification] = useState("");
  const myOrders = orders.filter(
  (o) => o.customerId === user?.id
);



 const handleLogin = (role, name) => {
  let customerId = localStorage.getItem(`customerId_${name}`);

  if (!customerId) {
    customerId = Date.now().toString();
    localStorage.setItem(`customerId_${name}`, customerId);
  }

  setUser({
    role,
    name,
    id: customerId,
  });
};



  const handleLogout = () => {
    setUser(null);
    setCart([]);
    setOrder(null);
    setPage("menu");
  };

  
  const fetchOrders = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/orders"
      );
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
  if (user?.role === "admin" && page === "admin") {
    fetchOrders();
  }
}, [page, user]);



  const addToCart = (product) => {
    const existingItem = cart.find(
      (item) => item.id === product.id
    );

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const increaseQty = (index) => {
    const updatedCart = [...cart];
    updatedCart[index].qty += 1;
    setCart(updatedCart);
  };

  const decreaseQty = (index) => {
    const updatedCart = [...cart];
    if (updatedCart[index].qty > 1) {
      updatedCart[index].qty -= 1;
    } else {
      updatedCart.splice(index, 1);
    }
    setCart(updatedCart);
  };


  const placeOrder = async () => {
  if (cart.length === 0) return;

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const newOrder = {
    customerId: user.id,
    customerName: user.name,
    items: cart,
    total,
    status: "Pending",
  };

  try {
    const res = await axios.post(
      "http://localhost:5000/api/orders",
      newOrder
    );

    
    await fetchOrders();

    setOrder(res.data);
    setCart([]);
    setPage("confirm");
  } catch (err) {
    console.error("POST ERROR:", err.response?.data || err);
    alert("Failed to place order");
  }
};


  
  const updateOrderStatus = async (orderId, newStatus) => {
  try {
    const res = await axios.put(
      `http://localhost:5000/api/orders/${orderId}`,
      { status: newStatus }
    );

    setOrders(
      orders.map((o) =>
        o._id === orderId ? res.data : o
      )
    );

    if (newStatus === "Ready") {
      setNotification("☕ Your order is ready for pickup!");
      setTimeout(() => setNotification(""), 4000);
    }
  } catch (err) {
    console.error("UPDATE ERROR:", err);
  }
};


  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      <div className="navbar">
        <div className="nav-actions">
          <div className="left-nav">
            {user.role === "customer" && (
              <>
                <button onClick={() => setPage("menu")}>
                  Menu
                </button>
                <button onClick={() => setPage("cart")}>
                  Cart{" "}
                  <span className="badge">
                    {cart.length}
                  </span>
                </button>
                <button onClick={() => setPage("history")}>
                  My Orders
                </button>
              </>
            )}

            {user.role === "admin" && (
              <button onClick={() => setPage("admin")}>
                Admin Dashboard
              </button>
            )}
          </div>

          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>

      {notification && user.role === "customer" && (
        <div className="notification">{notification}</div>
      )}

      <div className="page-container">
        {user.role === "customer" && page === "menu" && (
          <Menu addToCart={addToCart} />
        )}

        {user.role === "customer" && page === "cart" && (
          <Cart
            cart={cart}
            increaseQty={increaseQty}
            decreaseQty={decreaseQty}
            placeOrder={placeOrder}
          />
        )}

        {user.role === "customer" && page === "confirm" && (
          <OrderConfirmation order={order} />
        )}

        {user.role === "customer" && page === "history" && (
          <OrderHistory orders={myOrders} />
 
        )}

        {user.role === "admin" && page === "admin" && (
          <AdminDashboard
            orders={orders}
            updateOrderStatus={updateOrderStatus}
          />
        )}
      </div>
    </div>
  );
}

export default App;
