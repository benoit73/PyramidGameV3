<!-- 
  ============================================================================
  SYNC IMPACT REPORT
  ============================================================================
  Version Change: INITIAL → 1.0.0
  Ratification Date: 2026-02-03
  
  Status: Initial constitution created for PyramidGameV3 project
  - All 5 core principles defined (Test-First, Feature Isolation, Code Quality,
    Documentation Completeness, Clear Dependencies)
  - Governance framework established
  - No prior amendments (first version)
  
  Templates Status:
  ✅ plan-template.md - Aligned (constitution check gates defined)
  ✅ spec-template.md - Aligned (no changes needed)
  ✅ tasks-template.md - Aligned (task organization reflects principles)
  ⚠ README.md - Not found in repository (no updates needed)
  
  Follow-up TODOs:
  - None (initial constitution complete)
  ============================================================================
-->

# PyramidGameV3 Constitution

## Core Principles

### I. Test-First Development (NON-NEGOTIABLE)
Every feature MUST be developed using Test-Driven Development (TDD) workflow:
1. Write user-approved tests first
2. Tests MUST fail initially (Red phase)
3. Implement minimum code to pass tests (Green phase)
4. Refactor for clarity and efficiency (Refactor phase)

Test coverage MUST meet or exceed 80% for all new code. Integration tests are REQUIRED
for cross-module functionality and contract changes. Manual testing alone is insufficient.

**Rationale**: TDD catches defects early, ensures requirements are testable, and prevents
regression. This discipline is non-negotiable for long-term code reliability.

### II. Feature Isolation
Each feature MUST be independently implementable, testable, and deployable. Features
MUST be structured as discrete, self-contained units that do not require other features
to function.

- New features start in isolated branches or modules
- Inter-feature dependencies MUST be explicitly documented
- Shared utilities MUST be clearly demarcated and versioned
- Each feature release MUST be independently verifiable by users

**Rationale**: Feature isolation enables parallel development, reduces integration risk,
and allows incremental MVP delivery.

### III. Code Quality Standards
All code MUST adhere to the following standards:

- **Readability**: Clear naming, minimal nesting (max 3 levels), no redundant comments
- **Maintainability**: KISS principle (Keep It Simple, Stupid); avoid premature optimization
- **Linting**: All code MUST pass project linter without warnings
- **Type Safety**: Type hints required in all modules (where language supports)
- **Performance**: No synthetic complexity; performance optimization justified only by
  measured data showing real bottlenecks

Code reviews MUST verify compliance before merge. Complexity and departures from standards
MUST be explicitly justified in PR descriptions.

**Rationale**: Consistent, clean code reduces maintenance burden, speeds onboarding,
and minimizes technical debt.

### IV. Documentation Completeness
Every public API, significant algorithm, and architectural decision MUST be documented:

- Docstrings required for all public functions and classes
- README files required for each major module (explaining purpose, usage, examples)
- Breaking changes MUST be documented in a CHANGELOG
- Architecture decisions recorded in ADR (Architecture Decision Record) format

**Rationale**: Clear documentation accelerates development, reduces knowledge silos,
and prevents costly misunderstandings.

### V. Clear Dependencies & Versioning
Dependencies (both internal and external) MUST be managed explicitly:

- `MAJOR.MINOR.PATCH` semantic versioning required for all releases
- Breaking changes MUST trigger MAJOR version bumps
- Deprecation warnings required before removal of public APIs
- Dependency conflicts MUST be resolved before merge

**Rationale**: Explicit versioning prevents silent breakage. Clear dependency graphs
reduce coupling and enable safe evolution.

## Development Workflow

**Code Review**: All changes require review by at least one team member before merge.
Review MUST check:
1. Constitution compliance (principles I–V above)
2. Test quality and coverage
3. Code quality and linting
4. Documentation completeness

**Branching**: Feature branches follow naming convention: `###-feature-description`
(e.g., `001-game-board-init`). Development occurs on feature branch; merge to main
only after review and CI passes.

**CI/CD Gates**: All commits MUST pass:
- Linting checks
- All tests (unit + integration)
- Type checking (if applicable)

**Deployment**: Releases tagged with version (e.g., `v1.2.3`). CHANGELOG updated
before release tag. No hot-patches to main; all fixes via reviewed PRs.

## Governance

**Constitution Authority**: This constitution is the single source of truth for project
standards. All decisions, code reviews, and process decisions MUST be measured against
these principles. If a principle conflicts with a proposed change, the change MUST be
redesigned or the constitution MUST be formally amended.

**Amendment Process**: Any proposed change to this constitution MUST:
1. Be documented with old and new principle text
2. Include explicit rationale for the change
3. Include version bump justification (MAJOR/MINOR/PATCH)
4. Include impact analysis on templates and workflows
5. Receive team consensus before finalization
6. Update this constitution file with new version and amendment date

**Compliance Review**: Quarterly reviews of random code samples and feature branches
MUST verify compliance with all five principles. Non-compliance findings trigger
corrective actions (rework, retraining, or process updates).

**Runtime Development Guidance**: Refer to `.github/agents/` for agent-based automation
guidance. Agent outputs (plans, specs, tasks) MUST align with this constitution or
be rejected in code review.

---

**Version**: 1.0.0 | **Ratified**: 2026-02-03 | **Last Amended**: 2026-02-03
