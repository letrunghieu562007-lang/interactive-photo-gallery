# Interactive Photo Gallery

JavaScript Week 2 — Web Design for Everybody.

Open `index.html` after extracting all files. Hover over any thumbnail to display its image and alt text in the main panel. Move away to restore the default background and message. Tab/Shift+Tab also support keyboard previews.

## Implementation
- `upDate(previewPic)` logs the event, alt text and source, and changes the `#image` text and background image.
- `unDo()` restores `url("")` and the exact default message.
- No external libraries or image requests are required.

The supplied archive did not contain the exact assignment starter. This standalone implementation follows the provided assignment instructions, using the Week 2 `this_second_example` as a conceptual reference and three local course photos from `JS-week4-code_with_me_examples/parks.html`. Photos were resized and converted to JPEG for web delivery. Course materials credited to Colleen van Lent.

## Testing
JavaScript syntax check passed. Chromium DOM tests passed with inline copies of the same HTML/CSS/JS and image data at 1280 and 360 px widths: initial state, each image, mouseout, repeated transitions, keyboard focus/blur, logs, and no JS errors or horizontal overflow. Direct local file and local HTTP navigation were blocked by the test environment, so verify the extracted site in your own browser and again after GitHub Pages deployment.

## Publish
Upload `index.html`, `css/`, `js/`, and `images/` to the root of a GitHub repository. Enable GitHub Pages from the main branch and root folder. Open the published URL and verify all three previews before submitting it.
