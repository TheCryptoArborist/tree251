"""Read-only GIS extraction for the Sky Ranch/Cottage Hill pilot.

Outputs contemporary street-centerline candidates, never a historical route.
No authentication or service edits. Uses Python standard library only.
"""
import json
import math
import heapq
import pathlib
import re
import urllib.parse
import urllib.request

BASE = "https://services3.arcgis.com/AcvBA1fcgucsFQvO/ArcGIS/rest/services/Road_Centerlines/FeatureServer/0/query"
# Deliberately generous study envelope, not a route boundary (WGS84).
ENVELOPE = "-88.19,30.61,-88.10,30.68"
NAMES = {
    "government": r"government (blvd|boulevard)",
    "pace": r"pace (pkwy|parkway)",
    "hillcrest-east": r"hillcrest (ln|lane)",
    "cottage-hill-avenue": r"cottage hill (ave|avenue)",
    "mountain": r"mountain (dr|drive)",
    "skyland-east": r"skyland (cir|circle) (e|east)",
    "skyland-north": r"skyland (cir|circle) (n|north)",
    "azalea": r"azalea (rd|road)",
    "japonica": r"japonica (ln|lane)",
    "marchfield-west": r"marchfield (dr|drive) (w|west)",
    "marchfield-east": r"marchfield (dr|drive) (e|east)",
    "cottage-hill-road": r"cottage hill (rd|road)",
    "wildwood": r"wildwood (dr|drive)",
    "hillcrest-west": r"hillcrest (ln|lane) (w|west)",
}
ALIASES = {"hillcrest-east": r"hillcrest (ln|lane) (e|east)"}

def fetch(offset):
    params = {
        "where": "1=1", "geometry": ENVELOPE, "geometryType": "esriGeometryEnvelope",
        "inSR": "4326", "spatialRel": "esriSpatialRelIntersects",
        "outFields": "objectid,name,previous_name", "returnGeometry": "true",
        "outSR": "4326", "f": "geojson", "orderByFields": "objectid ASC",
        "resultOffset": str(offset), "resultRecordCount": "500",
    }
    req = urllib.request.Request(BASE + "?" + urllib.parse.urlencode(params),
                                 headers={"User-Agent": "Tree251 historical GIS research/1.0"})
    with urllib.request.urlopen(req, timeout=60) as response:
        data = json.load(response)
    if data.get("type") != "FeatureCollection" or "error" in data:
        raise RuntimeError(f"Unexpected GIS response: {str(data)[:500]}")
    return data["features"]

def normalize(value):
    return " ".join(re.sub(r"[^a-z0-9 ]", " ", str(value or "").lower()).split())

# Signed IDs record the historical interpretation and line direction.
# They were inspected against the 2020 brochure and the successful GIS
# extraction (Actions run 46819287645). Repeated IDs are intentional.
SECTIONS = [
    ("east-and-skyland", [12312,12311,-12210,-12313,12490,12488,12476,12200,12204,12210,12211,12308,12309,-12214,-12307,12306,-12206,-14386,-12203,12297,12568,12567]),
    ("marchfield-west", [14380,14381]),
    ("marchfield-east", [-14382,-14383,-12580]),
    ("west-and-finish", [12563,12561,12560,12559,12558,-12293,-12463,-12462,-12461,-13275,-11669,-11668,-11667,-11665,-11672,-11671,12281,-12285,12469,12470,12287,12203,14386,12206,12208,12304,12305,12343,12301]),
]
MARCHFIELD_BOUNDS = (-88.151,30.6435,-88.143,30.649)

def distance(a, b):
    dx = math.radians(b[0]-a[0])*math.cos(math.radians((a[1]+b[1])/2))
    dy = math.radians(b[1]-a[1])
    return 6371000*math.hypot(dx,dy)

def in_marchfield(feature):
    geom = feature.get("geometry") or {}
    lines = [geom.get("coordinates", [])] if geom.get("type") == "LineString" else geom.get("coordinates", []) if geom.get("type") == "MultiLineString" else []
    w,s,e,n = MARCHFIELD_BOUNDS
    return any(w <= p[0] <= e and s <= p[1] <= n for line in lines for p in line)

def section_review(candidates):
    indexed = {f["properties"]["objectid"]:f for f in candidates}
    sections = []
    for label, ids in SECTIONS:
        points = []
        max_gap = 0
        for sid in ids:
            geom = indexed[abs(sid)]["geometry"]
            if geom["type"] != "LineString":
                raise RuntimeError(f"Review required: changed geometry for {sid}")
            line = geom["coordinates"]
            if sid < 0:
                line = line[::-1]
            if points:
                gap = distance(points[-1],line[0])
                max_gap = max(max_gap,gap)
                if gap > 0.5:
                    raise RuntimeError(f"Review required: disconnected segment {sid}: {gap:.2f} m")
                points.extend(line[1:])
            else:
                points.extend(line)
        sections.append({"type":"Feature","properties":{"section":label,"source_objectids":ids,"max_endpoint_gap_m":round(max_gap,3),"status":"draft historical interpretation; not for navigation"},"geometry":{"type":"LineString","coordinates":points}})
    return sections

def node(point):
    return tuple(round(v,6) for v in point[:2])

def connector_candidates(sections, neighborhood):
    # Graph over source endpoints only. No straight-line gap filling.
    # Shortest paths are suggestions, NOT historical route approval.
    graph = {}
    for f in neighborhood:
        p=f["properties"]
        name=normalize(p.get("name"))
        previous=normalize(p.get("previous_name"))
        if name and not any(word in name or word in previous for word in ("marchfield","japonica")):
            continue
        geom=f.get("geometry") or {}
        if geom.get("type")!="LineString":
            continue
        line=geom["coordinates"]
        a,b=node(line[0]),node(line[-1])
        weight=sum(distance(x,y) for x,y in zip(line,line[1:]))
        oid=p["objectid"]
        graph.setdefault(a,[]).append((b,weight,oid))
        graph.setdefault(b,[]).append((a,weight,-oid))
    reports=[]
    for left,right in zip(sections,sections[1:]):
        start=node(left["geometry"]["coordinates"][-1])
        end=node(right["geometry"]["coordinates"][0])
        queue=[(0.0,start,[])]
        best={}
        path=None
        while queue:
            cost,at,ids=heapq.heappop(queue)
            if at in best:
                continue
            best[at]=cost
            if at==end:
                path=ids
                break
            for nxt,weight,oid in graph.get(at,[]):
                if nxt not in best:
                    heapq.heappush(queue,(cost+weight,nxt,ids+[oid]))
        reports.append({"from":left["properties"]["section"],"to":right["properties"]["section"],"candidate_signed_objectids":path,"status":"requires comparison with original arrows and road names; not approved" if path is not None else "unresolved"})
    return reports

def main():
    out = pathlib.Path("azalea-gis-output")
    out.mkdir(exist_ok=True)
    candidates = []
    neighborhood = []
    counts = {key: 0 for key in NAMES}
    seen = set()
    offset = 0
    while True:
        page = fetch(offset)
        if not page:
            break
        for feature in page:
            props = feature.get("properties", {})
            oid = props.get("objectid")
            if oid is None or oid in seen:
                raise RuntimeError("Missing or duplicate objectid; pagination cannot be trusted")
            seen.add(oid)
            name = normalize(props.get("name"))
            previous = normalize(props.get("previous_name"))
            matches = [key for key, pattern in NAMES.items()
                       if re.fullmatch(pattern, name) or re.fullmatch(pattern, previous)
                       or (key in ALIASES and re.fullmatch(ALIASES[key], name))]
            if in_marchfield(feature):
                neighborhood.append(feature)
            if not matches:
                continue
            geometry = feature.get("geometry") or {}
            if geometry.get("type") not in ("LineString", "MultiLineString"):
                raise RuntimeError(f"Unexpected line geometry for {oid}")
            props["candidate_street_ids"] = matches
            props["verification"] = "modern centerline candidate; not verified historical route"
            for match in matches:
                counts[match] += 1
            candidates.append(feature)
        offset += len(page)
        if len(page) < 500:
            break
        if offset > 20000:
            raise RuntimeError("Unexpected result size; inspect study extent")
    report = {
        "source": BASE, "historical_source": "https://keepmobilebeautiful.org/wp/wp-content/uploads/2020/01/AzaleaTrailMap-2020.pdf#page=5",
        "study_envelope": ENVELOPE, "scanned": len(seen), "candidate_features": len(candidates),
        "street_counts": counts, "unmatched": [name for name, count in counts.items() if not count],
        "warning": "Do not display as route. Verify exact intersections, directions, loops and source reuse before deriving geographic lines.",
    }
    (out / "candidate-centerlines.geojson").write_text(json.dumps({"type": "FeatureCollection", "features": candidates}), encoding="utf-8")
    (out / "report.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    sections = section_review(candidates)
    gaps = connector_candidates(sections, neighborhood)
    (out / "partial-route-review.geojson").write_text(json.dumps({"type":"FeatureCollection","features":sections}), encoding="utf-8")
    (out / "marchfield-neighborhood.geojson").write_text(json.dumps({"type":"FeatureCollection","features":neighborhood}), encoding="utf-8")
    review = {"sections":len(sections),"traversed_source_segments":sum(len(ids) for _,ids in SECTIONS),"unique_source_segments":len({abs(i) for _,ids in SECTIONS for i in ids}),"gaps":gaps,"warning":"Candidate geometry is incomplete and not for navigation. Check City GIS reuse terms and historical alignment before any public overlay."}
    (out / "route-review.json").write_text(json.dumps(review,indent=2),encoding="utf-8")
    # Explicit source-map review overrides the shortest-path suggestion:
    # enter the west Marchfield connector, exit the east connector, then
    # retrace the short westbound Japonica segment as the arrows require.
    reviewed_gaps = [[12566,12565,12202,12578],[-12579],[12576,-12201,12565,12564]]
    route_ids = []
    for i, (_, ids) in enumerate(SECTIONS):
        route_ids.extend(ids)
        if i < len(reviewed_gaps):
            route_ids.extend(reviewed_gaps[i])
    all_candidates = {f["properties"]["objectid"]:f for f in candidates+neighborhood}
    points = []
    max_gap = 0.0
    for sid in route_ids:
        geom = all_candidates[abs(sid)]["geometry"]
        if geom["type"] != "LineString":
            raise RuntimeError(f"Unexpected route geometry {sid}")
        line = geom["coordinates"]
        if sid < 0:
            line = line[::-1]
        if points:
            gap = distance(points[-1],line[0])
            max_gap = max(max_gap,gap)
            if gap > 0.001:
                raise RuntimeError(f"Draft route disconnected at {sid}: {gap:.3f} m")
            points.extend(line[1:])
        else:
            points.extend(line)
    validation = {"traversals":len(route_ids),"unique_segments":len(set(map(abs,route_ids))),"vertices":len(points),"max_gap_m":max_gap}
    feature = {"type":"Feature","properties":{"route_id":"sky-ranch-cottage-hill","edition":2020,"status":"draft historical reconstruction; not field verified; not for navigation","historical_source":report["historical_source"],"geometry_source":"City of Mobile GIS and Mobile County GIS","geometry_source_url":BASE.rsplit("/query",1)[0],"source_objectids":route_ids,"validation":validation},"geometry":{"type":"LineString","coordinates":points}}
    (out / "sky-ranch-cottage-hill-draft.geojson").write_text(json.dumps({"type":"FeatureCollection","features":[feature]},indent=2),encoding="utf-8")
    print(json.dumps(report, indent=2))
    print(json.dumps(review, indent=2))
    print(json.dumps(validation, indent=2))
    if not candidates:
        raise RuntimeError("No matched centerlines; inspect source and field names")

if __name__ == "__main__":
    main()
