import { useState } from "react";
import axios from "axios";

export default function BarberLogin() {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState(null);
  const [message, setMessage] = useState("");

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:5000/auth/login", {
        phone,
        password
      });

      setToken(res.data.token);
      localStorage.setItem("token", res.data.token);
      setMessage("Login successful!");
    } catch (error) {
      setMessage("Login failed. Check phone/password.");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Barber Login</h2>

      <input
        type="text"
        placeholder="Phone"
        className="form-control mb-2"
        onChange={(e) => setPhone(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        className="form-control mb-2"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button className="btn btn-primary" onClick={handleLogin}>
        Login
      </button>

      <p className="mt-3">{message}</p>

      {token && (
        <a href="/dashboard" className="btn btn-success mt-3">
          Go to Dashboard
        </a>
      )}
    </div>
  );
}
