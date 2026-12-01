# About this repository

This repository holds the published build of the SitePage CLI (`kgp-site`, npm `@kgprodesign/site-cli`): the
bundled `dist/index.js`, its docs and its package manifest. The source of record is KG ProDesign's private
repository. Each release is tagged here, and `.github/workflows/publish.yml` publishes that tag to npm with a
provenance attestation, so you can check that the package on npm was built from this commit.

Issues and pull requests are welcome for the docs (`README.md`, `AGENT-USAGE.md`, `CONTRACT.md`). Code changes are
ported to the private source by the maintainer, so open an issue that describes the change rather than editing
`dist/index.js`. See CONTRIBUTING.md in the KGProDesign organization for the DCO sign-off.

The CLI is MIT-licensed open tooling. The SitePage platform it deploys to is a hosted service.
