import type { Metadata } from "next";
import Link from "next/link";
import { AzaleaTrailExplorer } from "@/components/AzaleaTrailExplorer";

export const metadata: Metadata = {
  title: "Mobile Azalea Trail: Historic Maps & Landscape Guide",
  description: "Explore Mobile, Alabama’s historic pink-line Azalea Trail, three documented tour routes, original maps and horticultural heritage.",
  alternates: { canonical: "/mobile-azalea-trail" },
  openGraph: { title: "Mobile’s Historic Azalea Trail", description: "Explore three historic driving tours and Mobile’s horticultural heritage.", url: "/mobile-azalea-trail" }
};

export default function MobileAzaleaTrailPage() {
  return (
    <div className="bg-[#050b12] text-white">
      <section className="border-b border-pink-300/25 bg-gradient-to-br from-[#07131b] via-[#0b1f17] to-[#35202f] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-black uppercase tracking-widest text-pink-300">The Arborist · Local landscape heritage</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-black leading-tight sm:text-6xl">Mobile&apos;s Historic Azalea Trail</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-emerald-50/90">Follow the story of the pink line through Mobile&apos;s neighborhoods, gardens and urban forest. Explore three documented driving tours and the places that helped shape the Azalea City.</p>
          <a href="#explore-trails" className="mt-7 inline-flex min-h-12 items-center rounded-full bg-pink-300 px-6 py-3 font-black text-[#241321] focus-ring">Explore the trail maps</a>
        </div>
      </section>
      <section id="explore-trails" className="mx-auto max-w-7xl scroll-mt-32 px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-black">Explore the three trails</h2>
        <p className="mt-3 max-w-3xl leading-7 text-emerald-50/80">Choose a trail to see its historic street sequence, selected landmarks and original map. The interactive map shows landmark locations. Trail Three also supports a browser-local research GeoJSON overlay; it is not a navigable driving route.</p>
        <AzaleaTrailExplorer />
        <p className="mt-5 rounded-xl border border-pink-300/30 bg-white/[0.05] p-4 text-sm leading-6 text-emerald-50/85">Historical reference only: the source maps date to 2008 and 2020. Pink pavement markings, street connections, access, traffic restrictions and landscape conditions have not been field verified. Obey current signs, stay on public roads, and obtain permission before entering private property. Do not use this guide as turn-by-turn navigation.</p>
      </section>
      <section className="border-y border-teal-300/15 bg-[#07131b] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black">From beautification to living heritage</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              ["1928", "Horticulturist Sam Lackland encouraged Mobile to showcase its azaleas; the Jaycees began a citywide beautification effort."],
              ["1929–1930", "A historical marker dates the project to 1929. A Trail Maid history describes the first tour opening in 1930 at Bienville Square. Accounts differ on the opening year."],
              ["2008–2020", "The City GIS Department mapped three tours in 2008. Keep Mobile Beautiful later published its 2020 brochure with individual routes."]
            ].map(([year, story]) => <article key={year} className="rounded-2xl border border-teal-300/20 bg-white/[0.05] p-5"><h3 className="text-xl font-black text-pink-300">{year}</h3><p className="mt-3 leading-7 text-emerald-50/85">{story}</p></article>)}
          </div>
          <p className="mt-6 max-w-3xl leading-7 text-emerald-50/85">The archival marker at Church and Royal identifies the official beginning of the pink-line tour. This is distinct from the first tour’s reported Bienville Square starting point and from the starting point shown on later maps.</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-black">An arborist&apos;s perspective</h2>
        <p className="mt-4 max-w-3xl leading-7 text-emerald-50/85">Azaleas are part of a layered landscape beneath and around Mobile&apos;s mature trees. Observe canopy cover, soil drainage, root competition and seasonal changes. Avoid trenching or adding deep soil over established tree roots when renovating planting beds. Document significant trees and landscapes without disturbing them.</p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link href="/historic-trees" className="rounded-full border border-teal-300/35 px-5 py-3 font-bold text-[#f6c95a] focus-ring">Explore historic trees</Link>
          <Link href="/plant" className="rounded-full border border-teal-300/35 px-5 py-3 font-bold text-[#f6c95a] focus-ring">Tree planting &amp; care</Link>
        </div>
      </section>
      <section className="border-t border-teal-300/15 bg-[#07131b] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black">Original maps &amp; historical sources</h2>
          <ul className="mt-5 space-y-3 text-emerald-50/85">
            {[
              ["City of Mobile GIS · Azalea Trail Tour Routes (October 6, 2008, PDF)", "https://www.cityofmobile.gov/pdf/Azalea_Trail_Tour_Routes_REV.pdf"],
              ["Keep Mobile Beautiful · Azalea Trail map brochure (2020, PDF)", "https://keepmobilebeautiful.org/wp/wp-content/uploads/2020/01/AzaleaTrailMap-2020.pdf"],
              ["City of Mobile GIS · Road centerlines (candidate modern reference layer, not historic trail geometry)", "https://services3.arcgis.com/AcvBA1fcgucsFQvO/ArcGIS/rest/services/Road_Centerlines/FeatureServer/0"],
              ["University of South Alabama McCall Archives · Fort Condé historical markers", "https://cod.vt.southalabama.net/libraries/mccallarchives/ft_conde_markers_sub_guide.html"],
              ["Trail Maid historical account (2023, PDF)", "https://mobilemrcs.org/wp-content/uploads/2023/09/2023-ATM-Forms.pdf"],
              ["Mobile Bay Magazine · Azalea Trail, 1951", "https://mobilebaymag.com/azalea-trail-1951/"]
            ].map(([label, href]) => <li key={href}><a href={href} className="inline-block min-h-11 py-2 font-bold text-pink-300 underline underline-offset-4 focus-ring" target="_blank" rel="noreferrer">{label} (opens in a new tab)</a></li>)}
          </ul>
          <p className="mt-6 max-w-3xl text-sm leading-6 text-emerald-50/75">An independent educational project of The Arborist, not an official City of Mobile or Keep Mobile Beautiful publication. Original documents are linked to their publishers rather than republished. Trail Three has a draft geographic reconstruction for local research review. Other route digitization, public geometry reuse review and field verification remain outstanding.</p>
        </div>
      </section>
    </div>
  );
}
