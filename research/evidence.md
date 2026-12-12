# Evidence register

Independent study • 12 December 2026 • MYR

These are the public files actually inspected. Links point to pinned revisions. Run [verify.py](verify.py) with Python 3 to retrieve and check the rows without installing packages. The script tests transcription and arithmetic. A public copy can contain mistakes in its source data. A commit date is not a financial reporting date.

### E1 · Issuer and historical performance

[Issuer crosswalk](https://github.com/yejui626/ai-news-agent/blob/c85af746ef80475f38fc7a2ceb3219ab27cbad5f/bursa_companies.jsonl) matches Malayan United Industries Berhad to MUIIND, 3891. The study excludes standalone MUI Properties and other listed entities as separate starting bases.

[KLSE historical extract](https://github.com/kj-lai/klse-stock/blob/08b6bf91f949f72d59b90c25e74d161cb7285978/result_2021-07-10/klse_02_10yr_data.csv) • code 3891, columns after TTM, rows Year End, Revenue, NP, OCF and Shares. The [collector](https://github.com/kj-lai/klse-stock/tree/08b6bf91f949f72d59b90c25e74d161cb7285978) describes a Morningstar-based project. Interpret amounts as rounded RM millions consistent with local listing, 2,933m shares and EPS. FY20 NP of −194 / 2,933 ≈ −RM0.066 vs displayed −0.07. Periods are old and the source is secondary. No inference about current solvency.

### E2 · Provisional scale

[Stock screen](https://github.com/lyven81/data-analyst-portfolio/blob/98421dedfa2b313b6195f006697a08c7c6fef8a0/mcp/dataset/cheap-stocks-worth-exploring-cleaned-150.csv) • row MUIIND, 3891.KL, committed 4 June 2026. MktCap 161,290,864 / PSR 0.209 ≈ 771,726,622 assuming the same period, currency, perimeter and standard price-to-sales definition. EPS −0.01 and positive displayed ROE suggest possible mixed periods. The denominator, currency units and period cannot be independently confirmed. Rounded RM772m is a stress-test input only. No estimate of current net profit, debt capacity or financial guidance is implied.

### E3 · Travel corridor

[Tourism Malaysia and Immigration Department table, December 2024, public transcription](https://github.com/hithereiamaliff/tourismmalaysia-opendata/blob/61cb82cbd42168e78ed1ce0989a76f894c352797/markdown/Arrivals/Tourist%20Arrivals%20Reports/2024/malaysia_tourist_arrivals_dec2024.md) • January–December column, Singapore and Grand Total rows. 9,099,727 / 25,016,698 = 36.4%. Total in 2023 was 20,141,846. Tourist arrivals count trips, neither unique customers nor snack purchases. Exclude excursionists. Do not blend with visitor series.

### E4 · Hotel supply and occupancy

[Hotel inventory](https://github.com/Nicknificient/Malaysia-tourism-dashboard/blob/edb778eaccfdd5f65f470caf76fd7150eee3f35d/data/hotel_inventory.json) and [occupancy](https://github.com/Nicknificient/Malaysia-tourism-dashboard/blob/edb778eaccfdd5f65f470caf76fd7150eee3f35d/data/aor.json) from a [secondary tourism dashboard](https://github.com/Nicknificient/Malaysia-tourism-dashboard/tree/edb778eaccfdd5f65f470caf76fd7150eee3f35d) attributing Malaysian government and tourism sources. Sum 16 rows for 5,390 hotels and 349,580 rooms. KL 66,133 / 479 ≈ 138 rooms. Jan–Dec fields show KL 66.9%, Selangor 54.8%. Year absent in those two files. Use as orientation only, not current certified inventory. The dashboard’s annual arrivals series differs from E3 for 2024, so use only the explicitly identified tourist table for arrivals. Obtain current Tourism Malaysia accommodation survey and a deduplicated independent-owner list before setting quotas.

### E5 · Reservation risk

[Hotel booking demand](https://doi.org/10.1016/j.dib.2018.11.126), António, de Almeida & Nunes (2019), via [TidyTuesday data](https://github.com/rfordatascience/tidytuesday/tree/1927941675e2d2f65a19810dfccfc4f41f276ae3/data/2020/2020-02-11). Count 119,390 records, 97,870 in TA/TO and 44,224 cancellations. Two Portuguese hotels. Sample motivates measuring completed stays and net channel cost. Neither a Malaysian rate nor evidence of achievable uplift.

### E6 · Ingredient check

[PriceCatcher retail medians, 2023–25 aggregate](https://github.com/Saadat499/malaysia-food-prices/blob/345fe9738a1e12972cb214234e7229836cdd9471/docs/basket_price_summary_2023_2025.csv) • [method and limitations](https://github.com/Saadat499/malaysia-food-prices/tree/345fe9738a1e12972cb214234e7229836cdd9471). Codes 1, 904 and 1111. Standard chicken RM8.99/kg, selected rice RM39.50/10kg, grade C eggs RM11.40/30. Extreme values exist, hence medians. No wholesale quotes, cooking yield, labour, certification or full nutrition cost implied.

### Verification still required

The brief supplies MUI's four activities, international reach and asset-light direction. The network denied access to issuer/financial portals. No recent filing was available in the checkout. Brand examples, potential counterparties, strategic analogies and diligence targets are hypotheses, with no representation of current ownership or mandate. No interviews, paid trials or vendor quotes have occurred.

Before the committee relies on the study, finance should retrieve the latest audited annual report and subsequent quarterly filings for 3891 from [Bursa Malaysia](https://www.bursamalaysia.com/market_information/announcements/company_announcement) and cross-check the [issuer results series](https://www.klsescreener.com/v2/stocks/view/3891/malayan-united-industries-berhad). Reconcile continuing external sales to segment disclosures, associates, changes of control, FX and disposals. Review the chairman’s statement, MD&A, subsequent events and capex commitments. Verify current rights to the named brands and the existing pipeline. Document filing dates and note numbers, then replace the baseline and refresh all scenarios. These are verification destinations, not sources claimed as read.
