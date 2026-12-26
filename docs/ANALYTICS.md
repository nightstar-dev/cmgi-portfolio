# Analytics architecture — evaluation and selected platform

## Data and automation architecture

```mermaid
flowchart LR
    SP["SharePoint lists"] --> BI["Power BI data acquisition and refresh"]
    PA["Power Automate workflows"] --> SP
    BI --> MODEL["Analytical model"]
    MODEL --> ATT["Attendance report — Power BI Desktop"]
    MODEL -. planned extension .-> GEO["Geographic reporting"]
    WEB["Web-generated dashboard prototype"] -. evaluated alternative .-> DEC["Power BI selected"]
```

SharePoint lists feed Power BI reporting directly. Power Automate forms the operational automation layer, while Power BI data acquisition and refresh update the analytical model. This architecture minimises manual extracts. The project owner reports automatic updates, fast refreshes and no refresh problems in ordinary use. Refresh frequency, durations and historical success rates are not independently benchmarked, and a report reflects its last successful model refresh.

## Architecture decision: Power BI Desktop

Two approaches were evaluated rather than committing to the first implementation.

| Consideration | Web-generated dashboard | Power BI Desktop |
|---|---|---|
| Initial authoring effort | Faster exploratory visual development | More time spent preparing the model and report |
| Control | Custom presentation and flexible rendering | Greater control over data preparation, relationships, measures, filtering and visuals within the analytical tool |
| Integration | A separate presentation route requiring its own maintenance | More natural fit with the SharePoint-based reporting architecture and operational workflows |
| Decision | Exploratory prototype retained as learning evidence | Selected for subsequent analytics development |

The decision reflects the project owner's evaluation, not a general claim that either technology is inherently superior. Power BI Desktop authors reports; any automated refresh and distribution configuration is a separate operational concern.

## Evidence: Power BI attendance report

![Redacted original Power BI attendance report photograph](../assets/power-bi-attendance-redacted.jpg)

The report layout includes year/month filters, headline metrics, attendance by service type, attendance trend, month-over-month attendance analysis and visitor trends. It illustrates the selected analytical presentation path. All actual values, charts, dates and table rows have been intentionally masked for the public portfolio. The screenshot demonstrates report structure, not refresh performance.

## Evidence: earlier web geographic dashboard

![Redacted original web-generated geographic dashboard photograph](../assets/web-geographic-redacted.jpg)

The explored alternative included regional and district-level geographic views. The web-generated visual is distinct from the Power BI Desktop report. Browser chrome, private links, all geographic markers, counts and location data have been removed or covered. The public image shows the original report layout only (redactions are labeled); no simulated map data is substituted.

## Governance and next steps

The selected route keeps operational data and analytical presentation distinct. Continue building Power BI visualisations, validate report definitions and refresh freshness, and add geographic reporting within the chosen platform where appropriate. No raw membership records, live operational settings or unredacted screenshots are included.
## Public-safe report example

[Explore the synthetic HTML analytics dashboard](../demo/analytics.html). The invented attendance and fictional regional breakdown demonstrate report layout without exposing real records. This is not a Power BI screenshot or a live connected report. In operations, document refresh ownership, source permissions and the last successful refresh time; measure elapsed refresh duration and failures separately from Power Automate execution.
