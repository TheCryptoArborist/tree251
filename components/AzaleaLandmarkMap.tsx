"use client";

import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import type { AzaleaLandmark } from "@/lib/data/azalea-trails";

export default function AzaleaLandmarkMap({ landmarks }: { landmarks: AzaleaLandmark[] }) {
  return (
    <MapContainer bounds={landmarks.map((p): [number, number] => [p.lat, p.lng])} boundsOptions={{ padding: [30, 30], maxZoom: 15 }} scrollWheelZoom={false} style={{ height: 350, width: "100%" }}>
      <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' maxZoom={19} />
      {landmarks.map((p) => <CircleMarker key={p.name} center={[p.lat, p.lng]} radius={9} pathOptions={{ color: "#8f1756", weight: 3, fillColor: "#ed479c", fillOpacity: 0.9 }}><Popup>{p.name}<br />Approximate landmark location</Popup></CircleMarker>)}
    </MapContainer>
  );
}
