import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./VehicleDashboard.css";

/* FIX LEAFLET ICON */
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const VehicleDashboard = () => {
  const [vehicles, setVehicles] = useState([
    {
      name: "E-Van 07",
      city: "Jamshedpur",
      lat: 22.8046,
      lng: 86.2029,
      status: "In Use",
      battery: 45,
      statusColor: "orange",
    },
    {
      name: "E-Car 23",
      city: "Ranchi",
      lat: 23.3441,
      lng: 85.3096,
      status: "Needs Service",
      battery: 21,
      statusColor: "red",
    },
    {
      name: "Truck 05",
      city: "Odisha",
      lat: 20.9517,
      lng: 85.0985,
      status: "Available",
      battery: 62,
      statusColor: "green",
    },
  ]);

  const [open, setOpen] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [pauseTelemetry, setPauseTelemetry] = useState(false);
  const [showFullMap, setShowFullMap] = useState(false);

  const [form, setForm] = useState({
    vehicleNo: "",
    location: "",
    battery: "",
  });

  /* 🔴 LIVE TELEMETRY */
  useEffect(() => {
    if (pauseTelemetry) return;

    const interval = setInterval(() => {
      setVehicles((prev) =>
        prev.map((v) => {
          const delta = Math.floor(Math.random() * 6) - 3;
          const battery = Math.max(0, Math.min(100, v.battery + delta));

          let status = "Available";
          let color = "green";

          if (battery < 25) {
            status = "Needs Service";
            color = "red";
          } else if (battery < 60) {
            status = "In Use";
            color = "orange";
          }

          return {
            ...v,
            battery,
            status,
            statusColor: color,
            lat: +(v.lat + (Math.random() - 0.5) * 0.01).toFixed(5),
            lng: +(v.lng + (Math.random() - 0.5) * 0.01).toFixed(5),
          };
        })
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [pauseTelemetry]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const saveVehicle = (e) => {
    e.preventDefault();

    const newVehicle = {
      name: form.vehicleNo,
      city: form.location,
      lat:
        editIndex !== null
          ? vehicles[editIndex].lat
          : 22 + Math.random(),
      lng:
        editIndex !== null
          ? vehicles[editIndex].lng
          : 85 + Math.random(),
      status: "Available",
      battery: Number(form.battery),
      statusColor: "green",
    };

    if (editIndex !== null) {
      const updated = [...vehicles];
      updated[editIndex] = newVehicle;
      setVehicles(updated);
    } else {
      setVehicles([...vehicles, newVehicle]);
    }

    setForm({ vehicleNo: "", location: "", battery: "" });
    setEditIndex(null);
    setPauseTelemetry(false);
    setOpen(false);
  };

  const editVehicle = (v, i) => {
    setForm({
      vehicleNo: v.name,
      location: v.city,
      battery: v.battery,
    });
    setEditIndex(i);
    setPauseTelemetry(true);
    setOpen(true);
  };

  const deleteVehicle = (i) => {
    if (window.confirm("Delete this vehicle?")) {
      setVehicles(vehicles.filter((_, idx) => idx !== i));
    }
  };

  return (
    <div className="vehicle-page">
      {/* HEADER */}
      <div className="top-bar">
        <h1 className="page-title">
          Vehicles <span className="live-dot">LIVE</span>
        </h1>

        <button
          className="dropdown-btn"
          onClick={() => {
            setOpen(true);
            setEditIndex(null);
            setPauseTelemetry(true);
          }}
        >
          + Add New Vehicle
        </button>
      </div>

      {/* ADD / EDIT MODAL */}
      {open && (
        <div className="modal-backdrop">
          <div className="modal-card">
            <h2 className="modal-title">
              {editIndex !== null ? "Edit Vehicle" : "Add New Vehicle"}
            </h2>

            <form onSubmit={saveVehicle} className="modal-form">
              <div className="form-group">
                <label>Vehicle Number</label>
                <input
                  name="vehicleNo"
                  placeholder="MH12 AB 1234"
                  value={form.vehicleNo}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Location</label>
                <input
                  name="location"
                  placeholder="Odisha / Ranchi"
                  value={form.location}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Battery (%)</label>
                <input
                  type="number"
                  name="battery"
                  placeholder="0 - 100"
                  value={form.battery}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="modal-actions">
                <button type="submit" className="btn-primary">
                  {editIndex !== null ? "Update Vehicle" : "Save Vehicle"}
                </button>

                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setOpen(false);
                    setEditIndex(null);
                    setPauseTelemetry(false);
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MAP */}
      <div
        className="map-container clickable"
        onClick={() => setShowFullMap(true)}
      >
        <MapContainer
          center={[22.9734, 78.6569]}
          zoom={5}
          style={{ height: "320px", width: "100%" }}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          {vehicles.map((v, i) => (
            <Marker key={i} position={[v.lat, v.lng]} />
          ))}
        </MapContainer>
      </div>

      {/* VEHICLE CARDS */}
      <div className="vehicle-grid">
        {vehicles.map((v, i) => (
          <div className="vehicle-card" key={i}>
            <h3>{v.name}</h3>
            <p><b>Location:</b> {v.city}</p>
            <p><b>GPS:</b> {v.lat}, {v.lng}</p>

            <div className="battery-bar">
              <div
                className="battery-fill"
                style={{ width: `${v.battery}%` }}
              />
            </div>

            <p>Battery: {v.battery}%</p>

            <div className="card-actions">
              <button className="edit-btn" onClick={() => editVehicle(v, i)}>
                Edit
              </button>
              <button className="delete-btn" onClick={() => deleteVehicle(i)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* FULL MAP */}
      {showFullMap && (
        <div className="full-map-overlay">
          <button className="close-map" onClick={() => setShowFullMap(false)}>
            ✕ Close Map
          </button>

          <MapContainer
            center={[22.9734, 78.6569]}
            zoom={6}
            style={{ height: "100%", width: "100%" }}
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            {vehicles.map((v, i) => (
              <Marker key={i} position={[v.lat, v.lng]}>
                <Popup>
                  <strong>{v.name}</strong><br />
                  Location: {v.city}<br />
                  Battery: {v.battery}%<br />
                  Status: {v.status}
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      )}
    </div>
  );
};

export default VehicleDashboard;
