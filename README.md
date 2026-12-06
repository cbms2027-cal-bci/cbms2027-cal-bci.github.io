# IEEE CBMS 2027 Special Track Website

**Continual and Adaptive Learning for Biomedical Signals and Medical AI**  
*A dedicated focus on affective BCIs, EEG, and cross-subject/cross-session robustness*  
40th IEEE International Symposium on Computer-Based Medical Systems (23–25 June 2027 · Rome, Italy)

## Structure
- `index.html` — Main landing page (Scope, Topics, Dates, Organizers, Program Committee)
- `css/style.css` — Theme styles (Rome Colosseum editorial palette)
- `js/main.js` — Interactive topic filtering, CFP copy, and `TOPICS` / `PC_MEMBERS` data arrays
- `img/` — Colosseum artwork and organizer portraits

## Quick Customization for Co-Organizers
1. **Add remaining organizer photos**: Place `.jpg` files in `img/` and replace the monogram `<div class="avatar">...</div>` blocks in `index.html`.
2. **Update submission portal link**: Once CBMS 2027 publishes the submission link, update the CTA button URL in `index.html`.
3. **Edit PC or Topics**: Edit `TOPICS` and `PC_MEMBERS` directly in `js/main.js`.
4. **Deploy**: Push this folder to a GitHub repository and enable **Settings → Pages → Deploy from a branch (`main`)**.
