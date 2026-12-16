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
│   └── main.js         # Progressive topic filtering, mobile menu, dialog, and CFP copy
├── img/                # Colosseum illustration and organizer portraits
└── README.md
```

## Local Setup, Editing & Debugging

### 1. Clone the Repository
```bash
git clone https://github.com/cbms2027-cal-bci/cbms2027-cal-bci.github.io.git
cd cbms2027-cal-bci.github.io
```

### 2. Run a Local Preview Server
Avoid opening `index.html` directly via `file://`, as relative paths and clipboard APIs behave more reliably over HTTP. Start any static server in the project root:

```bash
# Option A: Python 3 (if installed)
python3 -m http.server 8000

# Option B: Node.js
npx serve . --listen 8000
```

Open `http://localhost:8000` in your browser. Alternatively, use the **Live Server** extension in VS Code.

### 3. Debugging Tips
- **Browser DevTools (`F12` / `Cmd+Option+I`)**: Check the **Console** tab for JavaScript errors (especially after editing `js/main.js`) and the **Network** tab to verify all `img/` assets return `200 OK`.
- **Responsive Check**: Use DevTools Device Toolbar (`Ctrl+Shift+M` / `Cmd+Shift+M`) to verify layout on mobile (`375px`), tablet (`768px`), and desktop (`1280px+`).
- **Cache Busting**: If CSS or JS changes do not appear immediately after deployment, perform a hard refresh (`Ctrl+Shift+R` / `Cmd+Shift+R`).

## Quick Customization for Co-Organizers

1. **Update organizer photos**: Replace the relevant portrait in `img/` and update its `<img>` element in `index.html`. Keep explicit dimensions, `loading="lazy"`, and descriptive `alt` text.
2. **Update submission portal link**: Once CBMS 2027 publishes the official submission URL, update the primary CTA button and dates section in `index.html`.
3. **Edit Topics or Program Committee**: Edit the static cards inside `#topicsGrid` and `#pcGrid` in `index.html`. On each topic, `data-categories` is a space-separated list using `continual`, `bci`, and/or `trustworthy`; JavaScript filters those existing cards. Keep the initial All Topics count in sync when adding or removing topics.
4. **Update CFP details**: When dates or the track title change, update the page, metadata, and `CFP_SUMMARY` in `js/main.js` together.
5. **Journal extensions**: Publish journal names and special-issue details only after the arrangements are confirmed.

Topics, all Program Committee members, and navigation remain available without JavaScript. Script-dependent controls appear only after initialization. To check the fallback, disable JavaScript and reload the page; then re-enable it to test the four topic filters, mobile menu, copy button, and the dialog's Escape/Tab behavior.

The social preview uses the compressed Colosseum illustration. Preserve the canonical URL and use absolute HTTPS URLs for Open Graph and Twitter images. macOS `.DS_Store` files are ignored and should not be tracked.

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