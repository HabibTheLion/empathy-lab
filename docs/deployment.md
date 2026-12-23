# GitHub Pages

## Before the first deployment

This source reorganization did not create or configure a remote repository.
The suggested repository name is `empathy-lab`, which would give the URL
`https://habibthelion.github.io/empathy-lab/` if that name is chosen.
GitHub Free requires a public repository for Pages.

Before making the content public, review rights to images, media and trademarks,
as well as links to organizational resources.

## Initial setup

1. Create or select the GitHub repository and push the maintained source files.
2. Check that `.gitignore` excludes `doc/`, `output/`, `tmp/`, historical archives and `node_modules/`.
3. In repository settings, open **Pages** and select **GitHub Actions** as the source.
4. The `.github/workflows/pages.yml` workflow checks and prepares the website, then
   publishes only `dist/` on pushes to `main` or manual runs from `main`.
5. Check the URL shown by the deployment and complete the manual checks.

The repository contains source code, tests and documentation. The public website
contains only files allowed by `config/publish.json`. The build creates `.nojekyll`
in `dist/`. This workflow requires no personal access token or cloud secret.
Do not upload the entire old directory by drag-and-drop: large presentations
and ZIP archives are not part of the website.

## Routine updates

Create a branch, edit locally, run the checks, open a pull request, review the
changes, then merge into `main`. CI validates pull requests without publishing
them. Merging triggers Pages deployment.

## Rollback

Create a commit that reverts the faulty change (`git revert <commit>`), then
follow the same review and merge process. The workflow republishes the corrected
version. Avoid rewriting shared history with a force push.

## Troubleshooting

- Website returns 404: check the Pages source, `main` branch and workflow result.
- Missing resource: check its relative path and exact filename case; `npm run check` helps diagnose issues.
- Missing PDF: check its location in `downloads/` and the scenario configuration.
- SharePoint is inaccessible: SharePoint permissions remain independent of GitHub Pages.
- Changes are not visible: check the latest deployment and reload without cache.

Reference: [GitHub Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
