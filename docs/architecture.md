# Architecture

## Runtime

`index.html` is the entry point. It loads stylesheets and classic scripts in an
explicit order. `src/app.js` loads last and starts the router. Image and download
paths resolve relative to `index.html`; font URLs in CSS resolve relative to
their stylesheet.

Routes use `#/…`, allowing deployment under `/empathy-lab/` without server-side
rewrites. Do not replace these links with root-relative `/…` paths.

## Interfaces between files

| Producer                                                  | Interface exposed                                                     |
| --------------------------------------------------------- | --------------------------------------------------------------------- |
| `src/content/experiences.js`                              | `window.A11Y_EXPERIENCES` and catalogue/travel data                   |
| `src/experiences/dyslexia/content.js`                     | `A11Y_DYSLEXIA_CONTENT` and the Dyslexia card                         |
| `src/experiences/dyslexia/scenario.js`                    | `A11Y_CREATE_DYSLEXIA_EXPERIENCE`, `A11Y_DYSLEXIA`                    |
| `src/experiences/vision2/content.js`                      | `A11Y_VISION2_CONTENT` and the Vision #2 card                         |
| `src/experiences/vision2/scenario.js`                     | `A11Y_VISION2.render(stage)`, `simulateColor(hex)`                    |
| `src/experiences/vision2/plates.js`                       | `A11Y_VISION2_PLATES`                                                 |
| `src/shared/dialog-window.js`                             | `A11Y_DIALOG_WINDOW.center(dialog)` and `resetSize(dialog)`           |
| `src/experiences/vision2/color-guide.js`                  | `A11Y_VISION2_HELP.render()` and `reset()`                            |
| `src/shared/dyslexia-simulator/`                          | UMD engine and `A11Y_ALLDYSSIM`                                       |
| `src/shared/video-intro.js`                               | `A11Y_VIDEO_INTRO.create(config)`                                     |
| `src/experiences/dyslexia-v2/scenario.js`                 | Shared scenario instance, `A11Y_DYSLEXIAV2`                           |
| `src/experiences/excom/content.js`, `audio.js`, `text.js` | Data, scoring and Node-testable UMD engines                           |
| `src/experiences/excom/scenario.js`                       | `A11Y_EXCOM.render(stage)` and the Auditory #2 card                   |
| `src/content/video-introductions.js`                      | `A11Y_VIDEO_CONFIGS`, `A11Y_VIDEO_INTROS` for all eight introductions |

Tests also check the script order in `index.html`. Global interfaces remain in
place to support gradual migration while preserving UMD engines and tests.
The project has not yet been converted to ES modules.

## Responsibilities

`content.js` files define facts, instructions, questions and answers. `scenario.js`
files manage state, rendering and events. Experience-specific styles remain with
their experience. The legacy `src/app.js` router retains travel and shopping
screens; extracting them later should include flow tests.

The Vision #2 modal keeps its answer validation in `color-guide.js`. Movement
and resizing are shared in `dialog-window.js`: add `data-resizable-window` to the
`<dialog>`, `data-dialog-move` to its move handle, and `data-dialog-resize` to its
resize handle. The component constrains position and size to the viewport,
supports arrow keys and uses Home to center the window or restore its size.
Positioned dialogs use `.dialog-window-positioned`.

The final video introductions are configured in `src/content/video-introductions.js`.
They override some older introductions retained in scenario files for compatibility.
Edit the final configuration to change the introduction shown to users.
