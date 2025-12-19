function OrderHistory({ orders }) {
  if (orders.length === 0) {
    return (
      <div className="page">
        <h2 style={{ textAlign: "center" }}>My Orders</h2>
        <p style={{ textAlign: "center" }}>
          You haven’t placed any orders yet ☕
        </p>
      </div>
    );
  }

  return (
    <div className="page">
      <h2 style={{ textAlign: "center", marginBottom: 30 }}>
        📦 My Orders
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 20,
        }}
      >
        {orders.map((order) => (
          <div
            key={order.id}
            style={{
              background: "#fff",
              padding: 20,
              borderRadius: 14,
              boxShadow: "0 6px 16px rgba(0,0,0,0.12)",
            }}
          >
            <h4>{order.id}</h4>

            <ul style={{ paddingLeft: 18 }}>
              {order.items.map((item, index) => (
                <li key={index}>
                  {item.name} × {item.qty}
                </li>
              ))}
            </ul>

            <p>
              <strong>Total:</strong> ₹{order.total}
            </p>

            <span
              className={
                order.status === "Pending"
                  ? "status-pending"
                  : order.status === "Preparing"
                  ? "status-preparing"
                  : "status-ready"
              }
            >
              {order.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OrderHistory;
