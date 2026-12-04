# India HS 293399 Export Business Model

A GitHub Pages prototype for the Trade Analytics individual assignment.

## Files
- `index.html` — six-step export model interface: product/code, India edge, market choice, how much, money/risk, access.
- `style.css` — responsive styling.
- `script.js` — live market scorecard and financial calculations.
- `market_data.json` — source data and calculated market-screening fields.

## Publish using GitHub Pages

1. Sign in to GitHub and click **New repository**.
2. Name it `hs293399-india-export-model` (Public is simplest for assignment access).
3. Create the repository.
4. Click **Add file → Upload files**.
5. Upload `index.html`, `style.css`, `script.js`, and `market_data.json` from this folder. Also upload this README.
6. Click **Commit changes**.
7. Open **Settings → Pages**.
8. Under **Build and deployment**, choose **Deploy from a branch**.
9. Select branch `main` and folder `/ (root)`, then click **Save**.
10. Wait for the Pages deployment. GitHub will show a public URL similar to:
   `https://YOUR-USERNAME.github.io/hs293399-india-export-model/`
11. Open the URL in an incognito/private browser window and test every control.
12. Paste the working URL into Slide 4 of the PowerPoint before submission.

## What recalculates live
- Four market scorecard weights; weights normalise automatically to 100%.
- Weekly production/export capacity and operating weeks.
- Selling price per kg, variable cost per kg and annual fixed costs.
- Target share of Ireland's 2025 HS 293399 import value.
- Selected market, volume, revenue, operating profit, break-even and worst-case profit.

## Model formulas
- Bottom-up capacity = weekly kg × operating weeks.
- Top-down target revenue = destination imports × target market share.
- Top-down target volume = target revenue ÷ assumed selling price.
- Planned volume = minimum of bottom-up capacity and top-down target volume.
- Revenue = planned volume × selling price.
- Operating profit = volume × (price − variable cost) − fixed costs.
- Break-even volume = fixed costs ÷ (price − variable cost).
- Stress A = price reduced by 10%, volume and cost unchanged.
- Stress B = volume reduced by 25%, variable cost increased by 10%.

## Evidence and limitations
Trade Map values are from the user's uploaded 2025 HS 293399 extracts. Market share is calculated as India-reported exports to a destination divided by destination-reported imports; this is a proxy and may differ from mirror-reported shares. The five-market score is an ordinal weighted screen, not a forecast.

The financial inputs (400 kg/week, 40 operating weeks, $150/kg price, $105/kg variable cost, $500,000 fixed costs, 0.25% target market share) are explicitly illustrative because no company- or molecule-specific data was supplied. They must not be represented as observed company costs or actual API quotations.

HS 293399 is a six-digit aggregate and is not synonymous with APIs alone. It contains multiple chemical compounds and the customs classification must be refined to the importing market's CN/TARIC or national tariff line before a shipment. The EU tariff entry shown in the accompanying slide is indicative for CN 29339980, not a definitive classification for every good under HS 293399.

The MacMap NTM count was not retrievable; the prototype identifies three material EU API compliance requirements but does not claim these are the exhaustive NTM count. Verify exact product, origin, destination, current tariff and regulatory obligations with official customs/regulatory sources before commercial execution.

## RCA calculation
RCA = (India HS 293399 exports / India's total merchandise exports) ÷ (world HS 293399 exports / world total merchandise exports).
Inputs: USD 1,242.371m / USD 445,278m, divided by USD 28,368.660m / USD 26,386,782.360m = approximately 2.60. HS-specific trade data: uploaded ITC Trade Map; total merchandise export denominators: World Bank WDI indicator TX.VAL.MRCH.CD.WT (provider: WTO), 2025.
