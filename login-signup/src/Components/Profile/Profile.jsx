import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "./Profile.css";
import "leaflet/dist/leaflet.css";



delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const FALLBACK = [28.6139, 77.209];

function Recenter({ position }) {
  const map = useMap();
  useEffect(() => {
    if (position) map.setView(position, 15);
  }, [position, map]);
  return null;
}

export default function Profile() {
  const [location, setLocation] = useState(FALLBACK);
  const [error, setError] = useState("");

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation([pos.coords.latitude, pos.coords.longitude]);
      },
      () => {
        setError("Location permission denied");
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, []);

  return (
    <div className="profile-page">
      {}
      <div className="profile-left">
        <img
          src="https://i.pravatar.cc/150?img=5"
          alt="Profile"
          className="profile-avatar"
        />

        <h2>Mousam Rai</h2>
        <p className="email">mousam2114@gmail.com</p>

        <p className="vehicle">Toyota Hiace • Diesel Van</p>
        <span className="role-badge">Role: Driver</span>

        <div className="meta">
          <p><strong>Member since</strong> 2023-01-15</p>
          <p><strong>Username</strong> mousam.driver</p>
          <p><strong>DOB - </strong> 25-05-2004</p>
           <p><strong>Blood Group </strong> B+</p>
        </div>
      </div>

      {}
      <div className="profile-right">

        {}
        <div className="info-card">
          <h3>Contact Information</h3>
          <div className="info-row">
            <span>Email - </span>
            <strong>mousam2114@gmail.com</strong>
          </div>
          <div className="info-row">
            <span>Phone  </span>
            <strong>+91 98765 43210</strong>
          </div>
        </div>

        {}
        <div className="info-card">
          <h3>Identity / Verification</h3>
          <div className="info-row">
            <span>Aadhaar - </span>
            <strong>1234 5678 9012</strong>
          </div>
          <div className="info-row">
            <span>PAN - </span>
            <strong>ABCDE1234F</strong>
          </div>
          <div className="info-row">
            <span>Driving License - </span>
            <strong>DL-0420110000001</strong>
          </div>
          <div className="info-row">
            <span>Vehicle Number - </span>
            <strong>KA-01-AB-1234</strong>
          </div>
        </div>

        {}
        <div className="info-card">
          <h3>Address</h3>
          <p>India</p>
        </div>

        {}
        <div className="info-card">
          <h3>Current Location</h3>
          {error && <p className="error-text">{error}</p>}

          <MapContainer
            center={location}
            zoom={15}
            className="map-box"
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="&copy; OpenStreetMap contributors"
            />
            <Recenter position={location} />
            <Marker position={location}>
              <Popup>You are here</Popup>
            </Marker>
          </MapContainer>
        </div>

      </div>
    </div>
  );
}
