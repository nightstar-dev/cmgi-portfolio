# CMGI Digital Management Platform — Public Portfolio
**Josue Noukeu | Nightstar Dev**

A portfolio case study focused on Microsoft 365 solution architecture, workflow automation and analytics.

## Solution architecture

```mermaid
flowchart LR
    SP["SharePoint lists"] --> PA["Power Automate workflows"]
    SP --> BI["Power BI data acquisition and refresh"]
    PA --> SP
    BI --> MODEL["Analytical model"]
    MODEL --> MAP["Geographic report"]
    MODEL --> ATT["Attendance report"]
```

SharePoint provides structured operational data, Power Automate supports automated workflows, and Power BI consumes list data through its refresh process. Geographic and attendance reporting are analytical views, not independent places to maintain source records. This design minimises manual export steps and supports automatic updates; the project owner reports quick refreshes and no refresh issues in normal use. This is reported experience, not a measured SLA.

## Illustrative demos
Open [demo/index.html](demo/index.html) locally for three standalone, synthetic demonstrations of attendance-state processing, composite event identifiers, and independent reference sequences. The examples are generic teaching prototypes, not production logic or operational configuration. No real data, credentials, tenant details, live workflows or internal deployment information is included.

Run the included tests (Node.js 18+):
```sh
node --test tests/*.test.mjs
```

- [Architecture and design principles](docs/CASE_STUDY.md)
- [Analytics architecture and report guide](docs/ANALYTICS.md)
- [Demo scope and limitations](docs/DEMO_SCOPE.md)

Actual report screenshots are pending preparation and privacy review; no simulated report screenshot is represented as real.
