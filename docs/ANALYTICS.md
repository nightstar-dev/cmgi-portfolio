# SharePoint to Power BI — architecture

```mermaid
flowchart LR
    A["SharePoint lists"] --> B["Power BI refresh"]
    B --> C["Semantic model"]
    C --> D["Geographic report"]
    C --> E["Attendance report"]
    F["Power Automate"] --> A
```

SharePoint lists feed Power BI reporting directly. Power Automate forms the operational automation layer, while the Power BI refresh layer acquires list data for the analytical model. This architecture makes manual extracts unnecessary for this reporting path and supports automatic updates. The project owner reports fast refreshes and no refresh problems in ordinary use; timings, refresh frequency and historical failure rates are not independently benchmarked.

## Geographic report
A spatial view of geographic reporting data. Actual screenshot pending; no invented map locations or values are presented.

## Attendance report
A view of attendance reporting data and trends. Actual screenshot pending; no fabricated participation counts are included.

## Freshness and privacy
Report views reflect the last successful refresh, not necessarily every source change instantaneously. Prefer verified refresh timestamps, refresh duration and failure monitoring for further evaluation. Any screenshot requires removal of personal, identifying, confidential or operationally sensitive information. Production configuration and internal data are deliberately excluded from this public edition.
