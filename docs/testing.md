# Testing

## Automated checks

```sh
npm run check
npm test
npm run format:check
npm run build
```

`check` validates script syntax, literal local resource paths in the sources,
CSS URLs, file existence and exact filename case. Existing scenario tests also
cover dynamically constructed paths; static analysis cannot prove every possible
flow. `build` uses an explicit inclusion list and rejects symbolic links.

Each `.cjs` suite runs in an isolated process from the project root. The suites
cover introductions, Dyslexia, simulations, all 24 Vision #2 plates, the unique
catalogue solution, audio controls, transcripts and ExCom scoring.

The navigation integration test loads scripts in browser entry order and renders
38 routes. It checks home cards and dynamic resources under a project URL prefix.
Media mounting is stubbed in this test and requires separate browser checks.

The historical Python audio mixing test requires NumPy and production WAV files
in `tmp/`. It remains an optional generation test, outside standard CI.

## Manual checks before publication

- Open all eight cards and introductions; check captions and downloads.
- Complete the travel, shopping, Dyslexia, Vision #2 and ExCom flows.
- Vision #2: test an incorrect answer, Clear, a correct answer, palette access,
  close/reopen reset, mouse/keyboard movement and resizing, small screens and zoom.
- Check that audio stops when leaving an experience.
- Check keyboard focus, forms and closing the modal with Escape.
- Test the published directory under a project prefix such as `/empathy-lab/`.
- Check SharePoint, Kuula and the Parkinson extension separately with the necessary access.

To preview the build, run `node serve.mjs 8002 dist`, then open
http://127.0.0.1:8002/. The local server accepts the directory to serve as the
second argument after the port.
