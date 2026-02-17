import React, { useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { Box, Chip, Paper, Typography } from "@mui/material";

// Fix default marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// Custom marker based on status
const getCustomIcon = (status, battery) => {
  const colors = {
    online: "#10b981",
    offline: "#ef4444",
    maintenance: "#f59e0b",
    emergency: "#e74c3c"
  };
  
  // Check for emergency first
  if (status === "emergency") {
    return L.divIcon({
      className: "custom-marker",
      html: `
        <div style="
          background-color: #e74c3c;
          width: 30px;
          height: 30px;
          border-radius: 50%;
          border: 3px solid white;
          box-shadow: 0 2px 8px rgba(231, 76, 60, 0.6);
          animation: pulse 1.5s infinite;
        "></div>
        <style>
          @keyframes pulse {
            0% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.2); opacity: 0.8; }
            100% { transform: scale(1); opacity: 1; }
          }
        </style>
      `,
      iconSize: [30, 30],
      iconAnchor: [15, 15],
      popupAnchor: [0, -15],
    });
  }
  
  const color = battery < 20 ? "#f43f5e" : (colors[status] || "#3b82f6");

  return L.divIcon({
    className: "custom-marker",
    html: `
      <div style="
        background-color: ${color};
        width: 25px;
        height: 25px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
      "></div>
    `,
    iconSize: [25, 25],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12],
  });
};

export default function NodeMap({ nodes = [], center = [7.9064, 125.0942], zoom = 13, showEmergencies = true, onNodeClick }) {
  const mapRef = useRef(null);

  // Process nodes to ensure they have the correct format
  const processedNodes = nodes.map(node => ({
    ...node,
    // Extract lat/lng from location object if it exists
    lat: node.location?.lat || node.lat,
    lng: node.location?.lng || node.lng
  })).filter(node => node.lat && node.lng); // Only keep nodes with valid coordinates

  // Fit bounds when nodes change
  useEffect(() => {
    if (mapRef.current && processedNodes.length > 0) {
      const map = mapRef.current;
      const bounds = L.latLngBounds(processedNodes.map(n => [n.lat, n.lng]));
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [processedNodes]);

  return (
    <Box sx={{ position: "relative", height: "100%", width: "100%" }}>
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: "100%", width: "100%", borderRadius: "8px" }}
        ref={mapRef}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {processedNodes.map((node) => (
          <Marker
            key={node.node_id || node.id}
            position={[node.lat, node.lng]}
            icon={getCustomIcon(node.status, node.battery)}
            eventHandlers={{
              click: () => onNodeClick && onNodeClick(node)
            }}
          >
            <Popup>
              <Box sx={{ minWidth: 200, p: 1 }}>
                <Typography variant="subtitle2" gutterBottom>
                  Node: {node.node_id}
                </Typography>
                <Typography variant="body2">
                  Status: <Chip 
                    label={node.status} 
                    size="small" 
                    color={
                      node.status === "online" ? "success" :
                      node.status === "emergency" ? "error" :
                      node.status === "offline" ? "error" : 
                      node.status === "maintenance" ? "warning" : "default"
                    } 
                  />
                </Typography>
                <Typography variant="body2">Battery: {node.battery}%</Typography>
                {node.has_distress_signal && (
                  <Chip 
                    label="DISTRESS SIGNAL" 
                    size="small" 
                    color="error" 
                    sx={{ mt: 1, width: '100%' }}
                  />
                )}
                <Typography variant="body2" sx={{ mt: 1 }}>
                  Location: {node.lat.toFixed(4)}, {node.lng.toFixed(4)}
                </Typography>
                {node.last_seen && (
                  <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 1 }}>
                    Last seen: {new Date(node.last_seen).toLocaleString()}
                  </Typography>
                )}
              </Box>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Map Legend */}
      <Paper sx={{ position: "absolute", bottom: 10, left: 10, zIndex: 1000, p: 1 }}>
        <Typography variant="caption" sx={{ fontWeight: "bold" }}>Legend</Typography>
        <Box sx={{ display: "flex", gap: 1, mt: 0.5, flexWrap: "wrap" }}>
          <Chip label="Online" size="small" color="success" />
          <Chip label="Emergency" size="small" color="error" sx={{ animation: "pulse 1.5s infinite" }} />
          <Chip label="Offline" size="small" color="error" variant="outlined" />
          <Chip label="Low Batt" size="small" color="warning" />
        </Box>
      </Paper>

      {/* Node Count */}
      <Chip
        label={`${processedNodes.length} nodes`}
        size="small"
        color="primary"
        sx={{ position: "absolute", bottom: 10, right: 10, zIndex: 1000 }}
      />
    </Box>
  );
}