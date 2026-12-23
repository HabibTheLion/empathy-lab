# Editing content

## Find the right file

| Change                                                                        | File                                                             |
| ----------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Legacy introduction data, SharePoint/Kuula destinations, travel/shopping data | `src/content/experiences.js`                                     |
| Video introduction, sources, transcript or PDF for any of the eight cards     | `src/content/video-introductions.js`                             |
| Dyslexia email, answers and instructions                                      | `src/experiences/dyslexia/content.js`                            |
| Dyslexia V2-specific configuration                                            | `src/experiences/dyslexia-v2/scenario.js`                        |
| Vision #2 products, clues and assignments                                     | `src/experiences/vision2/content.js`                             |
| Vision #2 plate bank                                                          | `src/experiences/vision2/plates.js` and `assets/vision2/plates/` |
| Color guide copy and validation                                               | `src/experiences/vision2/color-guide.js`                         |
| ExCom meeting, questions and answers                                          | `src/experiences/excom/content.js`                               |

## Resources

Place media in a descriptive subdirectory of `assets/`. Use exact filename case
and avoid spaces in new filenames. Content paths are relative to the website
root, for example `assets/video/vision2/poster.jpg`. Downloadable PDFs belong in
`downloads/`. Preserve VTT captions and transcripts when replacing a video.

Changing the ExCom dialogue requires regenerating and checking its audio and
manifest. Editing only the text would make the workshop materials inconsistent.
Historical generators are not a maintained production pipeline. Tests detect
inconsistencies between the current dialogue, timing and existing audio.

## Example: update a Vision #2 instruction

1. Edit `request` in `src/experiences/vision2/content.js`.
2. If the task changes, also review `tasks`, `products`, clues and the solution.
3. Update test expectations only when the intended educational behavior changes.
4. Run `npm run check` and `npm test`, then complete the flow in a browser.
5. Update the corresponding PDF in `downloads/` if needed.

Some interface text remains in templates in the relevant `scenario.js` file.
Edit that file when necessary; do not create an unused second content source.
