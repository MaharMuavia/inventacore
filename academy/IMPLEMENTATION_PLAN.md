# Academy implementation plan

| Phase | Deliverable | Exit evidence |
| --- | --- | --- |
| 0. Repository audit | Inspect corporate architecture, deployment, data access and baseline checks. Record the Academy app boundary. | Audit and baseline recorded in the tracker. |
| 1. Platform foundation | Public homepage, pricing, Elite, consultation, responsive design system, preview SEO and CI. Initialize a dedicated database for the first persisted workflow. | Production build, public-route tests, mobile and desktop QA, migration run against a clean Academy database. |
| 2. Identity and access | Email auth, verification, reset, profile, rule-based onboarding, authorized dashboard and entitlement service. | Verified identity flows and database authorization tests, including cross-account denial. |
| 3. Commercial operations | Versioned memberships, payments and manual evidence review, subscription transitions, Elite application and quote workflows. | Payment and reconciliation tests, concurrent/idempotent transitions, separate Elite enrollment. |
| 4. Learning management | Catalog, publication workflow, course player, protected resources, progress and three flagship tracks. | Approved content published through admin, progress saved, private assets denied without entitlement. |
| 5. Practical learning | Assessments, assignments, instructor review, Build Lab and verification. | End-to-end submissions, grading, challenge, and certificate eligibility/verification tests. |
| 6. Professional development | Mentorship, career workflows, Elite participant portal, curriculum management and capstone supervision. | Booking limits, double-booking protections and private review flows verified. |
| 7. Continuous learning | AI Radar, events, Skill Passport, community, notifications and support. | Real content and event workflows, portfolio consent controls, delivery verified. |
| 8. Business intelligence | Admin operations and revenue, learning, usage and conversion reporting. | Reports reconciled with authoritative records and verified under restricted roles. |
| 9. Intelligent learning | Optional Copilot with scoped retrieval, quotas, budgeting and evaluations. | Authorized retrieval, adversarial evaluations and cost limits verified. |
| 10. Talent and enterprise | Consent-based Talent Network, organization accounts and training. | Employer access, tenant isolation and enterprise billing verified after operational approval. |
| 11. Production hardening | Accessibility, security, monitoring, performance, disaster recovery and end-to-end review. | Required audits and restoration exercise pass. |
| 12. Deployment preparation | Configure approved services, domain, database, legal materials and release checks. | Integrations verified in the target environment and launch approved. |

The first commercial release needs the Phase 1–6 launch workflows, essential administration and support, and the Phase 11–12 launch controls. Keep later modules out of navigation until they work and are approved. Run lint, type checks, relevant tests and a production build at each checkpoint. Record deployment and integration verification separately.
