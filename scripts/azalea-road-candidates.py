"""Read-only GIS extraction for the Sky Ranch/Cottage Hill pilot.

Outputs contemporary street-centerline candidates, never a historical route.
No authentication or service edits. Uses Python standard library only.
"""
import json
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

def main():
    out = pathlib.Path("azalea-gis-output")
    out.mkdir(exist_ok=True)
    candidates = []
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
    print(json.dumps(report, indent=2))
    if not candidates:
        raise RuntimeError("No matched centerlines; inspect source and field names")

if __name__ == "__main__":
    main()
