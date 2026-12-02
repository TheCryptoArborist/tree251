# Mobile Azalea Trail — route reconstruction

## Sources
- City of Mobile GIS, October 6, 2008: https://www.cityofmobile.gov/pdf/Azalea_Trail_Tour_Routes_REV.pdf
- Keep Mobile Beautiful, 2020, PDF pages 3–5: https://keepmobilebeautiful.org/wp/wp-content/uploads/2020/01/AzaleaTrailMap-2020.pdf
- Modern City of Mobile and Mobile County road centerlines: https://services3.arcgis.com/AcvBA1fcgucsFQvO/ArcGIS/rest/services/Road_Centerlines/FeatureServer/0

The city map is a historical geographic reference; the later brochure is schematic. Do not georeference the schematic directly as though it were a survey. They are separate editions and should not be silently conflated.

## Pilot: Sky Ranch/Cottage Hill
Trace the 2020 arrows in sequence, beginning at Government Boulevard near Pace Parkway. Identify actual junctions before clipping centerlines. The northern loop uses Pace Parkway, Hillcrest Lane and Cottage Hill Avenue, returning to Pace Parkway. The southern loop uses Mountain Drive and Skyland Circle East/North, then Azalea Road. The western loop uses Japonica Lane, Marchfield Drive West/East, Cottage Hill Road, Wildwood Drive and Hillcrest Lane West. The finish is Azalea Road at Government Boulevard. Preserve repeated roads and directional segments. Check names, approach connections and loop entry/exit against the map; these descriptions are not navigation instructions.

## Workflow
1. Run the read-only candidate extraction (GitHub Actions or python3 scripts/azalea-road-candidates.py). Inspect report.json and candidate-centerlines.geojson. Unmatched or multiply matching road names require review. The study envelope is only a search filter. Candidate features include entire modern road segments and may extend beyond the historical route.
2. In QGIS, confirm the coordinate reference system (WGS84 GeoJSON), identify intersections, clip to documented junctions, select the correct parallel or repeated segments, and record evidence for each segment. Compare against the 2008 inset and 2020 arrows.
3. Record each route's edition, segment order, source page, review status, and any discrepancies or missing connections. Validate line continuity, actual road alignment, start/finish and loops before publication. Avoid automatically routing between guessed waypoints.
4. Confirm reuse terms with City GIS before publishing derived geometry. Field-check access, one-way streets and visible pink markings separately; distinguish present-day conditions from historical alignment.
5. Export approved WGS84 GeoJSON with source attribution and render it as a distinct historical overlay. Do not calculate or advertise driving mileage or directions until the geometry has passed review. Repeat for Trail One and Trail Two, including the Pat Ryan Drive spur.

The initial public-facing preview remains a landmark map with a text sequence and original source links. This workflow does not claim to have created historical road polylines. No production deployment or new paid service is authorized.
