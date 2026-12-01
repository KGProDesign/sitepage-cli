# Changelog

All notable changes to the SitePage CLI (`kgp-site`, npm `@kgprodesign/site-cli`) are listed here. The format is
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project follows
[Semantic Versioning](https://semver.org/spec/v2.0.0.html) as defined in [CONTRACT.md](CONTRACT.md). Deprecated things
are listed under Deprecated for at least one minor release and 90 days before removal.

## [Unreleased]

## [1.3.0] - 2026-12-01

### Added

- `kgp-site sites create NAME [--link]`: a free account makes its one site at `https://NAME.sitepage.app/` (100 MB,
  static only, no custom domain). The name is checked before any request. `--json` prints
  `{site, url, quota_bytes, linked, next}`; `--link` also writes `site = NAME` to `kgp.toml`.
- `kgp-site sites list`, the same result as `kgp-site sites` (which still runs it).
- `deploy --json` adds `checks` on a free site's deploy: `{state, reasons?, at}` from the automatic content checks.
  A `held` draft cannot be published until the owner reviews it; `next` then adds "Why drafts are held".
- Stable error codes: `plan_required`, `self_serve_paused`, `site_on_hold` and `content_held` (exit 7,
  configuration, quota or plan), `invalid_site_id` and `site_exists` (exit 2), and `not_self_serve` (exit 3).

### Changed

- Exit 7 now also covers plan limits and holds ("configuration, quota or plan"). No new exit code.
- `init --site` help: it links the folder to a site you have; with no site yet, run `kgp-site sites create NAME`.
  `init` itself still creates no site. `init` and `sites` results offer `sites create` when you have no site.
- The `requests create` hint for a type you cannot file says domains need a paid plan on free sites.

## [1.2.0] - 2026-11-30

### Added

- Draft previews: `deploy --json` without `--prod` adds `preview_url`, the draft's own address
  (`https://SITE--RELEASE.sitepage.app/`), when the platform reports one; `url` stays the live address. Previews are
  unlisted, not private. Each release in `releases list` carries `preview_url` too.
- Per-site deploy tokens for CI: `KGP_SITE_TOKEN` accepts a deploy token made in the console. It deploys and, if
  granted, publishes one site. `kgp-site login` never stores one. Anything else answers the new stable error code
  `deploy_token_scope` (exit 3).
- `deploy --json` adds `token_expires_at` and warns on stderr when the token expires in 14 days or less. `whoami
  --json` adds `token_kind` (`personal` or `deploy`), `token_site` and `token_expires_at`.
- `kgp-site mcp`: a stdio MCP server for AI apps with the CLI's rules. Its tools return the same JSON as the
  matching command, plus `next`. Deploys through MCP are always drafts, and there is no login or env tool.
- Deploys from GitHub Actions, from a CI job or with a deploy token are recorded as deployed from CI.

### Changed

- `next` links point at pages on https://docs.sitepage.app instead of its front page: Start here (`init`,
  `whoami`, `login`), releases and rollback (`releases rollback`), logs (`logs`) and custom domains
  (`requests list`). A draft `deploy` points at previews and the publish command; `deploy --prod` and
  `releases publish` point at adding your own domain. In a folder made from the church kit, deploy and publish
  results also point at the church hub and Study The Word.

## [1.1.0] - 2026-11-30

### Added

- `kgp-site init [DIR] --template NAME [--site NAME]` and `kgp-site init --list`: start a new site from a template
  bundled in the package (`static-html`, `astro`, `church`). No download, no install and no scripts. The folder
  must be new or empty. `--site` checks access first and links the folder; `init` never creates a site. `--json`
  prints `{dir, template, linked, site, next}`, and `next` routes church sites to the church hub and Study The Word.
- Stable error codes `template_required`, `unknown_template`, `dir_not_empty` (exit 2) and `no_site_line` (exit 7).
- AGENT-USAGE rule 14 for `init`.

### Changed

- `deploy` and commands that read the site from `kgp.toml` stop with exit 7 `no_site_line` and the
  `kgp-site link` hint when `kgp.toml` has no site line, instead of a schema error.

## [1.0.0] - 2026-11-30

### Added

- `CONTRACT.md`: the written `--json` contract. It lists every command's result keys, the error shape, exit codes
  0 to 7 and the stable error codes, with the semver, deprecation and supported-versions rules. A test checks the
  CLI against it, so the document and the code cannot drift.
- `next` in every result: the next useful steps, in order, as `{ label, command?, url? }` entries. Human output
  ends with the same steps as a "Next:" list. Entries never hold a token or account data.
- MIT license, `homepage` (https://docs.sitepage.app), `repository`, `bugs` and `keywords` in the package manifest.

### Changed

- The CLI is now the SitePage CLI: `--help`, the README, AGENT-USAGE and the `kgp.toml` header written by
  `kgp-site link` say SitePage.
- Node 22 or later is required (`engines.node` is `>=22`).
- `releases list --json` prints `{ siteId, releases, next }` and `env list --json` prints `{ site, vars, next }`
  instead of a bare array, so every result is one object that can carry `next`.
- The published manifest has no `devDependencies` and no `scripts`.
- Error hints name only `kgp-site` commands and steps a customer can take.

## [0.1.0] - 2026-11-26

### Added

- First release: `login`, `logout`, `whoami`, `sites`, `link`, `deploy`, `status`, `releases`, `env`, `logs` and
  `requests`, with `--json` output and exit codes 0 to 7.
