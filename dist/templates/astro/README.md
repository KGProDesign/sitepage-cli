# SitePage starter: Astro

## Give this to your AI

Working with a coding agent in this folder? Give it this:

> This folder is a SitePage starter. Read AGENTS.md first and follow its rules. Install with `npm install` and
> run `npm run dev` to see it locally. When I ask you to put it online: check `kgp-site whoami --json`, link the
> folder with `kgp-site link --site SITE --json` if kgp.toml has no site line, then run `kgp-site deploy --json`
> and tell me the release id. Publish only when I say so.

### No coding tool? Paste this into any chat assistant

> Read https://docs.sitepage.app/llms.txt and help me put this website online with SitePage, one step at a time.
> I am not a developer. Tell me each command to run, wait for me to paste the result, and never ask for my token.

## Start

Needs Node 22 or later (Astro 7 asks for 22.23.4 or later).

```sh
npx @kgprodesign/site-cli init --template astro my-site
cd my-site
npm install
```

Or click "Use this template" on GitHub, then `npm install`.

## Develop

`npm run dev` serves the site at http://localhost:4321 and reloads as you edit. Pages are files in `src/pages/`,
the shared layout is `src/layouts/Base.astro`.

## Build

`npm run build` writes the finished site to `dist/`.

## Deploy

```sh
kgp-site login                  # once per computer
kgp-site link --site SITE       # once per folder: adds site = "SITE" to kgp.toml
kgp-site deploy                 # builds and uploads a draft; publish it when you are happy
```

## Files

- `kgp.toml`: SitePage settings (build command `npm run build`, publish folder `dist`). `kgp-site link` adds the
  site line.
- `public/_headers`: response headers, including a strict Content-Security-Policy. No inline styles or scripts.
- `AGENTS.md`: the rules for AI tools. Small generated pointer files load it for tools that look for another name.
  Do not edit them by hand.

## Restyle

All colours, fonts and spacing are custom properties at the top of `src/styles/global.css`, between
`/* tokens:start */` and `/* tokens:end */`. Change them there and the whole site follows, in light and dark mode.

## Deploy anywhere

`npm run build` puts the site in `dist/`. That folder is plain static files, so any static host can serve it.

- SitePage (shortest path): `kgp-site deploy` (after `kgp-site link --site SITE`).
- GitHub Pages: publish the `dist/` folder with a Pages workflow.
- Netlify: build command `npm run build`, publish directory `dist` (`public/_headers` works there as is).
- Cloudflare Pages: build command `npm run build`, output directory `dist`.

## Next steps

- Deploy a draft with `kgp-site deploy`.
- Read the hosting guide: https://docs.sitepage.app/

## License

MIT, KG ProDesign LLC. See `LICENSE`.
