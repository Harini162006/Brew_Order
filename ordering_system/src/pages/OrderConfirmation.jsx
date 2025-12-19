function OrderConfirmation({ order }) {
  if (!order) {
    return (
      <div className="page">
        <h2 style={{ textAlign: "center" }}>
          No order found
        </h2>
      </div>
    );
  }

  return (
    <div className="page">
      <div
        style={{
          maxWidth: 500,
          margin: "40px auto",
          background: "#fff",
          padding: 25,
          borderRadius: 12,
          boxShadow: "0 6px 16px rgba(0,0,0,0.12)",
          textAlign: "center",
          
        }}
      >
        <h2>✅ Order Confirmed</h2>
        <p><strong>Order ID:</strong> {order.id}</p>

        <hr />

        {order.items.map((item, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 8,
            }}
          >
            <span>
              {item.name} × {item.qty}
            </span>
            <span>
              ₹{item.price * item.qty}
            </span>
          </div>
        ))}

        <hr />

        <h3>Total Paid: ₹{order.total}</h3>

        <p style={{ marginTop: 10 }}>
          Your order is being prepared ☕
        </p>
      </div>
    </div>
  );
}

export default OrderConfirmation;
