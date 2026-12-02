"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { azaleaTrails } from "@/lib/data/azalea-trails";

const LandmarkMap = dynamic(() => import("@/components/AzaleaLandmarkMap"), { ssr: false, loading: () => <p className="p-6 text-sm">Loading landmark map…</p> });

export function AzaleaTrailExplorer() {
  const [selected, setSelected] = useState(0);
  const [showMap, setShowMap] = useState(false);
  const [draftRoute, setDraftRoute] = useState<[number, number][] | null>(null);
  const [fileMessage, setFileMessage] = useState("");
  async function loadDraft(file: File | undefined) {
    setDraftRoute(null);
    setFileMessage("");
    if (!file) return;
    try {
      if (file.size > 2_000_000) throw new Error("Choose a GeoJSON file smaller than 2 MB.");
      const data = JSON.parse(await file.text());
      const feature = data?.features?.[0];
      const coordinates: unknown = feature?.geometry?.coordinates;
      if (data?.type !== "FeatureCollection" || data.features.length !== 1 ||
          feature?.properties?.route_id !== "sky-ranch-cottage-hill" ||
          feature?.properties?.edition !== 2020 ||
          feature?.geometry?.type !== "LineString" ||
          !Array.isArray(coordinates) || coordinates.length < 2 || coordinates.length > 20000 ||
          !coordinates.every((p: unknown) => Array.isArray(p) && p.length === 2 &&
            typeof p[0] === "number" && typeof p[1] === "number" &&
            Number.isFinite(p[0]) && Number.isFinite(p[1]) &&
            p[0] >= -88.19 && p[0] <= -88.10 && p[1] >= 30.61 && p[1] <= 30.68)) {
        throw new Error("Choose the Sky Ranch/Cottage Hill 2020 draft LineString GeoJSON.");
      }
      const positions: [number, number][] = coordinates.map((p: number[]) => [p[1], p[0]]);
      setDraftRoute(positions);
      setShowMap(true);
      setFileMessage("Local draft loaded. Historical reconstruction, not field verified or suitable for navigation.");
    } catch (error) {
      setFileMessage(error instanceof Error ? error.message : "Unable to read this GeoJSON file.");
    }
  }
  const trail = azaleaTrails[selected];
  return (
    <div className="mt-7">
      <div role="group" aria-label="Choose a historic trail" className="grid gap-3 sm:grid-cols-3">
        {azaleaTrails.map((item, index) => <button type="button" key={item.name} aria-pressed={selected === index} onClick={() => setSelected(index)} className={`min-h-16 rounded-xl border p-4 text-left font-black focus-ring ${selected === index ? "border-pink-300 bg-pink-300 text-[#241321]" : "border-teal-300/25 bg-[#07131b] text-white"}`}>Trail {index + 1}<span className="mt-1 block text-sm">{item.name}</span></button>)}
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-2xl border border-teal-300/20 bg-[#07131b] p-5">
          <h3 className="text-2xl font-black text-pink-300" aria-live="polite">{trail.name}</h3>
          <p className="mt-2 text-emerald-50/85">{trail.summary}</p>
          <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
            <div className="rounded-xl border border-teal-300/20 p-3"><dt className="font-black text-pink-300">2020 map start</dt><dd className="mt-1">{trail.start}</dd></div>
            <div className="rounded-xl border border-teal-300/20 p-3"><dt className="font-black text-pink-300">2020 map finish</dt><dd className="mt-1">{trail.end}</dd></div>
          </dl>
          <h4 className="mt-5 font-black">Historical route sequence</h4>
          <ol className="mt-3 space-y-2 border-l-2 border-pink-400 pl-5 text-sm leading-6 text-emerald-50/85">
            {trail.streets.map((street) => <li key={street} className="relative before:absolute before:-left-[26px] before:top-2 before:size-2.5 before:rounded-full before:bg-pink-400">{street}</li>)}
          </ol>
          <p className="mt-4 text-xs leading-5 text-emerald-50/70">Street groups interpreted from the arrows on the 2020 brochure; not a complete turn list.</p>
          <p className="mt-3 rounded-lg bg-white/[0.05] p-3 text-sm leading-6 text-emerald-50/85">{trail.notes}</p>
          <a href={`https://keepmobilebeautiful.org/wp/wp-content/uploads/2020/01/AzaleaTrailMap-2020.pdf#page=${trail.pdfPage}`} target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-12 items-center rounded-full bg-pink-300 px-5 py-3 font-black text-[#241321] focus-ring">View original route map (PDF)</a>
        </div>
        <div className="min-w-0 rounded-2xl border border-teal-300/20 bg-[#07131b] p-5">
          <h4 className="text-xl font-black">Selected landmarks</h4>
          <p className="mt-2 text-sm leading-6 text-emerald-50/80">Places shown in the 2020 brochure; pins are approximate site locations, not parking or access points.</p>
          <ul className="mt-4 space-y-3">
            {trail.landmarks.map((place) => <li key={place.name}><a className="font-bold text-pink-300 underline underline-offset-4 focus-ring" href={`https://www.openstreetmap.org/?mlat=${place.lat}&mlon=${place.lng}#map=16/${place.lat}/${place.lng}`} target="_blank" rel="noreferrer">{place.name}</a> <span className="text-xs text-emerald-50/70">· <a href={place.source} target="_blank" rel="noreferrer" className="underline focus-ring">location source</a></span></li>)}
          </ul>
          <button type="button" aria-expanded={showMap} onClick={() => setShowMap(!showMap)} className="mt-5 min-h-11 rounded-full border border-pink-300/50 px-4 py-2 font-bold text-pink-300 focus-ring">{showMap ? "Hide" : "Load"} interactive landmark map</button>
          {selected === 2 && <div className="mt-4 rounded-xl border border-pink-300/25 p-3">
            <p className="font-black text-pink-300">Research preview: historical route</p>
            <p className="mt-2 text-xs leading-5 text-emerald-50/80">Open the research GeoJSON supplied by The Arborist to view a draft reconstruction. The file stays in this browser; only map tiles are requested from the map provider. Municipal geometry is not bundled or published by this site.</p>
            <label className="mt-3 block text-sm font-bold" htmlFor="azalea-draft-file">Choose local route GeoJSON</label>
            <input id="azalea-draft-file" type="file" accept=".geojson,.json,application/geo+json,application/json" onChange={(event) => void loadDraft(event.target.files?.[0])} className="mt-2 block w-full text-sm file:mr-2 file:rounded-lg file:border-0 file:bg-pink-300 file:px-3 file:py-2 file:font-bold file:text-[#241321] focus-ring" />
            {fileMessage && <p role="status" className="mt-2 text-xs leading-5">{fileMessage}</p>}
            {draftRoute && <button type="button" onClick={() => { setDraftRoute(null); setFileMessage("Draft removed."); }} className="mt-2 min-h-11 rounded-lg border border-pink-300/40 px-3 text-sm focus-ring">Remove draft overlay</button>}
          </div>}
          {showMap && <div className="mt-3 isolate overflow-hidden rounded-xl"><LandmarkMap key={trail.name + (selected === 2 && draftRoute ? "-draft" : "-landmarks")} landmarks={trail.landmarks} route={selected === 2 ? draftRoute ?? undefined : undefined} /></div>}
          <p className="mt-3 text-xs leading-5 text-emerald-50/70">Loading the optional map requests tiles from OpenStreetMap. No location permission is requested.</p>
        </div>
      </div>
    </div>
  );
}
