import React, { useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./TripPlanning.css";

/* LEAFLET ICON FIX */
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export default function TripPlanning() {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [stops, setStops] = useState([""]);

  const [preference, setPreference] = useState("Shortest Time");
  const [vehicle, setVehicle] = useState("Car");

  const [routePath, setRoutePath] = useState([]);
  const [markers, setMarkers] = useState([]);
  const [center, setCenter] = useState([22.9734, 78.6569]);

  /* CITY → COORDINATES */
  const getCoordinates = async (place) => {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${place}`
    );
    const data = await res.json();
    if (!data.length) return null;
    return [parseFloat(data[0].lat), parseFloat(data[0].lon)];
  };

  /* GENERATE ROUTE */
  const generateRoute = async () => {
    if (!source || !destination) {
      alert("Source and destination required");
      return;
    }

    try {
      const points = [];
      const markerPoints = [];

      const start = await getCoordinates(source);
      points.push(start);
      markerPoints.push(start);

      for (let s of stops) {
        if (s.trim()) {
          const stop = await getCoordinates(s);
          if (stop) {
            points.push(stop);
            markerPoints.push(stop);
          }
        }
      }

      const end = await getCoordinates(destination);
      points.push(end);
      markerPoints.push(end);

      const coordString = points
        .map((p) => `${p[1]},${p[0]}`)
        .join(";");

      const url = `https://router.project-osrm.org/route/v1/driving/${coordString}?overview=full&geometries=geojson`;
      const res = await fetch(url);
      const data = await res.json();

      const path = data.routes[0].geometry.coordinates.map(
        ([lng, lat]) => [lat, lng]
      );

      setRoutePath(path);
      setMarkers(markerPoints);
      setCenter(start);

      /* ✅ SEND REQUEST TO AI ROUTE ENGINE (SIMULATED) */
      const tripRequest = {
        source,
        destination,
        stops: stops.filter(s => s),
        preference,
        vehicle,
        date: new Date().toLocaleString(),
      };

      const old = JSON.parse(localStorage.getItem("tripHistory")) || [];
      localStorage.setItem(
        "tripHistory",
        JSON.stringify([tripRequest, ...old])
      );

    } catch {
      alert("Unable to generate route");
    }
  };

  return (
    <div className="planner-layout">

      {/* LEFT PANEL */}
      <div className="planner-panel">
        <h2>🧭 Route Input / Trip Planning</h2>
        <p className="panel-sub">Collect trip details</p>

        {/* SOURCE */}
        <label>Start Location (Source)</label>
        <input
          value={source}
          onChange={(e) => setSource(e.target.value)}
          placeholder="e.g. Hyderabad"
        />

        {/* STOPS */}
        {stops.map((stop, i) => (
          <input
            key={i}
            placeholder={`Stop ${i + 1} (optional)`}
            value={stop}
            onChange={(e) => {
              const copy = [...stops];
              copy[i] = e.target.value;
              setStops(copy);
            }}
          />
        ))}

        <button
          className="add-stop-btn"
          onClick={() => setStops([...stops, ""])}
        >
          + Add Stop
        </button>

        {/* DESTINATION */}
        <label>Destination</label>
        <input
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          placeholder="e.g. Chennai"
        />

        {/* OPTIMIZATION */}
        <label>Optimization Preference</label>
        <select
          value={preference}
          onChange={(e) => setPreference(e.target.value)}
        >
          <option>Shortest Time</option>
          <option>Least Traffic</option>
          <option>Energy Efficient</option>
        </select>

        {/* VEHICLE */}
        <label>Vehicle Type</label>
        <select
          value={vehicle}
          onChange={(e) => setVehicle(e.target.value)}
        >
          <option>Bike</option>
          <option>Car</option>
          <option>Truck</option>
        </select>

        <button onClick={generateRoute}>
          Send Request to AI Route Engine
        </button>

        {routePath.length > 0 && (
          <p className="success">
            ✔ AI route request processed
          </p>
        )}
      </div>

      {/* MAP */}
      <MapContainer center={center} zoom={5} className="planner-map">
        <TileLayer
          attribution="© OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {routePath.length > 0 && (
          <>
            <Polyline positions={routePath} color="#2563eb" weight={5} />
            {markers.map((m, i) => (
              <Marker key={i} position={m} />
            ))}
          </>
        )}
      </MapContainer>

    </div>
  );
}
