# 0003: Dependabot Configuration

- Status: accepted
- Date: 2026-12-10

## Context

The repository uses Gradle (`gradle/libs.versions.toml`) for Android dependencies and GitHub Actions workflows (`.github/workflows/ci.yml`, `release.yml`, `pages.yml`) for CI, APK releases, and GitHub Pages deployment.

## Decision

Configure `.github/dependabot.yml` for both `gradle` and `github-actions` ecosystems on a `weekly` schedule, capping open PRs at `5` per ecosystem and grouping `minor` and `patch` Gradle updates together.

## Alternatives considered

- Daily ungrouped updates: rejected to avoid excessive PR noise on `main`.

## Consequences

- Dependabot opens weekly PRs for outdated Gradle dependencies and GitHub Actions, verified by `.github/workflows/ci.yml`.
