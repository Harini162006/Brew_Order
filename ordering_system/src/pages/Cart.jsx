function Cart({ cart, increaseQty, decreaseQty, placeOrder }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="page">
      <h2 style={{ textAlign: "center", marginBottom: 20 }}>
        🛒 Your Cart
      </h2>

      {cart.length === 0 ? (
        <p style={{ textAlign: "center" }}>
          Your cart is empty
        </p>
      ) : (
        <div
          style={{
            maxWidth: 500,
            margin: "0 auto",
            background: "#fff",
            padding: 20,
            borderRadius: 14,
            boxShadow: "0 6px 16px rgba(0,0,0,0.12)",
          }}
        >
          {cart.map((item, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 15,
                paddingBottom: 10,
                borderBottom: "1px solid #eee",
              }}
            >
              <div>
                <strong>{item.name}</strong>
                <p style={{ margin: 0 }}>₹{item.price}</p>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <button
                  className="cart-btn"
                  onClick={() => decreaseQty(index)}
                >
                  −
                </button>

                <span>{item.qty}</span>

                <button
                  className="cart-btn"
                  onClick={() => increaseQty(index)}
                >
                  +
                </button>
              </div>
            </div>
          ))}

          <h3 style={{ textAlign: "right" }}>
            Total: ₹{total}
          </h3>

          <button
            style={{
              width: "100%",
              marginTop: 15,
              padding: 10,
              backgroundColor: "#28a745",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              cursor: "pointer",
              fontSize: 16,
            }}
            onClick={placeOrder}
          >
            Place Order
          </button>
        </div>
      )}
    </div>
  );
}

export default Cart;
