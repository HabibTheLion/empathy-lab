# Source migration notes

Source files previously stored at the root are grouped by responsibility.
Experience hash routes, media resources, facts and success rules are preserved.
Published PDFs moved from `output/pdf/` to `downloads/`, with active references
updated accordingly.

| Previous file                  | Maintained location                         |
| ------------------------------ | ------------------------------------------- |
| `app.js`                       | `src/app.js`                                |
| `data.js`                      | `src/content/experiences.js`                |
| `dyslexia-data.js`             | `src/experiences/dyslexia/content.js`       |
| `dyslexia.js`                  | `src/experiences/dyslexia/scenario.js`      |
| `dyslexia-v2.js`               | `src/experiences/dyslexia-v2/scenario.js`   |
| `vision2-data.js`              | `src/experiences/vision2/content.js`        |
| `vision2.js`                   | `src/experiences/vision2/scenario.js`       |
| `vision2-plates.js`            | `src/experiences/vision2/plates.js`         |
| `vision2-help.js`              | `src/experiences/vision2/color-guide.js`    |
| `alldyssim-engine.js`          | `src/shared/dyslexia-simulator/engine.js`   |
| `alldyssim.js`                 | `src/shared/dyslexia-simulator/controls.js` |
| `excom-data.js`                | `src/experiences/excom/content.js`          |
| `excom-audio.js`               | `src/experiences/excom/audio.js`            |
| `excom-text.js`                | `src/experiences/excom/text.js`             |
| `excom.js`                     | `src/experiences/excom/scenario.js`         |
| `experience-video.js`          | `src/shared/video-intro.js`                 |
| `experience-video-registry.js` | `src/content/video-introductions.js`        |
| `styles.css`                   | `styles/base.css`                           |
| `home.css`                     | `styles/home.css`                           |
| `vision2.css`                  | `src/experiences/vision2/styles.css`        |
| `dyslexia.css`                 | `src/experiences/dyslexia/styles.css`       |
| `dyslexia-v2.css`              | `src/experiences/dyslexia-v2/styles.css`    |
| `excom.css`                    | `src/experiences/excom/styles.css`          |
| `alldyssim.css`                | `src/shared/dyslexia-simulator/styles.css`  |
| `experience-video.css`         | `src/shared/video-intro.css`                |
| `visual.css`                   | `styles/visual.css`                         |
| `auditory.css`                 | `styles/auditory.css`                       |
| `challenge.css`                | `styles/challenge.css`                      |
| `motricity.css`                | `styles/motricity.css`                      |
| `catalog.css`                  | `styles/catalog.css`                        |
| `product.css`                  | `styles/product.css`                        |
| `travel-choose.css`            | `styles/travel/choose.css`                  |
| `travel-error.css`             | `styles/travel/error.css`                   |
| `travel-home.css`              | `styles/travel/home.css`                    |
| `travel-options.css`           | `styles/travel/options.css`                 |
| `travel-review.css`            | `styles/travel/review.css`                  |
| `travel-romantic.css`          | `styles/travel/romantic.css`                |

Vision #2 movement and resizing were extracted into `src/shared/dialog-window.js`.
The original PDFs in `output/pdf/` are archived copies; only the copies in
`downloads/` are maintained and published.

Historical notes remain locally in `docs/history/` and `doc/`, excluded from the
repository. Historical generators may still refer to the previous paths.

This delivery preserves the legacy router and does not convert all global
interfaces to ES modules. Some interface copy remains in templates; its location
is documented. These areas can be migrated gradually with dedicated tests.
