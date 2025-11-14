import { useState } from "react";
import axios from "axios";

export default function BarberRegister() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    password: "",
    address: "",
    latitude: "",
    longitude: "",
  });

  const [message, setMessage] = useState("");

  // update form on typing
  const updateField = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async () => {
    try {
      const res = await axios.post("http://localhost:5000/auth/register", {
        name: form.name,
        phone: form.phone,
        password: form.password,
        address: form.address,
        latitude: Number(form.latitude),
        longitude: Number(form.longitude),
      });

      setMessage("Registration successful! Shop ID: " + res.data.shopId);
    } catch (err) {
      setMessage("Registration failed. " + (err.response?.data?.message || ""));
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Register Barber Shop</h2>

      <input
        type="text"
        name="name"
        className="form-control mb-2"
        placeholder="Shop Name"
        onChange={updateField}
      />

      <input
        type="text"
        name="phone"
        className="form-control mb-2"
        placeholder="Phone Number"
        onChange={updateField}
      />

      <input
        type="password"
        name="password"
        className="form-control mb-2"
        placeholder="Password"
        onChange={updateField}
      />

      <input
        type="text"
        name="address"
        className="form-control mb-2"
        placeholder="Shop Address"
        onChange={updateField}
      />

      <input
        type="text"
        name="latitude"
        className="form-control mb-2"
        placeholder="Latitude (e.g., 14.4426)"
        onChange={updateField}
      />

      <input
        type="text"
        name="longitude"
        className="form-control mb-2"
        placeholder="Longitude (e.g., 79.9865)"
        onChange={updateField}
      />

      <button className="btn btn-primary" onClick={handleRegister}>
        Register
      </button>

      <p className="mt-3">{message}</p>

      {message.includes("successful") && (
        <a href="/login" className="btn btn-success mt-3">
          Go to Login
        </a>
      )}
    </div>
  );
}
