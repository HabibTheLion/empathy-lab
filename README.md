# A11y Empathy Lab

A static workshop website about barriers to digital accessibility, built with
HTML, CSS and JavaScript. No browser runtime dependencies need to be installed.
Workshop content and developer documentation are in English.

## Get started in five minutes

Requirements: Node.js 22 or later and npm. From the repository root:

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:8000/. To use another port: `npm run dev -- 8001`.
The server listens only on your local computer. Press Ctrl+C to stop it.
You can also run the website without installing development tools: `node serve.mjs`.

## Commands

| Command                | Purpose                                                             |
| ---------------------- | ------------------------------------------------------------------- |
| `npm run dev`          | Local HTTP server with audio/video byte-range support               |
| `npm run check`        | Check JavaScript syntax, local resource paths and publishable files |
| `npm test`             | Run all JavaScript workshop test suites                             |
| `npm run format`       | Apply consistent formatting with Prettier                           |
| `npm run format:check` | Check formatting without changing files                             |
| `npm run build`        | Create `dist/`, the only directory to publish                       |

The build copies explicitly included files; it does not compile JavaScript.
Do not open `index.html` by double-clicking it: ExCom loads its audio over HTTP.

## Project layout

| Location              | Responsibility                                                   |
| --------------------- | ---------------------------------------------------------------- |
| `src/app.js`          | Routing and legacy Figma, travel and shopping screens            |
| `src/content/`        | Base experience data and shared video introductions              |
| `src/experiences/`    | Content, behavior and styles for each newer scenario             |
| `src/shared/`         | Introduction player, simulations and movable/resizable dialogs   |
| `styles/`             | Global styles, legacy introduction screens, travel and shopping  |
| `assets/`             | Images, fonts, video, audio and metadata required by the website |
| `downloads/`          | Participant-facing PDF downloads                                 |
| `tests/`              | Automated checks                                                 |
| `scripts/`            | Validation and publication preparation tools                     |
| `config/publish.json` | Explicit list of published files and directories                 |
| `docs/`               | Current developer documentation                                  |

The local `doc/` directory retains design references, historical generators and
validation materials. `output/`, `tmp/` and `docs/history/` are local archives,
excluded from the repository and the published website. Reference data required
by the tests is stored in `tests/fixtures/`.

## Guides

- [Architecture and module interfaces](docs/architecture.md)
- [Editing content and resources](docs/editing-content.md)
- [Adding an experience](docs/adding-experience.md)
- [Automated and manual testing](docs/testing.md)
- [GitHub Pages deployment and rollback](docs/deployment.md)
- [Source migration notes](docs/migration.md)

## Educational scope and publication

The simulations illustrate barriers; they do not reproduce every individual's
experience and are not clinical tests. Preserve intentional workshop barriers
when changing accessibility behavior. Exercise orders, bookings and payments
are fictional.

Auditory #1 opens a SharePoint link that may require organizational access.
Tunnel Vision opens Kuula. The Parkinson scenario relies on an external browser
extension installed and configured separately.

Before public release, review rights to media and trademarks, organizational
links and appropriate educational notices. This repository does not grant a
general license to third-party media.
