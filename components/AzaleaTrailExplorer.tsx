"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { azaleaTrails } from "@/lib/data/azalea-trails";

const LandmarkMap = dynamic(() => import("@/components/AzaleaLandmarkMap"), { ssr: false, loading: () => <p className="p-6 text-sm">Loading landmark map…</p> });

export function AzaleaTrailExplorer() {
  const [selected, setSelected] = useState(0);
  const [showMap, setShowMap] = useState(false);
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
          {showMap && <div className="mt-3 isolate overflow-hidden rounded-xl"><LandmarkMap key={trail.name} landmarks={trail.landmarks} /></div>}
          <p className="mt-3 text-xs leading-5 text-emerald-50/70">Loading the optional map requests tiles from OpenStreetMap. No location permission is requested.</p>
        </div>
      </div>
    </div>
  );
}
