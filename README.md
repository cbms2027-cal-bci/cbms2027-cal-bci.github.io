# IEEE CBMS 2027 Special Track Website

**Continual and Adaptive Learning for Biomedical Signals and Medical AI**  
*A dedicated focus on affective BCIs, EEG, and cross-subject/cross-session robustness*  
40th IEEE International Symposium on Computer-Based Medical Systems (23–25 June 2027 · Rome, Italy)

- **Live Track Website:** https://cbms2027-cal-bci.github.io/
- **Official CBMS 2027 CFP:** https://2027.cbms-conference.org/call-for-papers

## Repository Structure

```text
cbms2027-cal-bci.github.io/
├── index.html          # Main landing page (Scope, Topics, Dates, Organizers, PC)
├── css/
│   └── style.css       # Theme styles (Rome Colosseum editorial palette)
├── js/
│   └── main.js         # Topic filtering, CFP copy, and TOPICS / PC_MEMBERS data
├── img/                # Colosseum illustration and organizer portraits
└── README.md
```

## Local Setup, Editing & Debugging

### 1. Clone the Repository
```bash
git clone [https://github.com/cbms2027-cal-bci/cbms2027-cal-bci.github.io.git](https://github.com/cbms2027-cal-bci/cbms2027-cal-bci.github.io.git)
cd cbms2027-cal-bci.github.io
```

### 2. Run a Local Preview Server
Avoid opening `index.html` directly via `file://`, as relative paths and clipboard APIs behave more reliably over HTTP. Start any static server in the project root:

```bash
# Option A: Python 3 (built-in on macOS/Linux)
python3 -m http.server 8000

# Option B: Node.js
npx serve .
```

Open `http://localhost:8000` in your browser. Alternatively, use the **Live Server** extension in VS Code.

### 3. Debugging Tips
- **Browser DevTools (`F12` / `Cmd+Option+I`)**: Check the **Console** tab for JavaScript errors (especially after editing `js/main.js` arrays) and the **Network** tab to verify all `img/` assets return `200 OK`.
- **Responsive Check**: Use DevTools Device Toolbar (`Ctrl+Shift+M` / `Cmd+Shift+M`) to verify layout on mobile (`375px`), tablet (`768px`), and desktop (`1280px+`).
- **Cache Busting**: If CSS or JS changes do not appear immediately after deployment, perform a hard refresh (`Ctrl+Shift+R` / `Cmd+Shift+R`).

## Quick Customization for Co-Organizers

1. **Add remaining organizer photos**: Place `.jpg` portraits in `img/` and replace the monogram `<div class="avatar">...</div>` blocks in `index.html`.
2. **Update submission portal link**: Once CBMS 2027 publishes the official submission URL, update the primary CTA button and dates section in `index.html`.
3. **Edit Topics or Program Committee**: Update the `TOPICS` and `PC_MEMBERS` arrays directly in `js/main.js`.

## Collaboration & Deployment

This repository deploys automatically via **GitHub Pages** from the `main` branch (`/ (root)`).

```bash
# Always pull teammates' updates before making local edits
git pull origin main

# Stage, commit, and push your changes
git add .
git commit -m "Update organizer details and submission link"
git push origin main
```

Changes typically go live at https://cbms2027-cal-bci.github.io/ within 1–2 minutes after pushing. For quick single-line text edits, you can also press `.` on the GitHub repository page to edit directly in the browser.