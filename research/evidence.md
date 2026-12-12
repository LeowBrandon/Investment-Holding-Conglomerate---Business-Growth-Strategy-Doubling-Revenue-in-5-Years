# Evidence Register (Verified Primary Filings + Public Datasets)

Independent study • Updated 12 December 2026 • MYR

This register preserves the original repository’s six public secondary checks (**E1–E6**, reproducible via [`verify.py`](verify.py)) and resolves the original study’s data boundary by adding six newly verified primary issuer filings and 2025–2026 corporate disclosures (**E7–E12**).

---

## Original Public Secondary Sources (Preserved & Audited)

### E1 · Issuer Crosswalk and Older Historical Results (Authority: 72%)
- [Issuer crosswalk](https://github.com/yejui626/ai-news-agent/blob/c85af746ef80475f38fc7a2ceb3219ab27cbad5f/bursa_companies.jsonl) matches Malayan United Industries Berhad to `MUIIND`, stock code `3891`.
- [KLSE historical extract](https://github.com/kj-lai/klse-stock/blob/08b6bf91f949f72d59b90c25e74d161cb7285978/result_2021-07-10/klse_02_10yr_data.csv) records FY2018–FY2020 revenue declining from RM406m → RM392m → RM298m with consecutive net losses (−RM56m → −RM194m). Superseded for current planning by E7–E9.

### E2 · Legacy RM772m Stock-Screen Proxy — FORENSICALLY FLAGGED (Authority: 35%)
- [Stock screen](https://github.com/lyven81/data-analyst-portfolio/blob/98421dedfa2b313b6195f006697a08c7c6fef8a0/mcp/dataset/cheap-stocks-worth-exploring-cleaned-150.csv) (row `3891.KL`, committed 4 June 2026): `MktCap RM161,290,864 / PSR 0.209 ≈ RM771.73m`.
- **Forensic Resolution:** Cross-checking against E8 proves this ~RM772m TTM figure was heavily inflated by **Q1 FY2026 revenue of RM435.83m** caused by West Synergy’s one-off **RM424.4m Port Dickson data-centre land sale to Gamuda Bhd**. Compounding a one-off asset disposal distorted the legacy 2× target to RM1,544m. Replaced in MUI 2.0 by audited FY2025 recurring revenue (**RM490.18m**, E7).

### E3 · Malaysia Travel Corridor Demand (Authority: 92%)
- [Tourism Malaysia & Immigration Dept December 2024 table](https://github.com/hithereiamaliff/tourismmalaysia-opendata/blob/61cb82cbd42168e78ed1ce0989a76f894c352797/markdown/Arrivals/Tourist%20Arrivals%20Reports/2024/malaysia_tourist_arrivals_dec2024.md): **25,016,698** tourist arrivals in 2024 (+24.2% vs 20,141,846 in 2023), of which Singapore accounted for **9,099,727 (36.4%)**. Supports SEA urban hospitality (IHM Apex) and cross-border halal retail demand.

### E4 · Malaysia Hotel Supply & Occupancy Census (Authority: 84%)
- [Hotel inventory](https://github.com/Nicknificient/Malaysia-tourism-dashboard/blob/edb778eaccfdd5f65f470caf76fd7150eee3f35d/data/hotel_inventory.json) & [occupancy](https://github.com/Nicknificient/Malaysia-tourism-dashboard/blob/edb778eaccfdd5f65f470caf76fd7150eee3f35d/data/aor.json): **5,390 hotels / 349,580 rooms** nationally; Kuala Lumpur 479 hotels (138 avg rooms, 66.9% AOR), Selangor 54.8% AOR. Underpins IHM Apex’s Malaysia/SEA SAM (~539 qualifying independent properties in Malaysia alone).

### E5 · Reservation Cancellation & OTA Channel Concentration (Authority: 88%)
- [Hotel Booking Demand](https://doi.org/10.1016/j.dib.2018.11.126) (António, de Almeida & Nunes, 2019, via [TidyTuesday](https://github.com/rfordatascience/tidytuesday/tree/1927941675e2d2f65a19810dfccfc4f41f276ae3/data/2020/2020-02-11)): 119,390 bookings with **97,870 (82.0%)** through TA/TO agencies and **44,224 (37.0%)** cancellations. Justifies IHM Apex’s realized-revenue fee basis and AI direct-booking optimization.

### E6 · Malaysia Food Ingredient Retail Medians (Authority: 86%)
- [PriceCatcher 2023–25 Aggregate](https://github.com/Saadat499/malaysia-food-prices/blob/345fe9738a1e12972cb214234e7229836cdd9471/docs/basket_price_summary_2023_2025.csv): Standard chicken **RM8.99/kg**, rice **RM39.50/10kg**, grade C eggs **RM11.40/30**. Baselines commodity inflation stress tests for A&W Heritage Hub’s central Halal commissary.

---

## Newly Verified Primary Bursa Filings & 2025–2026 Corporate Disclosures

### E7 · Malayan United Industries Berhad Audited Annual Report FY2025 (Authority: 98%)
- Source: [MUIB Annual Report 2025 (published 31 Oct 2025)](https://www.muiglobal.com/wp-content/uploads/2025/10/Malayan-United-Industries-Berhad-Annual-Report-2025.pdf) & [Annual Report 2026](https://www.muiglobal.com/wp-content/uploads/2026/10/MUIB_Annual-Report-2026-full-book_compressed-1.pdf).
- Five-year audited consolidated revenue trajectory: **FY2021 RM180.71m → FY2022 RM339.28m → FY2023 RM482.99m → FY2024 RM440.33m → FY2025 RM490.18m**.
- Audited FY2025 segment external revenue: Fast-food Chain (A&W Malaysia, 89 outlets as at Jun 2025, expanded to 101 outlets per [MUI Food Operations](https://www.muiglobal.com/business-operations/food/)) **RM194.83m**; Property **RM170.06m**; Hotel **RM100.12m**; Retailing (Metrojaya, Mid Valley reopened Aug 2024) **RM16.15m**; Others **RM9.03m**.
- Audited FY2025 Net Loss Attributable to Owners: **−RM76.95m** (FY2024: −RM166.82m); Operating Cash Flow **+RM46.89m**; Finance Cost **RM101.67m**; Cash **RM153.93m**.

### E8 · MUI Berhad Q4 & Full-Year FY2026 Bursa Interim Financial Report (Authority: 97%)
- Source: [Bursa Malaysia Q4 FY2026 Condensed Consolidated Financial Statements (ended 30 June 2026, filed 27 Aug 2026)](https://newsfile.futunn.com/public/NN-PersistNoticeAttachment/7781/20260827/910_MYX_3699336_en-us_1.pdf).
- Full-Year FY2026 Consolidated Revenue: **RM732.61m** (`732,611` RM’000). Segment external breakdown (Note A7): Property **RM502.07m** (surged on RM424.4m Gamuda DC land sale & RM80.8m Antmed land sale), Fast-food Chain **RM154.01m**, Hotel **RM56.13m** (impacted by Corus KLCC sale & Corus Hyde Park renovation closure), Retailing **RM15.38m**, Others **RM7.81m** (less RM2.79m associates adjustment).
- Balance Sheet & Solvency (30 June 2026): Total Assets **RM2,249.92m** (PPE RM1,429.42m), Cash & Bank Balances **RM255.28m**, Total Liabilities **RM1,429.13m**, **Current Borrowings RM715.48m**, Annual Finance Costs **RM120.27m**, Net Loss Attributable to Owners **−RM153.50m** (Non-Controlling Interests earned **+RM78.96m** and received **RM84.70m** in dividends).
- Corporate Composition (Note A9): Incorporated **MUI Industrial Estates Sdn Bhd** (30 Jul 2025, 100% West Synergy); dissolved **Baker & Cook (Malaysia) Sdn Bhd** (7 Jan 2026).

### E9 · MUI Berhad Q1 FY2027 Quarterly Results (Authority: 96%)
- Source: [The Star MarketWatch / KLSE Screener MUIIND (3891) — Q1 FY2027 ended 30 Sep 2026, announced 26 Nov 2026](https://www.thestar.com.my/business/marketwatch/stocks?qcounter=MUIIND).
- Q1 FY2027 Revenue: **RM69.67m** (`69,671` RM’000, ~RM278.7m annualized prior to full Hyde & Seek London ramp); Net Loss Attributable to Owners **−RM49.10m** (PBT −RM50.82m). Confirms post-land-sale revenue cliff and urgent need for recurring asset-light services.

### E10 · Corus Hotel KLCC RM260m Disposal Circular & Asset-Light Pivot (Authority: 98%)
- Source: [MUI EGM Shareholders’ Circular (29 Oct 2025)](https://www.muiglobal.com/wp-content/uploads/2025/10/Malayan-United-Industries-Berhad-Circular-Proposed-Disposal-Bursa.pdf) & [Bernama / MUI Global News (25 Nov 2025)](https://www.muiglobal.com/mui-bhd-to-take-asset-light-strategy-with-corus-klcc-hotel-sale/).
- Approved disposal of 388-room Corus Hotel KLCC to Mah Sing Group Bhd for **RM260.0m cash** (property had 52.23% occupancy and RM196.97 ADR in FY25).
- Confirmed **>RM905m group debt** at **4.51%–11.75%** interest rates, **85% disposal of Network Foods International Ltd in FY2024 (~RM24m)**, **65.9% disposal of Pan Malaysia Holdings in Mar 2024 (RM36.73m)**, and Chairman Andrew Khoo’s explicit commitment to scale **Immersive Hospitality Management (IHM)** into Malaysia and Singapore.

### E11 · IHM £42M Hyde & Seek London Launch (Marriott Tribute Portfolio) (Authority: 95%)
- Source: [MUI Global / IHM Case Studies (Jun–Dec 2026)](https://www.muiglobal.com/immersive-hospitality-management-announces-42-million-redevelopment-of-corus-hotel-hyde-park/), [Accessible Hospitality (Jul 2026)](https://www.accessiblehospitality.com/industry-news/hyde-seek-london-hyde-park-a-tribute-portfolio-hotel-set-to-open-in-september-2026/), and [IHM Case Studies (Dec 2026)](https://immersivehospitalitymanagement.com/case-studies/).
- 309-room **Hyde & Seek, London Hyde Park** (formerly Corus Hotel Hyde Park) reopened September 2026 as a Marriott Tribute Portfolio hotel under IHM & Vertiq Hospitality Partners — exceeding opening-month budget. Burnham Beeches Hotel rebranded under IHM’s **IMERSO** lifestyle banner in March 2025.

### E12 · Tencent Cloud × MUI Group Cloud, Data & Agentic AI Collaboration (Authority: 96%)
- Source: [Tencent Cloud Newsroom (20 Nov 2026)](https://www.tencentcloud.com/dynamic/news-details/101632) & [FutureCIO (1 Dec 2026)](https://futurecio.tech/tencent-cloud-and-the-mui-group-to-explore-collaboration-on-digital-transformation-and-ai-adoption/).
- Announced at the 2026 Tencent Global Digital Ecosystem Summit (Shenzhen): strategic exploration of Tencent Cloud infrastructure, **WeData** (all-in-one intelligent data & ML platform), and **WorkBuddy** (enterprise AI agent workspace) across MUI’s property, hospitality, retail, and F&B divisions.
