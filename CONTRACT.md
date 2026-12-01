# kgp-site contract

This is the machine interface of the SitePage CLI (`kgp-site`, npm `@kgprodesign/site-cli`) from 1.0.0. AI
assistants, scripts and CI jobs may depend on everything this document lists. The block under
"Machine-readable contract" is read by the CLI's own test suite, so this document and the CLI cannot drift apart.

## Scope

Part of the contract:

- the command names and their flags (`kgp-site --help` and `kgp-site COMMAND --help`);
- the stdout rule for `--json`;
- the top-level keys of each command's `--json` result;
- the error shape;
- the exit codes 0 to 7 and what each means;
- the stable error codes listed below and their exit codes;
- the `next` key, its entry shape and the hosts its URLs may use.

Not part of the contract:

- the human output (without `--json`), including its "Next:" list;
- the text of `message` and `hint`;
- the entries inside `next`: which steps appear, their labels and their order;
- the keys inside nested objects and list items (for example a release in `releases`), which follow the SitePage
  API and may gain fields in any release;
- progress lines and warnings on stderr;
- error codes not listed below. They are reported as they come and may change.

## Output

With `--json`, stdout holds exactly one JSON object per run: the result on success, or the error object on
failure. Progress, build output and warnings go to stderr; never parse stderr. The token never appears in any
output.

The one exception is `login --json`, which prints two lines: first a pending object
(`{"status":"pending","verification_uri":...,"verification_uri_complete":...,"user_code":...,"expires_in":...}`)
while it waits for the user to confirm the code in the console, then the result.

## Errors

A failure prints one object with `error` (a code such as `forbidden`) and `message` (text for a person), and may
add `details` (an object with facts such as `files` or `missing`) and `hint` (the next thing to try). The process
exit code says which kind of failure it was.

## Exit codes

| Code | Name | Meaning |
|---|---|---|
| 0 | ok | Success |
| 1 | generic | Other failure |
| 2 | usage | Usage error, including a deploy that is not static only |
| 3 | auth | Not signed in, token revoked or expired, or not allowed |
| 4 | build | The build command failed; nothing was uploaded |
| 5 | upload | Upload failed; run the same deploy again to resume |
| 6 | publish | Publish failed; the previous release is still live |
| 7 | config | Configuration, quota or plan: an error in `kgp.toml`, the site's disk quota, or a free plan limit, a paused sign-up, a site on hold or a draft held for review (since 1.3.0) |

Exit codes are never renumbered.

## Commands

Every result is one object. Its top-level keys are:

| Command | Keys |
|---|---|
| `init` | `dir`, `template`, `linked`, `site`, `next` (since 1.1.0) |
| `init --list` | `templates`, `next` (since 1.1.0) |
| `login` | `signed_in`, `platform`, `email`, `role`, `token_id`, `expires_at`, `storage`, `next` (after the pending line) |
| `logout` | `logged_out`, `platform`, `removed`, `token_id`, `next` |
| `whoami` | `platform`, `email`, `role`, `sites`, `grants`, `token_id`, `next`; optional `token_kind`, `token_site`, `token_expires_at` (since 1.2.0) |
| `sites` | `sites`, `grants`, `next` |
| `sites list` | the same keys as `sites` (since 1.3.0; `sites` alone runs `sites list`) |
| `sites create` | `site`, `url`, `quota_bytes`, `linked`, `next` (since 1.3.0) |
| `link` | `siteId`, `siteUrl`, `config_file`, `created`, `next` |
| `deploy` | `siteId`, `release`, `url`, `published`, `state`, `files`, `uploaded`, `skipped`, `bytes_uploaded`, `next`; optional `preview_url`, `token_expires_at` (since 1.2.0), `checks` (since 1.3.0) |
| `deploy --prod` | the same keys as `deploy` |
| `status` | `siteId`, `siteUrl`, `liveRelease`, `previousRelease`, `lastPublishedAt`, `latestRelease`, `next` |
| `releases list` | `siteId`, `releases`, `next` |
| `releases publish` | `siteId`, `siteUrl`, `liveRelease`, `previousRelease`, `next` |
| `releases rollback` | `siteId`, `siteUrl`, `liveRelease`, `previousRelease`, `next` |
| `env list` | `site`, `vars`, `next` |
| `env set` | `site`, `name`, `set`, `next` |
| `env unset` | `site`, `name`, `removed`, `next` |
| `logs` | `site`, `lines`, `next` |
| `requests create` | `request`, `next` |
| `requests list` | `requests`, `next` |
| `mcp` | no result: stdout carries MCP messages only (since 1.2.0; see "MCP server" below) |

`preview_url` (since 1.2.0) is the draft's unlisted preview address, `https://SITE--RELEASE.sitepage.app/` with the
release id in lower case, or `null` when the agent reports none (a published release, an agent before 0.24.0, or a
site without previews). `url` stays the live address. A preview is unlisted, not private: anyone with the link can
open it. Each release in `releases list` carries `preview_url` too (a nested key, so not contract).
`sites create NAME` makes the one free site of a free account at `https://NAME.sitepage.app/`; `quota_bytes` is
its disk quota (104857600, shown as 100 MB) and `linked` says whether `--link` wrote `site = NAME` to `kgp.toml`.
`checks` (since 1.3.0) is present only on a free site's deploy: `{state, reasons?, at}` where `state` is `passed`,
`held` or `released_by_owner`, and `reasons` lists `{rule, path}` with the rule ids `executable_file`,
`credential_field`, `offsite_form`, `phish_terms` and `scan_limit`. A `held` draft cannot be published until the
owner reviews it.
`token_expires_at` is the expiry of the token in use, or `null` when the agent does not report it; at 14 days or
less, `deploy` also prints a warning on stderr. `token_kind` is `personal` (from `kgp-site login`) or `deploy` (a
per-site deploy token in `KGP_SITE_TOKEN`), and `token_site` is a deploy token's one site, else `null`.

## MCP server

`kgp-site mcp` (since 1.2.0) runs an MCP server on stdin and stdout until stdin closes. stdout carries only MCP
messages (newline-delimited JSON-RPC 2.0); progress, warnings and build output go to stderr. It uses the same
sign-in as the other commands (`KGP_SITE_TOKEN` included) and prints no result of its own.

Each tool runs one command with `--json` and returns the same JSON as that command, with the same keys and
`next`, as `structuredContent` and as one text block:

| Tool | Command |
|---|---|
| `whoami` | `whoami` |
| `sites_list` | `sites` |
| `status` | `status` |
| `releases_list` | `releases list` |
| `logs` | `logs` |
| `requests_list` | `requests list` |
| `link` | `link` |
| `deploy` | `deploy` (always a draft; there is no `prod` argument) |
| `releases_publish` | `releases publish` |
| `releases_rollback` | `releases rollback` |
| `requests_create` | `requests create` (`domain_add`, `domain_primary`, `domain_remove`) |

A failure is a tool result with `isError: true` and `{error: {code, message, hint?, details?}, exit_code}`, where
`code` is the command's error code and `exit_code` is the number the command would exit with (the table above). A
call without a sign-in (`not_signed_in`) adds `next`, which says to run `kgp-site login` in a terminal. There is no
tool for login, logout, `env set`, `env unset` or `init`. The tool names, the command each maps to and the error
shape are part of the contract; tool titles, descriptions and annotations are not.

## Next steps

Every command result carries `next`: the next useful steps, in the order a person would take them. The `login`
pending line has none; the `login` result has it. Errors keep their own shape, and `hint` stays the route after an
error.

- `next` is an array of 1 to 8 entries.
- Each entry is `{ "label": string, "command"?: string, "url"?: string }` and has a `command`, a `url` or both.
- `command` is a shell step the user can run, such as `kgp-site deploy`. Values from the account are never filled
  in: upper-case placeholders (`SITE`, `RELEASE`, `NAME`, `FILE`) stand for them.
- `url` is `https://` on one of four hosts: `docs.sitepage.app` (hosting and developer hub),
  `churchai.sitepage.app` (church hub), `studytheword.app` (groups and members) and `sitepage.app` (the product
  site).
- An entry never holds a token, an email address, an account or user id, a site name or any other account data.
- Human output ends with the same entries as a "Next:" list, one line per entry. With `--json` they appear only
  inside the object, so the stdout rule holds.

An assistant should offer the user these steps in order, should not invent other commands or URLs, and should
never fill a placeholder with a value the user did not give.

The `next` key, the entry fields and their meaning are part of the contract. The entries themselves are not: a
patch release may add, remove, reword or reorder steps.

## Stable error codes

| Code | Exit | When |
|---|---|---|
| `not_signed_in` | 3 | No token is stored and `KGP_SITE_TOKEN` is not set |
| `token_invalid` | 3 | The token is malformed, revoked or expired |
| `forbidden` | 3 | The user has no access to the site, or lacks a permission (`details.missing`) |
| `static_only` | 2 | The deploy holds server code or `.htaccess` (`details.files`) |
| `no_site` | 2 | No `--site` was given and no `kgp.toml` names one |
| `quota_exceeded` | 7 | The deploy would exceed the site's disk quota (`details` has the numbers) |
| `template_required` | 2 | `init` without `--template` (`details.templates` lists the names; since 1.1.0) |
| `unknown_template` | 2 | `init --template` names no bundled template (`details.templates`; since 1.1.0) |
| `dir_not_empty` | 2 | The `init` folder is a file or holds anything but `.git` and `.DS_Store` (`details.dir`; since 1.1.0) |
| `no_site_line` | 7 | `kgp.toml` has no `site` line yet; run `kgp-site link --site SITE` (since 1.1.0) |
| `deploy_token_scope` | 3 | A deploy token was used for anything but deploy, publish and status of its one site; sign in with `kgp-site login` for other work (since 1.2.0) |
| `plan_required` | 7 | The free plan does not include this: a second site, or a custom domain (`details.plan_needed`, `details.limit`; since 1.3.0) |
| `self_serve_paused` | 7 | Self-serve sign-up and new free sites are paused for now (since 1.3.0) |
| `site_on_hold` | 7 | The site is on hold under the Acceptable Use Policy: no deploy, publish or rollback until the owner clears it (since 1.3.0) |
| `content_held` | 7 | The draft is held for a quick review by the automatic content checks and cannot be published yet (`details.reasons`; since 1.3.0) |
| `invalid_site_id` | 2 | `sites create` was given a malformed or reserved name (since 1.3.0) |
| `site_exists` | 2 | `sites create` was given a name another site already has (since 1.3.0) |
| `not_self_serve` | 3 | `sites create` on an account that is not on the free plan; its sites are set up by KG ProDesign (since 1.3.0) |

## Semver policy

- Major release: removing or renaming a command, flag, result key or stable error code; changing what an exit
  code means; breaking the stdout rule; removing or renaming the `next` key or an entry field; dropping a Node.js
  major line.
- Minor release: a new command, flag, optional result key, stable error code or optional `next` entry field.
- Patch release: fixes. `message` and `hint` text and the entries inside `next` may change in any release.

History: 1.1.0 added `init` and its error codes. 1.2.0: optional keys for previews and deploy tokens
(`preview_url`, `token_expires_at`, `token_kind`, `token_site`), the error code `deploy_token_scope`, and the
`mcp` command. 1.3.0: `sites list` and `sites create`, the optional `checks` key on `deploy`, and the error codes
`plan_required`, `self_serve_paused`, `site_on_hold`, `content_held` (exit 7), `invalid_site_id`, `site_exists`
(exit 2) and `not_self_serve` (exit 3).

## Deprecation

A command, flag, result key or stable error code is deprecated for at least one minor release and at least 90 days
before it is removed. While it is deprecated, using it prints a warning on stderr, never in `--json` stdout, that
names the replacement and the version that removes it. Each deprecation is listed under "Deprecated" in
[CHANGELOG.md](CHANGELOG.md). Removal is a major release.

## Supported versions

The latest major line gets fixes. The previous major line gets security fixes for 6 months after the next major
ships. Node.js 22 or later is required.

## Machine-readable contract

```json
{
  "contract": "kgp-site",
  "since": "1.0.0",
  "stdout": "one JSON object per run with --json; login prints {status:'pending',...} first",
  "error": { "required": ["error", "message"], "optional": ["details", "hint"] },
  "exit": {
    "0": "ok",
    "1": "generic",
    "2": "usage",
    "3": "auth",
    "4": "build",
    "5": "upload",
    "6": "publish",
    "7": "config"
  },
  "commands": {
    "init": { "required": ["dir", "template", "linked", "site", "next"], "optional": [] },
    "init --list": { "required": ["templates", "next"], "optional": [] },
    "login": {
      "pending": ["status", "verification_uri", "verification_uri_complete", "user_code", "expires_in"],
      "result": {
        "required": ["signed_in", "platform", "email", "role", "token_id", "expires_at", "storage", "next"],
        "optional": []
      }
    },
    "logout": { "required": ["logged_out", "platform", "removed", "token_id", "next"], "optional": [] },
    "whoami": {
      "required": ["platform", "email", "role", "sites", "grants", "token_id", "next"],
      "optional": ["token_kind", "token_site", "token_expires_at"]
    },
    "sites": { "required": ["sites", "grants", "next"], "optional": [] },
    "sites list": { "required": ["sites", "grants", "next"], "optional": [] },
    "sites create": { "required": ["site", "url", "quota_bytes", "linked", "next"], "optional": [] },
    "link": { "required": ["siteId", "siteUrl", "config_file", "created", "next"], "optional": [] },
    "deploy": {
      "required": ["siteId", "release", "url", "published", "state", "files", "uploaded", "skipped", "bytes_uploaded", "next"],
      "optional": ["preview_url", "token_expires_at", "checks"]
    },
    "deploy --prod": {
      "required": ["siteId", "release", "url", "published", "state", "files", "uploaded", "skipped", "bytes_uploaded", "next"],
      "optional": ["preview_url", "token_expires_at", "checks"]
    },
    "status": {
      "required": ["siteId", "siteUrl", "liveRelease", "previousRelease", "lastPublishedAt", "latestRelease", "next"],
      "optional": []
    },
    "releases list": { "required": ["siteId", "releases", "next"], "optional": [] },
    "releases publish": {
      "required": ["siteId", "siteUrl", "liveRelease", "previousRelease", "next"],
      "optional": []
    },
    "releases rollback": {
      "required": ["siteId", "siteUrl", "liveRelease", "previousRelease", "next"],
      "optional": []
    },
    "env list": { "required": ["site", "vars", "next"], "optional": [] },
    "env set": { "required": ["site", "name", "set", "next"], "optional": [] },
    "env unset": { "required": ["site", "name", "removed", "next"], "optional": [] },
    "logs": { "required": ["site", "lines", "next"], "optional": [] },
    "requests create": { "required": ["request", "next"], "optional": [] },
    "requests list": { "required": ["requests", "next"], "optional": [] },
    "mcp": {
      "result": null,
      "stdout": "MCP messages only: newline-delimited JSON-RPC 2.0; progress and build output on stderr",
      "tools": {
        "whoami": "whoami",
        "sites_list": "sites",
        "status": "status",
        "releases_list": "releases list",
        "logs": "logs",
        "requests_list": "requests list",
        "link": "link",
        "deploy": "deploy",
        "releases_publish": "releases publish",
        "releases_rollback": "releases rollback",
        "requests_create": "requests create"
      },
      "toolResult": "the mapped command's --json result, same keys plus next, as structuredContent and one text block",
      "toolError": {
        "isError": true,
        "required": ["error", "exit_code"],
        "optional": ["next"],
        "error": { "required": ["code", "message"], "optional": ["hint", "details"] }
      }
    }
  },
  "next": {
    "on": "every command result except the login pending line",
    "entry": { "required": ["label"], "optional": ["command", "url"], "atLeastOne": ["command", "url"] },
    "min": 1,
    "max": 8,
    "hosts": ["docs.sitepage.app", "churchai.sitepage.app", "studytheword.app", "sitepage.app"],
    "never": ["token", "email address", "account or user id", "site name", "other account data"]
  },
  "errors": {
    "not_signed_in": 3,
    "token_invalid": 3,
    "forbidden": 3,
    "static_only": 2,
    "no_site": 2,
    "quota_exceeded": 7,
    "template_required": 2,
    "unknown_template": 2,
    "dir_not_empty": 2,
    "no_site_line": 7,
    "deploy_token_scope": 3,
    "plan_required": 7,
    "self_serve_paused": 7,
    "site_on_hold": 7,
    "content_held": 7,
    "invalid_site_id": 2,
    "site_exists": 2,
    "not_self_serve": 3
  }
}
```
