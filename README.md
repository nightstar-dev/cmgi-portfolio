# CMGI Digital Management Platform

## Leadership analytics · 28 December 2026

[Read the illustrated Power BI case study (PDF)](reports/Portfolio-2026-12-28.pdf)

How can leaders track participation without losing the attendance history of a visitor who becomes a member? This release links the two records and brings nine reporting views into one Power BI app.

```mermaid
flowchart LR
  A[Registration and attendance] --> B[Power Automate]
  B --> C[SharePoint lists]
  C --> D[Power Query]
  D --> E[Power BI semantic model]
  E --> F[Leadership report]
```

### Data design

Eleven SharePoint lists feed a model with 13 tables, 20 relationships and 81 DAX measures. The model separates people, visits and assignments. A registration links to the original visitor history. The automatic conversion rule counts consecutive Sunday services at the same church.

| Page | Question |
|---|---|
| 01 Executive Overview | How does participation vary by service and month? |
| 02 Membership Analytics | Which gaps affect joining trends? |
| 03 Attendance Analytics | How often were registered members present? |
| 04 Geographical Distribution | How do city-level residence totals compare with church locations? |
| 05 Visitor Analytics | How many visitors return or become members? |
| 06 House Church Analytics | Where are group assignments missing? |
| 07 Ministry Analytics | How do assignments compare with distinct people serving? |
| 08 Pastoral Monitoring | Which absences merit review without automated outreach? |
| 09 Individual Member Profile | How does a person's history span registration? |

### Release checks

- Reconciled visits by service type and checked member, visitor and church references.
- Verified that earlier visitor attendance remained accessible after conversion.
- Corrected ministry and monitoring field mappings and extended calendar coverage.
- Tested the SharePoint cloud refresh in 13 seconds. Scheduled daily refreshes at 06:00 and 18:00 Berlin time.
- Verified both audience menus from the administrator view. The existing audience retained its two reports. The restricted audience contains the new report. A separate standard-user test remains outstanding.

### Privacy

The public PDF contains redacted interface excerpts and interpretation notes. Full screenshots, member records, model files, private links and credentials stay outside this repository. Pastoral monitoring remains observation-only.
