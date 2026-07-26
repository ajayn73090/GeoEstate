import { MapContainer, TileLayer } from "react-leaflet";

function PropertyMap() {
  return (
    <MapContainer
      center={[12.9141, 74.856]}
      zoom={13}
      style={{ height: "600px", width: "100%", borderRadius: "16px" }}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
    </MapContainer>
  );
}

export default PropertyMap;