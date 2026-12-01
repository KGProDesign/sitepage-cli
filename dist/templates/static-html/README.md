# SitePage starter: static HTML

## Give this to your AI

Working with a coding agent in this folder? Give it this:

> This folder is a SitePage starter. Read AGENTS.md first and follow its rules. There is no build step: the site
> is the `public/` folder. When I ask you to put it online: check `kgp-site whoami --json`, link the folder with
> `kgp-site link --site SITE --json` if kgp.toml has no site line, then run `kgp-site deploy --json` and tell me the
> release id. Publish only when I say so.

### No coding tool? Paste this into any chat assistant

> Read https://docs.sitepage.app/llms.txt and help me put this website online with SitePage, one step at a time.
> I am not a developer. Tell me each command to run, wait for me to paste the result, and never ask for my token.

## Start

```sh
npx @kgprodesign/site-cli init --template static-html my-site
```

Or click "Use this template" on GitHub. No install and no build: open `public/index.html` in a browser.

## Develop

Edit the files in `public/`. To see the site as a server sends it, run any static file server, for example
`python3 -m http.server 8080 -d public`, and open http://localhost:8080.

## Deploy

```sh
kgp-site login                  # once per computer
kgp-site link --site SITE       # once per folder: adds site = "SITE" to kgp.toml
kgp-site deploy                 # uploads a draft; publish it when you are happy
```

## Files

- `kgp.toml`: SitePage settings (publish folder `public`, no build command). `kgp-site link` adds the site line.
- `public/_headers`: response headers, including a strict Content-Security-Policy. No inline styles or scripts.
- `AGENTS.md`: the rules for AI tools. Small generated pointer files load it for tools that look for another name.
  Do not edit them by hand.

## Restyle

All colours, fonts and spacing are custom properties at the top of `public/styles.css`, between
`/* tokens:start */` and `/* tokens:end */`. Change them there and the whole site follows, in light and dark mode.

## Deploy anywhere

There is no build: the site is the `public/` folder, plain static files that any static host can serve.

- SitePage (shortest path): `kgp-site deploy` (after `kgp-site link --site SITE`).
- GitHub Pages: publish the `public/` folder with a Pages workflow.
- Netlify: no build command, publish directory `public` (`public/_headers` works there as is).
- Cloudflare Pages: no build command, output directory `public`.

## Next steps

- Deploy a draft with `kgp-site deploy`.
- Read the hosting guide: https://docs.sitepage.app/

## License

MIT, KG ProDesign LLC. See `LICENSE`.
