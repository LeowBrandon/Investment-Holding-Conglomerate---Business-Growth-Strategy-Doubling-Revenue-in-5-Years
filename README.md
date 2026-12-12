# MUI Growth Lab

**Can Malayan United Industries double revenue in five years and still earn an acceptable return?**

[Download the interactive prototype](https://github.com/LeowBrandon/Investment-Holding-Conglomerate---Business-Growth-Strategy-Doubling-Revenue-in-5-Years/raw/refs/heads/main/Growth-Lab.html) · [Read the 10-page memo](Proposal.pdf) · [Browse the proposal](Proposal.md) · [Inspect the evidence](research/evidence.md) · [See screenshots](screenshots/)

## About

An independent investment study of MUI Group's move toward asset-light operations. The prototype lets an investment committee test three new businesses, change the terms customers would sign, and compare the resulting revenue, operating profit, funding requirement and cash returns. The commercial decision is whether to commit money to a pilot, a limited rollout or neither.

**My recommendation is a conditional RM1.2m pilot ceiling.** Test the hotel desk first. Wait for binding purchase commitments on snacks and client-funded facilities for meals. On standard terms only the desk earns a positive base-case NPV. Even a scenario that doubles revenue can destroy value.

> **Research boundary** — The RM772m baseline is a rounded illustration from a secondary stock screen. It is not MUI’s audited turnover. Network access to recent issuer filings was unavailable. The project brief supplies the strategic direction. The latest segment mix, ongoing initiatives, business rights and overlap with the proposed ventures require confirmation. Treat every commercial forecast as a hypothesis. Start with the [evidence register](research/evidence.md) before relying on a number.

![Portfolio screen showing a five-year revenue bridge, Year 5 KPIs and scenario controls](screenshots/portfolio.png)

## Run it in under a minute

1. Download [Growth-Lab.html](Growth-Lab.html) using **Download raw file** on GitHub. Save it as HTML, then open the saved file in a modern browser. GitHub's code viewer displays the source.
2. The single file contains the model, interface, styles and original skyline illustration. Calculations, charts and CSV downloads work offline. Its links to the memo and evidence open GitHub.
3. Alternatively, download and extract the repository ZIP and open `index.html`. Keep the adjacent folders in place. This version links to the local PDF and evidence files.
4. For local development, run `python3 -m http.server 4173 --bind 127.0.0.1` from the project root and visit `http://127.0.0.1:4173/`. Stop the server with Ctrl+C.

No build, registration, API key, database or network call is needed to run the model. Changes exist in the current tab only. **Export CSV before reloading.** The file records a scenario and its calculations. There is no import facility.

## The investment choices

| Order | Venture and payer | What is different | Pilot ceiling | Y5 sales | Y5 profit | 5Y NPV |
|---|---|---|---:|---:|---:|---:|
| 1 | Corus Revenue Desk · independent owners | Outsource commercial operations while keeping the hotel brand and property | 0.40 | 47.83 | 9.91 | +0.62 |
| 2 | Pantry Editions · chains and distributors | Reserve private-label production with deposits and common packaging | 0.35 | 126.00 | 8.68 | −6.91 |
| 3 | Shift Kitchens · industrial employers | Sell roster-linked meals at client-equipped sites with guaranteed minimums | 0.45 | 180.00 | 7.60 | −7.86 |

Amounts in RM millions on standard base terms. Pilot ceilings are included in the respective RM4m, RM5m and RM6m launch budgets. Y5 profit is incremental operating profit before depreciation, finance and tax. The numbers exclude any estimate of existing business profit.

## Guided demonstration

### 1. Portfolio — identify what would have to be true

The portfolio opens on **Base**. At the top, Year 5 revenue combines the retained core and three ventures. New annual revenue counts the ventures alone. The gap compares group revenue with twice the starting figure. Venture profit subtracts direct costs and central overhead. The remaining gap turns into a surplus above the target.

- Enter audited continuing external sales in **Starting revenue** in RM millions. Enter 800 for RM800m. Commit with Enter or leave the field. The accepted range is 1–9,999. The target automatically becomes twice this value.
- Select **Chart** for stacked annual sales. The dark base is the retained group, green is Pantry, gold is Kitchens and lavender is Corus fees. The dashed line is the doubling target. Switch to **Table** for component values through Y5. The chart rounds total labels to whole millions.
- Read the summary under the chart for group CAGR, peak new funding and five-year venture NPV. The table below compares each venture. Select its name to inspect its operating assumptions.
- Choose a preset to reset the venture terms and multipliers while retaining the entered baseline. **Reset all** also restores RM772m. Manual changes can leave all presets unselected.

| Standard preset | Core annual growth | Venture volume | Variable cost shift | Y5 group revenue | Peak funding | 5Y NPV |
|---|---:|---:|---:|---:|---:|---:|
| Downside | 1% | 60% | +3 pp | 1,023.68 | 72.80 | −55.22 |
| Base | 4% | 100% | 0 pp | 1,293.09 | 29.50 | −14.16 |
| Stretch | 5% | 170% | 0 pp | 1,586.80 | 39.65 | −13.56 |

The base produces 10.87% compound growth against 14.87% required. It adds RM167.26m from the core and RM353.83m from new ventures. Together these leave a RM250.91m gap. Only the stretch case above clears the illustrative RM1,544m threshold.

### 2. Scenario builder — separate volume from contract quality

**Try this comparison.** Select Stretch, export a CSV and then enable **Improved contract terms**. Revenue stays at RM1,586.80m. The five-year NPV changes from −RM13.56m to +RM27.61m. Peak funding falls from RM39.65m to RM25.10m. Export again. Compare the working capital and cash flow rows across the files.

![Stretch case after improving contract terms](screenshots/stretch.png)

| Control | Effect and interpretation |
|---|---|
| Core annual growth | −5% to +12%, compounded on existing revenue only. Does not change venture NPV. |
| Venture volume vs plan | 25% to 200% of each annual active-unit ramp. A portfolio setting of 80% and a venture setting of 50% produce 40% of plan for that venture. |
| Variable cost change | −5 to +8 percentage points applied to every venture's cost ratio. A shift of +3 changes a cost ratio of 82% to 85%. |
| Improved contract terms | Applies −2 pp and changes net funding days to 15 for Pantry, 8 for Kitchens and 15 for Corus. Turning it off sets the cost adjustment to zero and days to 45, 25 and 30. It does not restore earlier manual edits. |
| Reset all | Resets model assumptions, including the baseline and individual deal inputs. The pilot checklist remains independent. |

Changing cost or funding days after activating improved terms can leave only part of that package in force. The checkmark indicates the exact combination. The model deliberately exposes both levers. Growth can accelerate cash consumption when customers pay late.

### 3. Ventures — inspect one contract

![Corus case with fee, volume, funding days and annual cash table](screenshots/venture.png)

Open **Ventures** and switch among the three cases. Each screen shows who pays, which team would deliver the service, the assumed staffing ramp, the main commercial risk and a pilot condition.

- Adjust **Volume multiplier** between 0% and 200%. Zero excludes the entire venture at inception, including launch and fixed costs. A small positive setting keeps fixed commitments and can be worse than exclusion.
- Adjust **Unit price** for packs or meals. Corus uses a percentage of eligible room receipts. Prices move variable costs proportionally. Use the portfolio cost control to stress changes in gross margin.
- Change **Net funding days** to model receivables and stock net of trade credit and deposits. It is a sales-equivalent proxy, not simply the customer invoice term.
- Read the annual cash bridge from left to right. Operating profit is reduced by the change in net working capital. Cumulative cash starts with negative launch expenditure at Y0. Payback is the first year cumulative cash reaches zero and remains non-negative through Y5.
- Return to Portfolio to see the group effect. Switching views preserves assumptions. The URL identifies the view or venture only. Sharing a URL does not transfer edited inputs.

**A useful challenge:** With base settings, reduce the hotel fee from 5% to 4%. Standalone NPV moves from +RM0.62m to −RM5.73m. An owner may accept a lower price, but the economics then require a different cost structure.

### 4. Execution — decide whether to release capital

![Pilot checklist and capital release milestones](screenshots/execution.png)

Use each checklist during the commercial review. Two checked boxes move a venture to **Ready for committee review**. This status is a manual reminder. It neither authorises funding nor changes the revenue forecast. Evidence should include signed orders, matched hotel performance, labour time sheets and actual collection dates. Checkboxes survive navigation within the current page and clear on reload.

The schedule assigns the baseline and brand-rights checks to finance and legal, field tests to operating leaders, and capital releases to the investment committee. The [proposal](Proposal.md) gives numerical thresholds, refusal conditions and downside controls.

### 5. Research and mobile use

Research explains the starting proxy, revenue recognition, return calculation and scenario boundaries. Follow the links to the memo and source register. The interface adapts to narrow screens, placing scenario inputs beneath the outlook. Swipe individual wide tables horizontally to reveal the remaining columns.

<details>
<summary>View the mobile portfolio screenshot</summary>

<img src="screenshots/mobile.png" width="360" alt="Mobile view of the scenario builder and revenue outlook">

</details>

## How the forecast works

The [model](model.js) uses plain JavaScript. All price inputs are in ringgit except the hotel fee, which is a fraction in the model and a percentage on screen. Calculations retain precision until display. Annual counts are average active equivalents after churn. A deal running six months contributes half a year.

| Driver | Pantry | Kitchens | Corus |
|---|---|---|---|
| Active equivalents, Y1–5 | 2, 6, 12, 20, 28 | 3, 12, 28, 50, 75 | 6, 20, 45, 80, 120 |
| Sales per equivalent | 750,000 packs × RM6 | 800 meals × 250 days × RM12 | 140 rooms × 365 days × 65% × RM240 × 5% |
| Variable cost | 82% | 88% | 50% |
| Fixed budgets, RM m | 2.5, 5, 8, 11, 14 | 2, 4.2, 7, 10, 14 | 2.8, 5, 8, 11, 14 |
| Launch cash, RM m | 5 | 6 | 4 |
| Net funding days | 45 | 25 | 30 |

~~~text
Core revenue(t) = starting revenue × (1 + core growth)^t
Active units(t) = planned count × portfolio multiplier × venture multiplier
Venture sales(t) = active units × annual unit sales in RM / 1,000,000
Operating profit(t) = sales × (1 − variable ratio − cost shift) − fixed support
Net WC(t) = sales(t) × net funding days / 365
Venture cash(t) = operating profit(t) − [net WC(t) − net WC(t−1)]
NPV = −launch cash + sum of venture cash(t) / 1.12^t for t = 1…5
Peak funding = largest cumulative cash deficit including Y0
Cash ROI = cumulative Y5 cash after launch / peak funding
Required new sales = twice starting revenue − core revenue(5)
~~~

When active units exceed the plan, fixed support scales in proportion to the excess. Below plan, fixed costs remain committed. Portfolio peak funding uses combined annual cash flows. It may differ from the sum of standalone peaks.

**Accounting assumptions.** Only earned hotel fees enter revenue. Gross pack and meal sales require principal status and control of delivery. Agent treatment would require changing the revenue and cost model. Eliminate internal purchases and deduct any displaced sales before approving the ramp. No terminal value, working capital recovery, interest, taxes, major replacement capex or intra-year cash peaks are modelled. This is a pre-tax investment screen with a 12% assumed hurdle.

## Export and review

**Export CSV** works from every screen. The first block gives baseline, growth, volume, cost shift, target, NPV and peak funding. The second gives annual consolidated sales, venture profit and cash from Y0 to Y5. Each following block records deal inputs, return metrics and detailed Y1–Y5 cash flows. A hotel fee of 0.05 in the file means 5%. Values are rounded to six decimals. An excluded venture has a blank ROI. The export does not include the pilot checklist or automatically update when assumptions change.

## Project structure and validation

| File | Purpose |
|---|---|
| [Proposal.md](Proposal.md) and [Proposal.pdf](Proposal.pdf) | Editable investment paper and print edition |
| [research/evidence.md](research/evidence.md) | Pinned public data, data-quality warnings, verification tasks |
| [research/verify.py](research/verify.py) | Reads public datasets and checks the quoted rows and arithmetic |
| [index.html](index.html), [style.css](style.css), [app.js](app.js) | Navigation, responsive layout, inline SVG chart, controls, CSV |
| [model.js](model.js) | Scenario presets, three venture ramps, profit, NPV and cash logic |
| [Growth-Lab.html](Growth-Lab.html) | Generated single-file edition for offline scenario analysis |
| [screenshots](screenshots/) | Actual Chromium captures of desktop and mobile workflows |
| [ABOUT.md](ABOUT.md) | Repository description, topics and administrator command |

From the project root, use Node.js 18+ for the financial tests and Python 3.10+ for utilities. PDF and browser tooling use Pandoc, Python Playwright and Chromium. They are optional for users of the prototype.

~~~sh
node --test tests/model.test.js
python3 research/verify.py
python3 tests/report.py
python3 tests/bundle.py
python3 tests/screens.py
~~~

The research check needs access to raw.githubusercontent.com. The report script converts Markdown to HTML and prints the illustrated A4 memo. Regenerate the standalone bundle after changing source files. The browser tests start a temporary loopback server, compare exported numbers, test exclusion and navigation, capture five screenshots, check document width at 320, 390, 768 and 1024 pixels, and smoke-test the standalone edition. The financial suite checks physical unit conversion, discounted cash, support scaling, disabled projects and fee sensitivity.

**Performance and privacy.** All model operations cover just three ventures over five years. Input changes recalculate locally without remote requests. The application uses standard browser APIs, system fonts and one compressed illustration. No analytics, customer data or server-side storage is involved.

Independent educational analysis. No affiliation with MUI Group is implied.
