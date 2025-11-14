import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import axios from "axios";

const greenIcon = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

const redIcon = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

export default function MapView() {
  const [shops, setShops] = useState([]);

  const loadShops = async () => {
    try {
      const res = await axios.get("http://localhost:5000/shops");
      setShops(res.data);
    } catch (err) {
      console.error("Error loading shops:", err);
    }
  };

  useEffect(() => {
    loadShops();
    const interval = setInterval(loadShops, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <MapContainer
      center={[14.4426, 79.9865]}
      zoom={13}
      style={{ height: "100vh", width: "100%" }}>

      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {shops.map((shop) => (
        <Marker
          key={shop.shopId}
          position={[shop.latitude, shop.longitude]}
          icon={shop.status === "FREE" ? greenIcon : redIcon}
        >
          <Popup>
            <b>{shop.name}</b><br />
            Status: {shop.status}<br />
            Updated: {new Date(shop.lastUpdated).toLocaleString()}<br />
            Phone: {shop.phone}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
