export type AzaleaLandmark = { name: string; lat: number; lng: number; source: string };
type AzaleaTrail = { name: string; summary: string; pdfPage: number; streets: string[]; landmarks: AzaleaLandmark[] };

// Route highlights transcribed from the 2020 Keep Mobile Beautiful brochure,
// pages 3–5. Coordinates are representative landmark positions from the linked
// sources, not road geometry, entrances, or a navigable historical route.
export const azaleaTrails: AzaleaTrail[] = [
  {
    name: "Historic District Trail", pdfPage: 3,
    summary: "Downtown, Oakleigh, Midtown and the western Airport Boulevard area.",
    streets: ["Water Street / Government Street / Church Street", "Canal Street and Government Street", "Roper Street, Palmetto Street and Oakleigh neighborhood", "Selma Street and Ann Street", "Old Shell Road, Dauphin Street and Spring Hill Avenue neighborhood loops", "Dauphin Street, Houston Street and Old Government Street", "Airport Boulevard and Delwood neighborhood loop"],
    landmarks: [
      { name: "Bienville Square", lat: 30.69226, lng: -88.04253, source: "https://mapcarta.com/20444308" },
      { name: "Washington Square", lat: 30.68241, lng: -88.05667, source: "https://www.topoquest.com/map/usgs-24k/alabama/mobile/29698" },
      { name: "Oakleigh Historic Complex", lat: 30.68086, lng: -88.06047, source: "https://en.wikipedia.org/wiki/Oakleigh_Historic_Complex_(Mobile,_Alabama)" }
    ]
  },
  {
    name: "Spring Hill / University Trail", pdfPage: 4,
    summary: "Spring Hill neighborhoods, Langan Park area, university campus and nearby gardens.",
    streets: ["Dauphin Street west of I-65", "Edgefield and Spring Bank", "McGregor Avenue, Old Shell Road and Tuthill Lane", "Spring Hill Avenue, Museum Drive, Pat Ryan Drive and Gaillard Drive", "University Boulevard, USA Drive South, USA Circle and Stadium Boulevard", "Old Shell Road, Schwaemmle Drive, Wilkinson, Byrnes and Wimbledon", "Warwick, Pinebrook, McGregor Avenue, Michael Boulevard and Weatherford"],
    landmarks: [
      { name: "Spring Hill College", lat: 30.69208, lng: -88.13758, source: "https://mapcarta.com/W360933463" },
      { name: "Mobile Botanical Gardens", lat: 30.703657, lng: -88.1608, source: "https://tools.bgci.org/garden.php?ftrBGCImem=&ftrCountry=US&ftrKeyword=&id=4295" },
      { name: "Langan Ball Park", lat: 30.704, lng: -88.153, source: "https://poiexplorer.com/north-america/united-states/alabama/mobile-county/mobile/recreation" }
    ]
  },
  {
    name: "Sky Ranch / Cottage Hill Trail", pdfPage: 5,
    summary: "Residential landscapes along Azalea Road, Cottage Hill and the Sky Ranch area.",
    streets: ["Government Boulevard near Heron Lakes", "Pace Parkway and Hillcrest Lane loop", "Cottage Hill Avenue and Mountain Drive", "Skyland Circle East and North", "Azalea Road and Japonica Lane", "Marchfield Drive loop, Japonica Lane and Cottage Hill Road", "Wildwood, Hillcrest Lane West and Azalea Road to Government Boulevard"],
    landmarks: [
      { name: "Heron Lakes Country Club", lat: 30.6430582, lng: -88.1284691, source: "https://www.anyplaceamerica.com/directory/al/mobile-county-01097/locales/heron-lakes-country-club-2579725/" },
      { name: "Environmental Studies Center (nearby, off route)", lat: 30.6126588, lng: -88.1764165, source: "https://www.latlong.net/poi/environmental-studies-center-59263" }
    ]
  }
];
