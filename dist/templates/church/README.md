# Church website starter

## Give this to your AI

Working with a coding agent in this folder? Give it this:

> This folder is a church website starter. Read AGENTS.md first and follow its rules, especially the church
> content rules. Install with `npm install` and run `npm run dev` to see it locally. When I ask you to put it
> online: check `kgp-site whoami --json`, link the folder with `kgp-site link --site SITE --json` if kgp.toml has no
> site line, then run `kgp-site deploy --json` and tell me the release id. Publish only when I say so.

### No coding tool? Paste this into any chat assistant

> Read https://churchai.sitepage.app/llms.txt and help me set up this church website and add our reviewed
> sermons, one step at a time. I am not a developer. Tell me each command to run, wait for me to paste the result,
> and never ask for my token.

A website for your church: home, plan a visit, giving and a sermon archive. Each sermon page shows the video, the
scripture, a short summary and the small-group discussion guide, and only sermons a person has reviewed appear.

## Start

Needs Node 22 or later (Astro 7 asks for 22.23.4 or later).

```sh
npx @kgprodesign/site-cli init --template church my-church
cd my-church
npm install
npm run dev
```

Or click "Use this template" on GitHub, then `npm install`. `npm run dev` shows the site at
http://localhost:4321 while you work.

## Your church details

Edit `site.config.json`:

- `church_name`: shown in the header, the footer and the page titles.
- `service_times`: one line per service, for example `"Sunday 10:30"`.
- `address`: where people find you.
- `give_url`: the page of your giving provider. The Give page only links there.
- `studytheword_slug`: your church's StudyTheWord.app name. Leave it `null` to hide the Connect page.

Every value in the file is an example. Replace them all before you go live.

## Your sermons

One folder per sermon in `src/content/sermons/`, named by date and a short name, for example
`2026-02-01-the-good-shepherd/`. Each folder holds a sermon package in the open sermon package format:

- `sermon.md`: front matter (`spec`, `title`, `date`, `speaker`, optional `series`, `scripture`, `bible_version`,
  `language`, optional `media` with `video_url` and `audio_url`, `status`, `reviewed_by`, `reviewed_at`,
  `generated`), then the summary.
- `discussion.md` (optional): the small-group guide, with the sections Read, Big idea, Questions and This week.

Only packages with `status: reviewed` or `status: published` and an empty `generated` list appear on the site.
The build prints a `[sermons] skipped` line for each other one, and a mistake in the front matter stops the build
with the file and field named.

The example folder `2026-01-04-example-the-lord-is-my-shepherd` is invented. Delete it when you add your first
sermon.

## Connect with StudyTheWord.app (optional)

Set `studytheword_slug` in `site.config.json` to show your church's StudyTheWord.app page on `/connect/`, with a
"Connect" link in the menu. The site reads nothing from StudyTheWord.app: it is an embed you turn on.

## Church content rules

- Publish a sermon package only after a person has reviewed it: `status` is `reviewed` or `published` and
  `generated` is empty. Never change `status`, `reviewed_by` or `generated` yourself.
- Never write or rewrite sermon content: summaries, discussion guides, prayers or pastoral advice. You may change
  layout, styles and `site.config.json` when asked.
- No member data: no prayer requests, congregant names, phone numbers, email addresses or photos of people in this
  site. Member data stays in StudyTheWord.app.
- Quote scripture only from the package's `bible_version` and within its licence.

## Giving

`/give/` links to your giving provider (`give_url`). This site never handles payments.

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
- `AGENTS.md`: the rules for AI tools, with the church content rules. Small generated pointer files load it for
  tools that look for another name. Do not edit them by hand.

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

- Add your first reviewed sermon package. Guide: https://churchai.sitepage.app/start/
- Send this week's study to your groups with Study The Word: https://studytheword.app
- Deploy a draft with `kgp-site deploy`.

## License

MIT, KG ProDesign LLC. See `LICENSE`.
