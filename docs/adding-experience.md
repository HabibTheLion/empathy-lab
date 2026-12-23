# Adding an experience

1. Create `src/experiences/<id>/content.js`, `scenario.js` and `styles.css`.
2. Choose a unique ID. Load the content before the scenario in `index.html`.
3. Register the card in `window.A11Y_EXPERIENCES`. Preserve the existing card order unless intentionally changing it.
4. Add its ID to the card list in `home()` in `src/app.js`.
5. Add routes and state/media cleanup to the router. Existing newer scenarios provide examples of `render(stage)`.
6. Add an introduction to `src/content/video-introductions.js` if using the shared player. Check introduction precedence in the router.
7. Add resources under `assets/<id>/`, PDFs under `downloads/`, and the stylesheet link in `index.html`.
8. Add tests for the actual behavior. Update the expected introduction list when applicable.
9. Check keyboard navigation, back/forward navigation, reset, small screens and media stopping when leaving a page.

The build automatically includes files under `src/`, `assets/` and `downloads/`.
A new top-level directory must be explicitly added to `config/publish.json`.
Keep media generation tools out of participant-facing flows.
