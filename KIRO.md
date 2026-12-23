# Developer handoff

Read [README.md](README.md), then [docs/architecture.md](docs/architecture.md).
This is an existing static website. Preserve its routes, English workshop content,
resources and intentional educational barriers.
Write all source code comments and maintained developer documentation in English.

Before changing behavior, run `npm test`. After making changes, run
`npm run check`, `npm test` and `npm run format:check`, then verify the affected
flow in a browser. Publish only `dist/`, produced by `npm run build`.

Historical generators in `doc/` may use old paths. Do not run them without
updating their inputs and outputs. The current global JavaScript interfaces
are documented in `docs/architecture.md`.
