# AGENTS.md: SitePage starter (church)

This folder is a church website built with Astro. It turns reviewed sermon packages into a sermon archive. Read
this file before you change or deploy it. The people you work for are usually not developers: explain each step in
plain words.

## Project facts

- Needs Node 22.23.4 or later. Install with `npm install`. Work locally with `npm run dev`. Build with
  `npm run build`, which writes the site to `dist/`.
- Church details (name, service times, address, giving link, optional `studytheword_slug`) live in
  `site.config.json`. The Connect page and its menu link exist only when `studytheword_slug` is set.
- Sermons: one folder per sermon in `src/content/sermons/DATE-slug/` (for example `2026-01-04-the-good-shepherd`),
  holding `sermon.md` and an optional `discussion.md`, in the open sermon package format. A front matter error
  stops the build. Pages read sermons only through `publishedSermons()` in `src/lib/sermons.ts`; the build prints
  `[sermons] skipped ID: ...` for every package it leaves out.
- The folder `2026-01-04-example-the-lord-is-my-shepherd` is an invented example. Delete it when the church adds
  its first sermon, but only when the user asks.
- `/give/` only links to the church's giving provider (`give_url`). Never add payment handling or forms.
- Videos embed only from `www.youtube-nocookie.com` (YouTube links are converted in `src/lib/media.ts`); any other
  video link stays a plain link.
- `kgp.toml` sets the build command `npm run build`, `publish = "dist"` and `spa = false`. It has no `site` line
  until `kgp-site link --site SITE` adds one; until then `kgp-site deploy` stops with exit 7 `no_site_line`.
- `public/_headers` sets the response headers. Keep to the header names already there, and do not widen
  `frame-src` beyond studytheword.app and www.youtube-nocookie.com.
- The Content-Security-Policy has no `'unsafe-inline'`: use classes, never `style` attributes, `<style>` blocks or
  inline `<script>`. Keep `inlineStylesheets: "never"` in `astro.config.mjs`.
- Static output only: no server adapter, no PHP or other server scripts, no `functions/` folder, no `.htaccess`.

## Church content rules

- Publish a sermon package only after a person has reviewed it: `status` is `reviewed` or `published` and
  `generated` is empty. Never change `status`, `reviewed_by` or `generated` yourself.
- Never write or rewrite sermon content: summaries, discussion guides, prayers or pastoral advice. You may change
  layout, styles and `site.config.json` when asked.
- No member data: no prayer requests, congregant names, phone numbers, email addresses or photos of people in this
  site. Member data stays in StudyTheWord.app.
- Quote scripture only from the package's `bible_version` and within its licence.

<!-- Generated from the kgp-site rules (AGENT-USAGE.md in npm @kgprodesign/site-cli) for this starter. -->

## Rules for AI tools (kgp-site)

Rules for AI assistants, coding agents, CI jobs and any other non-human caller of `kgp-site`, the SitePage CLI.
The result keys, error codes and exit codes are a contract: see [CONTRACT.md](https://cdn.jsdelivr.net/npm/@kgprodesign/site-cli/CONTRACT.md).

1. Always pass `--json`. Then stdout holds exactly one JSON object: the result, or
   `{error, message, details, hint}` on failure. Progress and build output go to stderr. Never parse stderr.
   The one exception is `login --json`, which prints two lines: first
   `{"status":"pending","user_code":...,"verification_uri_complete":...}` while it waits, then the result. Show the
   user the code and link from the first line; they confirm it in the console themselves.
2. Decide by the exit code first, then read the JSON (table below). [CONTRACT.md](https://cdn.jsdelivr.net/npm/@kgprodesign/site-cli/CONTRACT.md) lists every
   command's result keys and the stable error codes; do not rely on keys it does not list.
3. Deploy a draft first: `kgp-site deploy --json`. Report the release id and the `preview_url` to the user. Say it
   is unlisted, not private: anyone with the link can open it. Never call a preview private. When `preview_url` is
   `null`, say the draft has no preview address and report the release id. Publish only when the user asks, with
   `kgp-site releases publish RELEASE_ID --json`, or use `kgp-site deploy --prod --json` only when the user asked
   for production directly. The same rule holds for `releases rollback`.
4. Never print, echo, log or commit the token. Never read the keychain or `credentials.json`, and never copy
   `KGP_SITE_TOKEN` into a file, a commit, a chat message or a command line. CLI output shows only `token_id`.
5. Never put env values in command arguments. Use stdin: `kgp-site env set NAME < file`. Never write a value into
   `kgp.toml`, the build or source files. `env list` returns names only; do not try to recover values.
6. Deploys are static only. Do not add PHP or other server script files, a `functions/` folder or `.htaccess`
   files, and do not rename them to get past the check. Exit 2 `static_only` lists the files: report them. If the
   site needs server code, tell the user, and with their consent run
   `kgp-site requests create --type other --site SITE --note "..." --json`.
7. Domain, site and certificate changes go through requests:
   `kgp-site requests create --type domain_add --site SITE --domain example.com --json` (also `domain_remove`,
   `domain_primary`, `other`). Never change DNS yourself. A request is not instant: the owner approves it. Report
   the request id and check it later with `kgp-site requests list --json`.
8. `kgp-site login` needs a person in a browser. Run it only when the user asks, pass `--no-open` in a headless
   terminal, and show the user the URL and code. Never open or confirm the code yourself, and never ask the user to
   confirm a code they did not start.
9. `kgp-site logout` removes the token from this machine only. Do not run it unless asked. Revoking a device is
   done by the user in the console (Account → CLI devices).
10. Exit 3 means sign-in or permission. With `token_invalid`, ask the user to run `kgp-site login`. With a
    permission error (`details.missing` names the permission, such as `publish`), tell the user to ask the site's
    owner for it. Do not retry, and do not try another command to get around it.
11. The CLI already waits and retries when the host is busy (`too_many_in_flight`, `rate_limited`, `locked`). If
    it still fails, report the message. Do not loop the command. Do not probe commands or sites you were refused:
    every refusal (exit 3) counts toward a per-network limit of 20 a minute, and past it the user's console is
    refused too until the minute ends.
12. `kgp-site` talks only to the platform it was logged in to. Never pass `--unsafe-platform` unless the user
    gives you the platform name and asks for it.
13. Every result ends with `next`: an ordered list of `{label, command?, url?}` steps. After a command, offer the
    user those steps in order. Do not invent other commands or URLs, and never fill a placeholder (`SITE`,
    `RELEASE`, `NAME`) with a value the user did not give.
14. Run `kgp-site init` only when the user asks for a new site, and only into a folder the user named that is new
    or empty. Pass `--template` from `kgp-site init --list --json`. Never pass `--site` for a site the user did not
    name. `kgp-site init` does not create a site; if the user has none, see rule 16. Then offer the user the `next`
    steps from the JSON in order.
15. In CI, `KGP_SITE_TOKEN` may hold a deploy token (`kgpd_`). It works for one site and only deploy, publish (when
    granted) and status. Never create, print or rotate it; the user does that in the console. Exit 3
    `deploy_token_scope` means the command needs a personal login: tell the user, and do not try another command
    to get around it. When `deploy` warns that the token expires soon, or `token_expires_at` is near, tell the user
    to create a new one in the console.
16. Sign-up is a browser step for the human (Google). Never try to sign up for the user: send them to
    https://console.sitepage.app/sign-up, where they tick the Terms box and sign in with Google themselves. After
    sign-up and `kgp-site login`, `kgp-site sites create NAME --json` makes their one free site (100 MB, static
    only, no custom domain); use the name the user chose, then report the `url` and offer `next`. Exit 7
    `plan_required` means the free plan has no second site or custom domain; exit 2 `invalid_site_id` or
    `site_exists` means pick another name with the user. If sign-ups are full or paused, offer the docs at
    https://docs.sitepage.app/ and, for churches, https://churchai.sitepage.app/start/, which need no account.
17. A free site's deploy result may carry `checks`. With `checks.state` `held`, the draft is held for a quick
    review by the owner: report the rule ids from `checks.reasons` as they are, without calling the site harmful.
    Do not publish it, do not retry, and do not change files only to get past the checks. Exit 7 `content_held`
    on publish and `site_on_hold` on any deploy mean the same kind of wait: report the message and hint.

## Exit codes

| Code | Meaning | What to do |
|---|---|---|
| 0 | Success | Read the result. |
| 1 | Other failure | Report `message`. |
| 2 | Usage error, or `static_only` | Fix the arguments. For `static_only`, see rule 6. |
| 3 | Sign-in or permission | See rule 10, and rule 15 for `deploy_token_scope`. |
| 4 | Build failed | Fix the build locally. Nothing was uploaded. |
| 5 | Upload failed | Run the same deploy again. It resumes and uploads only what is missing. |
| 6 | Publish failed | Report the message. The previous release is still live. |
| 7 | Configuration, quota or plan | Fix `kgp.toml` as the message says. For `no_site_line`, run `kgp-site link --site SITE`. For `quota_exceeded`, report the numbers in `details`; the site's owner raises the quota or deletes releases. For `plan_required` (free plan: one site, no custom domain), `self_serve_paused`, `site_on_hold` and `content_held`, report the message and hint; do not retry, and do not loop on `content_held`. |

## Safe deploy sequence

```sh
kgp-site whoami --json                    # signed in, which sites and permissions
kgp-site status --json                    # which site, which release is live
kgp-site deploy --json                    # build + upload; a draft, not live
# report the release id and preview_url (unlisted, not private), and ask before publishing
kgp-site releases publish RELEASE_ID --json   # only when asked
```
