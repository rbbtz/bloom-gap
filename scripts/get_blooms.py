"""Count flowering records by week for each plant, from iNaturalist.

Uses research grade sightings (checked by the community, not planted in a garden) within 100 km of
Prospect Park, where someone marked the photo as showing flowers. Asks slowly, as iNaturalist requests.

Usage: python3 scripts/get_blooms.py
"""
import datetime
import json
import pathlib
import time
import urllib.parse
import urllib.request

API = "https://api.inaturalist.org/v1/"
OUT = pathlib.Path(__file__).resolve().parent.parent / "data" / "blooms.js"
AREA = {"lat": 40.66, "lng": -73.97, "radius": 100}
NEW_YORK_STATE = 48
PLANTS = [
    "Salix discolor", "Acer rubrum", "Lindera benzoin", "Sanguinaria canadensis", "Amelanchier canadensis", "Cercis canadensis",
    "Aquilegia canadensis", "Geranium maculatum", "Zizia aurea", "Penstemon digitalis", "Asclepias tuberosa", "Asclepias syriaca",
    "Asclepias incarnata", "Monarda fistulosa", "Monarda didyma", "Pycnanthemum muticum", "Echinacea purpurea", "Rudbeckia hirta",
    "Cephalanthus occidentalis", "Clethra alnifolia", "Eutrochium purpureum", "Eupatorium perfoliatum", "Lobelia cardinalis", "Lobelia siphilitica",
    "Vernonia noveboracensis", "Helianthus divaricatus", "Solidago caesia", "Solidago sempervirens", "Solidago rugosa",
    "Symphyotrichum novae-angliae", "Symphyotrichum cordifolium", "Symphyotrichum laeve", "Hamamelis virginiana",
]


def get(path, **params):
    request = urllib.request.Request(f"{API}{path}?{urllib.parse.urlencode(params)}", headers={"User-Agent": "bloom-gap portfolio project"})
    with urllib.request.urlopen(request, timeout=60) as response:
        time.sleep(1.1)
        return json.load(response)


def main():
    plants = []
    for name in PLANTS:
        taxon = next(t for t in get("taxa", q=name, rank="species", per_page=5)["results"] if t["name"] == name)
        detail = get(f"taxa/{taxon['id']}", preferred_place_id=NEW_YORK_STATE)["results"][0]
        status = (detail.get("preferred_establishment_means") or (detail.get("establishment_means") or {}).get("establishment_means") or "unknown")
        weeks = get("observations/histogram", taxon_id=taxon["id"], quality_grade="research", term_id=12, term_value_id=13,
                    date_field="observed", interval="week_of_year", **AREA)["results"]["week_of_year"]
        counts = [weeks.get(str(w), 0) for w in range(1, 54)]
        plants.append({"id": taxon["id"], "name": detail.get("preferred_common_name", name), "latin": name, "status": status, "weeks": counts})
        print(f"{name:32} {status:10} {sum(counts):5}", flush=True)
    today = datetime.date.today().isoformat()
    OUT.write_text("/* Written by scripts/get_blooms.py from iNaturalist. */\n(function (root) {\n  const BLOOMS = "
                   + json.dumps({"fetched": today, "plants": plants}, ensure_ascii=False)
                   + ";\n  if (typeof module !== 'undefined' && module.exports) module.exports = BLOOMS;\n  root.BLOOMS = BLOOMS;\n"
                   "})(typeof globalThis !== 'undefined' ? globalThis : this);\n", encoding="utf-8")


if __name__ == "__main__":
    main()
