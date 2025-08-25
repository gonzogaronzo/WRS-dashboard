# WRS Teacher Hub (Prototype)

Static HTML/CSS/JS dashboard for navigating your Wilson Reading System® tools.

## Pages
- `index.html` – Main dashboard
- `assessment.html` – WADE, Dictation, HFW, Fluency/Comp placeholders
- `lesson-plan.html` – Lesson generator placeholders
- `resources.html` – Link out to PDFs, Sheets, and Readers
- `group*.html` – Group hubs (1–6)

## Hooking up actions
Buttons include `data-demo` handlers that currently `alert(...)`.
Replace with your real endpoints (Apps Script, REST API, etc.).

Example:
```html
<button class="button" onclick="fetch('YOUR_SCRIPT_URL',{method:'POST',body:JSON.stringify(payload)})">Generate</button>
```

## GitHub Pages
1. Create a repo and add these files to the root (or keep this folder structure).
2. Commit and push.
3. In repo settings → Pages → Deploy from branch → `main` / `/root`.
4. Visit `https://<you>.github.io/<repo>/`.

## Google Sites
- Add a section and use the "Embed → Website" option with the deployed URL
  (or host on Drive/Apps Script web app if preferred).

---

© 2025 • Prototype UI for internal use. Not affiliated with or endorsed by Wilson Language Training®.