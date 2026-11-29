# GitHub Pages

## Site configuration

This repository is a static site. GitHub Pages should serve the `master` branch from the repository root (`/`). The root `index.html` is the homepage; there is no package installation or build command.

## Enable or verify publishing

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Select branch `master` and folder `/ (root)`, then save.
4. Check the Pages status and deployment workflow in the **Actions** tab.
5. Open the published site:
   [https://nareshgrampalli-coder.github.io/Claude-Certified-Associate-Foundations-CCAO-F/](https://nareshgrampalli-coder.github.io/Claude-Certified-Associate-Foundations-CCAO-F/)

GitHub Pages publishes updates after changes reach the configured branch. Allow the workflow to finish before diagnosing a stale site.

## Troubleshooting

- **404 at the site root:** confirm Pages is enabled for `master` and `/ (root)`, and that `index.html` exists at the repository root.
- **A deployment failed:** open the latest Pages workflow in **Actions** and inspect the failed job's logs.
- **A page is stale:** check the deployment status, then reload after the latest deployment succeeds.
- **A Markdown file does not render:** ensure the browser page fetches the correct file under `docs/content/`; GitHub Pages paths and filename capitalization must match.

The current site uses plain HTML, CSS, JavaScript, and Markdown. The exam fetches the seven proportional question-bank files and the Markdown renderer from a CDN, so the browser needs network access to load them.
