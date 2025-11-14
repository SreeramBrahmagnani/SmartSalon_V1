import { useState } from "react";
import axios from "axios";

export default function BarberDashboard() {
  const [message, setMessage] = useState("");
  const token = localStorage.getItem("token");

  const updateStatus = async (status) => {
    try {
      const res = await axios.put(
        "http://localhost:5000/barber/status",
        { status },
        { headers: { Authorization: "Bearer " + token } }
      );

      setMessage(res.data.message + " (" + res.data.status + ")");
    } catch (error) {
      setMessage("Error updating status.");
    }
  };

  if (!token) {
    return <p>No token found. Login first.</p>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Barber Dashboard</h2>
      <button className="btn btn-success m-2" onClick={() => updateStatus("FREE")}>
        Set FREE
      </button>

      <button className="btn btn-danger m-2" onClick={() => updateStatus("BUSY")}>
        Set BUSY
      </button>

      <p className="mt-3">{message}</p>
    </div>
  );
}
