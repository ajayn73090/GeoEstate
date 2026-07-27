import { useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polygon,
  useMapEvents,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const properties = [
  {
    id: 1,
    name: "3BHK Villa",
    price: "₹75 Lakhs",
    location: "Kadri, Mangalore",
    position: [12.9005, 74.8567],
  },
  {
    id: 2,
    name: "2BHK Apartment",
    price: "₹52 Lakhs",
    location: "Bejai, Mangalore",
    position: [12.8898, 74.8422],
  },
];

const landProperty = {
  id: 3,
  name: "Residential Plot",
  price: "₹48 Lakhs",
  location: "Kadri, Mangalore",
  position: [12.9180, 74.8640],
};

function ZoomHandler({ setZoom }) {
  useMapEvents({
    zoomend: (e) => {
      setZoom(e.target.getZoom());
    },
  });

  return null;
}

function PropertyMap() {
  const [zoom, setZoom] = useState(12);

  const landBoundary = [
    [12.9185, 74.8625],
    [12.9198, 74.8650],
    [12.9174, 74.8672],
    [12.9160, 74.8638],
  ];

  return (
    <MapContainer
      center={[12.9141, 74.856]}
      zoom={12}
      style={{ height: "600px", width: "100%", borderRadius: "16px" }}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <ZoomHandler setZoom={setZoom} />

      {/* House & Apartment */}
      {properties.map((property) => (
        <Marker key={property.id} position={property.position}>
          <Popup>
            <h3>{property.name}</h3>
            <p><strong>Price:</strong> {property.price}</p>
            <p><strong>Location:</strong> {property.location}</p>
          </Popup>
        </Marker>
      ))}

      {/* Land Marker (Zoom < 15) */}
      {zoom < 15 && (
        <Marker position={landProperty.position}>
          <Popup>
            <h3>{landProperty.name}</h3>
            <p><strong>Price:</strong> {landProperty.price}</p>
            <p><strong>Location:</strong> {landProperty.location}</p>
            <p>🔍 Zoom in to view land boundary.</p>
          </Popup>
        </Marker>
      )}

      {/* Land Polygon (Zoom >= 15) */}
      {zoom >= 15 && (
        <Polygon
          positions={landBoundary}
          pathOptions={{
            color: "red",
            weight: 3,
            fillColor: "red",
            fillOpacity: 0.2,
          }}
        >
          <Popup>
            <h3>Residential Plot</h3>
            <p><strong>Price:</strong> ₹48 Lakhs</p>
            <p><strong>Area:</strong> 2400 sq ft</p>
            <p><strong>Location:</strong> Kadri, Mangalore</p>
          </Popup>
        </Polygon>
      )}
    </MapContainer>
  );
}

export default PropertyMap;