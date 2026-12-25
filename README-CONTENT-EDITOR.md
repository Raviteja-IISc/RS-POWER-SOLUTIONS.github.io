# RS Power Solutions — editable site

This package is based on the earlier RS Power Solutions redesign. It keeps the same homepage, Engineering Lab (PowerLab, TestLab, Solar Estimator), design and legacy navigation pages, with a new one-file content workflow.

## One-time installation (GitHub Pages)
1. Back up your current repository or make a branch before replacing anything.
2. Extract this ZIP. Upload the **files inside it**, not the ZIP itself and not an enclosing directory, to the repository root:
   https://github.com/Raviteja-IISc/RS-POWER-SOLUTIONS.github.io
3. Upload these files together in the same commit: index.html, lab.html, style.css, script.js, content.js, content-model.js, render-content.js, editor.html, editor.css, editor.js, plus the legacy pages if you have not installed the redesign. Preserve existing images and unrelated useful files.
4. Include .nojekyll in the repository root; merge the supplied .gitignore rather than deleting existing rules. Keep your working Pages deployment settings. Do not make changes in the personal portfolio repository.
5. Wait for your GitHub Pages deployment to finish successfully (Actions tab). Open the live site and hard-refresh with Ctrl+F5 if your browser shows cached files.

Live site: https://raviteja-iisc.github.io/RS-POWER-SOLUTIONS.github.io/
Editor (after deployment): https://raviteja-iisc.github.io/RS-POWER-SOLUTIONS.github.io/editor.html

## Routine updates — no HTML files
1. Open editor.html from the live site (or inside the extracted folder if editing locally).
2. Use the sidebar to choose a section. Add/edit/reorder/remove entries, change their status or attach existing public links and images. Hidden entries remain in exported source, so do not include confidential data.
3. Click Download content.js. **Replace only content.js in the RS Power Solutions repository** and commit. If the browser downloads content (1).js, rename it to content.js before uploading.
4. Wait for deployment and refresh the live page. The editor always starts with the current content.js; use Import existing content.js to load an exported file or Save browser draft / Restore draft for local edits.

No sign-in, CMS backend, subscription or API credentials are needed for this editor. It is a static editing tool, not a direct GitHub publishing interface. Anyone can open the editor URL and modify a local copy, but visitors cannot publish changes to your GitHub repository without authorized repository access. The browser's draft is local and may be lost if cleared. Export your work regularly.

## Editable sections
- Brand identity, homepage hero, about/founder cards, technology strip
- Services / focus areas, capability bullet lists, status, photos and links
- Products and browser demos, projects and future concepts, descriptions, statuses, photos, links and optional anchors
- Development approach and roadmap, FAQs, resource cards for articles/videos/GitHub demos
- Contact details, LinkedIn, footer links and lab introduction

Images: upload them to images/ in the RS repository and use a matching relative path (or a valid HTTPS URL). For new content, use accurate status labels; the existing business initiatives are exploratory. Do not present concepts as operational products or commercial services unless actually ready and authorized.

Project anchors: preserve testlab-product and iot-product if services link to them, or update the corresponding service links when removing/hiding those projects. The editor checks for invalid/duplicate anchors and broken homepage fragment links. Use lab.html#powerlab, lab.html#testlab and lab.html#solar to link to the calculators.

The original static page remains as a fallback if content scripts cannot load or content is invalid. That fallback will show the original starter content until scripts work again, not your newest edits. Never use the editor to store private information, API keys, customer data or proprietary employer materials. Calculator formulas, controls, warnings and sample generation remain in the original script.js and lab.html, not editable content.

## Verification
Original calculator script is byte-for-byte unchanged. All JavaScript passes syntax checking. Tested the data validation, JSON import/export serialization round-trip, default and updated rendering, adding a service, editing a title and draft handling in a simulated DOM. Checked that every included HTML page has unique IDs and all local script/style dependencies exist. Chromium's executable was unavailable, so actual desktop/mobile rendering, browser download behavior and live deployment are not confirmed. Preview locally and verify after deployment before relying on changes.
