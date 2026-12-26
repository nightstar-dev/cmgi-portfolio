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
    MODEL --> ATT["Attendance report"]
    MODEL -. planned reporting extension .-> MAP["Geographic reporting"]
    SP -. explored alternative .-> WEB["Web-generated geographic prototype"]
```

SharePoint provides structured operational data, Power Automate supports automated workflows, and Power BI consumes list data through its refresh process. The attendance report is implemented in Power BI Desktop; a web-generated geographic dashboard was explored as an alternative. Reporting views are not independent places to maintain source records. This design minimises manual export steps and supports automatic updates; the project owner reports quick refreshes and no refresh issues in normal use. This is reported experience, not a measured SLA.

## Illustrative demos
Open [demo/index.html](demo/index.html) locally for three standalone, synthetic demonstrations of attendance-state processing, composite event identifiers, and independent reference sequences. The examples are generic teaching prototypes, not production logic or operational configuration. No real data, credentials, tenant details, live workflows or internal deployment information is included.

Run the included tests (Node.js 18+):
```sh
node --test tests/*.test.mjs
```

- [Architecture and design principles](docs/CASE_STUDY.md)
- [Analytics architecture and report guide](docs/ANALYTICS.md)
- [Demo scope and limitations](docs/DEMO_SCOPE.md)

## Analytics platform decision

[View the synthetic analytics report example](demo/analytics.html) — a standalone public-safe layout illustration, not a Power BI export.

Two routes were explored: a web-generated dashboard and Power BI Desktop. Power BI was selected as the ongoing reporting platform because, despite the additional authoring effort, it offers greater control over analytical modeling and reporting, and fits the existing architecture and workflow more naturally. The web geographic dashboard is evidence of an evaluated prototype, not a Power BI map. See [the decision and redacted screenshots](docs/ANALYTICS.md).

## Verification

GitHub Actions runs the synthetic rule tests and local documentation link checks. These tests do not validate the live Microsoft 365 deployment.
