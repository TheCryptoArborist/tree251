"use client";

import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, CircleMarker, Popup, Polyline } from "react-leaflet";
import type { AzaleaLandmark } from "@/lib/data/azalea-trails";

export default function AzaleaLandmarkMap({ landmarks, route }: { landmarks: AzaleaLandmark[]; route?: [number, number][] }) {
  return (
    <MapContainer bounds={route ?? landmarks.map((p): [number, number] => [p.lat, p.lng])} boundsOptions={{ padding: [30, 30], maxZoom: 15 }} scrollWheelZoom={false} style={{ height: 350, width: "100%" }}>
      <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' maxZoom={19} />
      {route && <>
        <Polyline positions={route} pathOptions={{ color: "#d41178", weight: 5, opacity: 0.92 }} />
        <CircleMarker center={route[0]} radius={7} pathOptions={{ color: "#174f31", fillColor: "#2ca85e", fillOpacity: 1 }}><Popup>Draft historical start</Popup></CircleMarker>
        <CircleMarker center={route[route.length - 1]} radius={7} pathOptions={{ color: "#781a42", fillColor: "#f3578a", fillOpacity: 1 }}><Popup>Draft historical finish</Popup></CircleMarker>
      </>}
      {landmarks.map((p) => <CircleMarker key={p.name} center={[p.lat, p.lng]} radius={9} pathOptions={{ color: "#8f1756", weight: 3, fillColor: "#ed479c", fillOpacity: 0.9 }}><Popup>{p.name}<br />Approximate landmark location</Popup></CircleMarker>)}
    </MapContainer>
  );
}
