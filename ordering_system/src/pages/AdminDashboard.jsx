function AdminDashboard({ orders, updateOrderStatus }) {
  return (
    <div className="page">
      <h2 style={{ textAlign: "center", marginBottom: 30 }}>
        👨‍🍳 Kitchen Dashboard
      </h2>

      {orders.length === 0 ? (
        <p style={{ textAlign: "center" }}>
          No orders placed yet
        </p>
      ) : (
        <div className="menu-grid">
          {orders.map((order) => (
            <div key={order.id} className="menu-card">
              <h3>{order.id}</h3>

              <ul style={{ paddingLeft: 18 }}>
                {order.items.map((item, i) => (
                  <li key={i}>
                    {item.name} × {item.qty}
                  </li>
                ))}
              </ul>

              <p><strong>Total:</strong> ₹{order.total}</p>

              <p>
                <strong>Status:</strong>{" "}
                <span
                  style={{
                    padding: "4px 10px",
                    borderRadius: 20,
                    background:
                      order.status === "Pending"
                        ? "#ffc107"
                        : order.status === "Preparing"
                        ? "#17a2b8"
                        : "#28a745",
                    color: "#000",
                  }}
                >
                  {order.status}
                </span>
              </p>

              <div style={{ display: "flex", gap: 8 }}>
                {order.status === "Pending" && (
                  <button
                 onClick={() => updateOrderStatus(order._id, "Preparing")}
>
                 Start Preparing
                  </button>

                )}

                {order.status === "Preparing" && (
                  <button
               onClick={() => updateOrderStatus(order._id, "Ready")}
>
              Mark Ready
              </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
