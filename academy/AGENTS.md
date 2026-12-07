# Academy engineering agreement

- Work through the [implementation plan](IMPLEMENTATION_PLAN.md). Update the [tracker](IMPLEMENTATION_STATUS.md) with verification evidence and blockers before ending a build session.
- Read the code and run the relevant entry points before changing behavior. Follow strict TypeScript and existing modules. Keep business rules in application services.
- Validate boundaries. Enforce authorization on the server and in the database. Keep Academy migrations and private student data in Academy environments.
- Keep offers and curriculum honest about availability. Use approved content and functional navigation. Keep secrets in local or deployment settings.
- Add behavior tests for new features. Run lint, type checking, tests and a production build, and document unverified integrations.
- Preserve the corporate app and require explicit authorization to deploy to production.
