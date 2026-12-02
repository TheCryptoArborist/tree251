export type AzaleaLandmark = { name: string; lat: number; lng: number; source: string };
type AzaleaTrail = { name: string; summary: string; pdfPage: number; start: string; end: string; notes: string; streets: string[]; landmarks: AzaleaLandmark[] };

// Route highlights transcribed from the 2020 Keep Mobile Beautiful brochure,
// pages 3–5. Coordinates are representative landmark positions from the linked
// sources, not road geometry, entrances, or a navigable historical route.
export const azaleaTrails: AzaleaTrail[] = [
  {
    name: "Historic District Trail", pdfPage: 3,
    summary: "Downtown, Oakleigh, Midtown and the western Airport Boulevard area.",
    start: "Water Street at the Government Street approach",
    end: "Durham Street at Airport Boulevard",
    notes: "The 2020 map includes a Lyons Park hospital-area loop and a western Delwood loop; the older City map does not establish every later alignment.",
    streets: ["Government Street, Hamilton Street, Church Street, Dearborn Street and Canal Street", "Broad Street back toward Government Street; continue to Roper Street", "Roper Street, Palmetto Street, Charles Street, Augusta Street, George Street and Savannah Street", "Selma Street, Ann Street and Old Shell Road", "North Catherine Street, Fearnway, Old Shell Road and Monterey Street loop", "Beverly Avenue, Spring Hill Avenue, Lyons Park Avenue and Walshwood Street hospital-area loop", "Spring Hill Avenue, Grand Boulevard, Levert Avenue, Ashland Place and Ryan Avenue", "Old Shell Road, Fulton Street and Dauphin Street", "Houston Street, Old Government Street, Williams Street and Airport Boulevard", "East Delwood, West Delwood and Durham Street loop"],
    landmarks: [
      { name: "Bienville Square", lat: 30.69226, lng: -88.04253, source: "https://mapcarta.com/20444308" },
      { name: "Washington Square", lat: 30.68241, lng: -88.05667, source: "https://www.topoquest.com/map/usgs-24k/alabama/mobile/29698" },
      { name: "Oakleigh Historic Complex", lat: 30.68086, lng: -88.06047, source: "https://en.wikipedia.org/wiki/Oakleigh_Historic_Complex_(Mobile,_Alabama)" }
    ]
  },
  {
    name: "Spring Hill / University Trail", pdfPage: 4,
    summary: "Spring Hill neighborhoods, Langan Park area, university campus and nearby gardens.",
    start: "Dauphin Street west of I-65",
    end: "Weatherford Avenue area at Airport Boulevard",
    notes: "The Pat Ryan Drive spur to the Botanical Gardens is marked separately on the 2020 brochure. Campus and park-road access must be checked.",
    streets: ["Dauphin Street, Edgefield and Spring Bank", "McGregor Avenue, Old Shell Road and Tuthill Lane", "Spring Hill Avenue and Museum Drive", "Pat Ryan Drive botanical gardens spur (out and back)", "Gaillard Drive and North University Boulevard", "USA Drive South, USA Circle, Stadium Boulevard and Old Shell Road", "Schwaemmle Drive, Bit and Spur Road, Wilkinson Drive, Byrnes Boulevard and Wimbledon Drive", "Warwick Drive, Pinebrook Drive and South McGregor Avenue", "Michael Boulevard, Gaines Avenue and Weatherford Avenue"],
    landmarks: [
      { name: "Spring Hill College", lat: 30.69208, lng: -88.13758, source: "https://mapcarta.com/W360933463" },
      { name: "Mobile Botanical Gardens", lat: 30.703657, lng: -88.1608, source: "https://tools.bgci.org/garden.php?ftrBGCImem=&ftrCountry=US&ftrKeyword=&id=4295" },
    ]
  },
  {
    name: "Sky Ranch / Cottage Hill Trail", pdfPage: 5,
    summary: "Residential landscapes along Azalea Road, Cottage Hill and the Sky Ranch area.",
    start: "Government Boulevard near the Pace Parkway / Mountain Drive approach",
    end: "Azalea Road at Government Boulevard",
    notes: "The brochure shows two neighborhood loops, a return along Pace Parkway and overlapping portions of Azalea Road. Keep repeated segments distinct when digitizing.",
    streets: ["Government Boulevard approach and Pace Parkway", "Hillcrest Lane loop to Cottage Hill Avenue, then Pace Parkway again", "Mountain Drive, Skyland Circle East and Skyland Circle North", "Azalea Road north to Japonica Lane", "Japonica Lane, Marchfield Drive West and Marchfield Drive East loop", "Japonica Lane west to Cottage Hill Road", "Cottage Hill Road, Wildwood Drive and Hillcrest Lane West", "Azalea Road south to Government Boulevard"],
    landmarks: [
      { name: "Heron Lakes Country Club", lat: 30.6430582, lng: -88.1284691, source: "https://www.anyplaceamerica.com/directory/al/mobile-county-01097/locales/heron-lakes-country-club-2579725/" },
      { name: "Environmental Studies Center (nearby, off route)", lat: 30.6126588, lng: -88.1764165, source: "https://www.latlong.net/poi/environmental-studies-center-59263" }
    ]
  }
];
