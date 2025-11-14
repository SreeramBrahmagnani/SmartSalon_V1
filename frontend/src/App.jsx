import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MapView from "./components/MapView";
import BarberLogin from "./pages/BarberLogin";
import BarberDashboard from "./pages/BarberDashboard";
import BarberRegister from "./pages/BarberRegister";
export default function App() {
  return (
    <div style={{ height: "100vh", width: "100vw" }}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MapView />} />
          <Route path="/register" element={<BarberRegister />} />
          <Route path="/login" element={<BarberLogin />} />
          <Route path="/dashboard" element={<BarberDashboard />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}