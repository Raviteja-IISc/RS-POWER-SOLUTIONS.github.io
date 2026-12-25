# RS Power Solutions — website redesign

Target: https://github.com/Raviteja-IISc/RS-POWER-SOLUTIONS.github.io
Live URL after you deploy: https://raviteja-iisc.github.io/RS-POWER-SOLUTIONS.github.io/

## Preview and deploy
Extract this ZIP and open index.html. The site and lab work entirely with local static HTML, CSS and JavaScript. No dependencies, environment variables, database or API keys are required.

1. Create a backup or redesign branch before changes.
2. Copy the supplied files into the existing repository root. Keep unrelated useful files/assets. Include .nojekyll, and merge .gitignore patterns into your existing ignore file as appropriate. The old HTML files that overlap with the package are replaced; review all the changes.
3. On GitHub, check for both Yoga.html and yoga.html (case-sensitive). Both old routes should point to the personal Yoga page. The supplied lowercase yoga.html is the replacement; if the uppercase Yoga.html exists separately, paste the same contents into it using GitHub's editor. Avoid duplicate case-only files on Windows. AIProjects.html and writing.html are simple legacy navigation pages to the personal site.
4. Test desktop/mobile layout, the sample data and each calculator in your browser. Update the public contact and links as needed.
5. Review the branch before merging into the Pages source branch. Confirm Settings → Pages points to the branch/folder containing index.html (or preserve your existing working deployment workflow).

## What changed
- RS Power Solutions is described as a developing independent technology initiative, with technology concepts and educational demonstrations.
- AI automation, electronics, embedded IoT, solar feasibility and engineering education are clearly separated.
- Unverified project volumes, customer case studies, ISO certification, placeholder phone/email, fake contact form success and localhost iframe have been removed.
- The public contact is a direct email draft link, not a fake submission form. Yoga and books are hosted on Ravi's personal site.
- Future concepts (RS Intelligence, Energy Monitor) are clearly marked as concepts. No commercial claims, pricing or booking system have been published.

## Working Engineering Lab
Open lab.html.
- PowerLab: ideal steady-state CCM buck/boost duty, average and peak inductor current, ripple, inductance and ideal capacitance. Does not model losses, ESR, saturation, transient performance, insulation or compliance.
- TestLab: parse simple numeric CSV with time_s,voltage_v,current_a headers, show peak absolute voltage/current, maximum signed instantaneous power, signed trapezoidal energy integral, time span, sample count and waveform chart. Load a synthetic example, import a local CSV and export a plain-text summary. Limit 1 MB, 20,000 measurement rows. A calculation-only prototype, not an AI service; input remains within the browser.
- Solar Estimator: preliminary energy-based kWp estimate, rounded module count, DC capacity and approximate daily energy. No shading, local climate/site, electrical, structural, storage, grid or permitting analysis.

Never use confidential employer data. Engineering figures are educational only; verify them independently before physical or commercial use. Real AI integration would need a properly secured backend, validated engineering calculations, human review, and permissions. Never add API keys to this static site.

## Repository hygiene
Both public repositories list .env and venv/. If .env contains credentials, rotate or revoke them with the provider and remove the file from tracking; .gitignore does not remove already tracked files or Git history. Consider cleaning history when appropriate and removing virtual environments/cache files from Git tracking, while keeping local copies. Do not delete your history or source assets without a backup.

## Verification
Static checks for HTML page links, local files and anchors passed. JavaScript syntax checks passed. Unit test cases verified the 48 V → 12 V buck example (25%, 60 µH, 15.625 µF), boost example (75%, 15 µH), CSV energy/peak calculations and invalid-input handling, plus solar module sizing. Full rendered/mobile visual QA, actual browser file export and live external links were not verified because local browser execution and local preview access were unavailable. Test these on your browser before publishing.
