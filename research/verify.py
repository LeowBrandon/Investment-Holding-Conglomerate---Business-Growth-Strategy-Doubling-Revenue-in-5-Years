"""Recompute the public observations in the memo from pinned, read-only sources."""
import csv
import io
import json
from urllib.request import urlopen


def fetch(path):
    with urlopen("https://raw.githubusercontent.com/" + path, timeout=60) as response:
        return response.read().decode("utf-8-sig")


issuer = fetch("yejui626/ai-news-agent/c85af746ef80475f38fc7a2ceb3219ab27cbad5f/bursa_companies.jsonl")
record = next(json.loads(line) for line in issuer.splitlines() if '"MUIIND"' in line)
assert record["stock_code"] == "3891" and record["company_long"] == "MALAYAN UNITED INDUSTRIES BERHAD"
print(record["company_long"], record["stock_code"])

history = fetch("kj-lai/klse-stock/08b6bf91f949f72d59b90c25e74d161cb7285978/result_2021-07-10/klse_02_10yr_data.csv")
data = {row[1]: row[3:6] for row in csv.reader(io.StringIO(history)) if row and row[0] == "3891"}
assert data["Year End"] == ["2020-06", "2019-06", "2018-06"]
assert data["Revenue"] == ["298", "392", "406"] and data["NP"] == ["-194", "-103", "-56"]
assert data["OCF"] == ["22", "32", "32"]
print("FY20–18 sales, NP, OCF", data["Revenue"], data["NP"], data["OCF"])

screen = fetch("lyven81/data-analyst-portfolio/98421dedfa2b313b6195f006697a08c7c6fef8a0/mcp/dataset/cheap-stocks-worth-exploring-cleaned-150.csv")
row = next(r for r in csv.DictReader(io.StringIO(screen)) if r["Ticker"] == "3891.KL")
assert row["Name"] == "MUIIND" and float(row["MktCap"]) == 161290864 and float(row["PSR"]) == .209
print("Illustrative sales proxy, RM m", float(row["MktCap"]) / float(row["PSR"]) / 1e6)

tourism = fetch("hithereiamaliff/tourismmalaysia-opendata/61cb82cbd42168e78ed1ce0989a76f894c352797/markdown/Arrivals/Tourist%20Arrivals%20Reports/2024/malaysia_tourist_arrivals_dec2024.md")
assert "25,016,698" in tourism and "9,099,727" in tourism and "20,141,846" in tourism
print("Singapore share of 2024 tourist arrivals", 9099727 / 25016698)

base = "Nicknificient/Malaysia-tourism-dashboard/edb778eaccfdd5f65f470caf76fd7150eee3f35d/data/"
stock = json.loads(fetch(base + "hotel_inventory.json"))
assert sum(i["Hotels"] for i in stock) == 5390 and sum(i["Rooms"] for i in stock) == 349580
kl = next(i for i in stock if i["State"] == "Kuala Lumpur")
assert kl["Hotels"] == 479 and kl["Rooms"] == 66133
rates = {i["State"]: i["AOR_Jan_Dec"] for i in json.loads(fetch(base + "aor.json"))}
assert rates["Kuala Lumpur"] == 66.9 and rates["Selangor"] == 54.8
print("KL rooms per hotel", kl["Rooms"]/kl["Hotels"], "KL occupancy", rates["Kuala Lumpur"])

bookings = fetch("rfordatascience/tidytuesday/1927941675e2d2f65a19810dfccfc4f41f276ae3/data/2020/2020-02-11/hotels.csv")
n = cancelled = agency = 0
for row in csv.DictReader(io.StringIO(bookings)):
    n += 1
    cancelled += int(row["is_canceled"])
    agency += row["distribution_channel"] == "TA/TO"
assert (n, cancelled, agency) == (119390, 44224, 97870)
print("Booking rows, cancellations, agency channel", n, cancelled, agency)

food = fetch("Saadat499/malaysia-food-prices/345fe9738a1e12972cb214234e7229836cdd9471/docs/basket_price_summary_2023_2025.csv")
prices = {r["item_code"]: float(r["median"]) for r in csv.DictReader(io.StringIO(food))}
assert [prices[i] for i in ("1","904","1111")] == [8.99,39.5,11.4]
print("Chicken + rice + egg (RM)", .18*prices["1"] + .1*prices["904"]/10 + prices["1111"]/30)
