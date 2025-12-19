import { useState } from "react";

function Login({ onLogin }) {
  const [name, setName] = useState("");

  const handleCustomerLogin = () => {
    if (!name.trim()) {
      alert("Please enter your name");
      return;
    }
    onLogin("customer", name);
  };

  const handleAdminLogin = () => {
    onLogin("admin", "Admin");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>☕ BrewOrder</h2>
        <p style={styles.subtitle}>Sign in to continue</p>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={styles.input}
        />

        <button
          style={{ ...styles.button, background: "#28a745" }}
          onClick={handleCustomerLogin}
        >
          🧑 Customer
        </button>

        <button
          style={{ ...styles.button, background: "#6f4e37" }}
          onClick={handleAdminLogin}
        >
          👨‍🍳 Admin
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f5f5f5",
  },
  card: {
    background: "#fff",
    padding: "40px 30px",
    borderRadius: 16,
    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
    width: 320,
    textAlign: "center",
  },
  title: {
    marginBottom: 8,
  },
  subtitle: {
    marginBottom: 20,
    color: "#666",
  },
  input: {
    width: "100%",
    padding: 12,
    marginBottom: 20,
    borderRadius: 8,
    border: "1px solid #ccc",
    fontSize: 15,
  },
  button: {
    width: "100%",
    padding: 12,
    marginBottom: 12,
    borderRadius: 10,
    border: "none",
    color: "#fff",
    fontSize: 16,
    cursor: "pointer",
  },
};

export default Login;
