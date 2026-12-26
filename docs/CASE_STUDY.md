# Architecture and design principles

The portfolio showcases an enterprise-style architectural pattern built around Microsoft 365, SharePoint, Power Automate and Power BI.

| Layer | Responsibility |
|---|---|
| Structured data | Central operational records in SharePoint lists |
| Workflow | Automated operational processes using Power Automate |
| Analytics | Data acquisition, refresh, analytical modeling and Power BI reporting |
| Governance | Appropriate access, data quality and human review |

## Engineering design considerations

- Use stable identifiers and explicit relationships.
- Distinguish missing records from negative outcomes.
- Design automation to be reproducible, maintainable and observable.
- Separate operational writes from analytical reads.
- Treat automated signals as inputs to human judgment.
- Verify report definitions and refresh freshness.

These are design principles and illustrative patterns, not a disclosure of the organisation's actual schemas, business rules, execution schedules, validation results or security configuration.
