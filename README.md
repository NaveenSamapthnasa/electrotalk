# ElectroTalk Website Guide

Welcome! This repository hosts the **ElectroTalk** website on GitHub Pages.
It is organized so you can update content using **basic HTML** without needing to understand CSS or JavaScript.

---

## File Structure

- **`index.html`** — **Your main file.** All text, pages, videos, Facebook highlights, books, and dashboard links live here.
- **`theme.css`** — Shared ElectroTalk colors, fonts, and spacing tokens for the site and its dashboards.
- **`styles.css`** — Layout and components for the main site.
- **`dashboards/lab.css`** — Shared dashboard navigation and control styles.
- **`script.js`** — Handles switching pages, opening the 3-line menu, playing YouTube videos on the site, and filtering dashboards. **You don't need to edit this file.**
- **`dashboards/`** — Folder where you can drop standalone AI-generated HTML dashboards (includes `template-dashboard.html` as a starter).

---

## Quick How-To Guide

### 1. Update the About Contact Link
In `index.html`, find `.contact-box` in `#page-about` and update the link if the public ElectroTalk page moves.

### 2. Add a YouTube Video (Plays Directly on Your Site)
In `index.html`, find `#panel-youtube` and look for `<div class="video-list">`:
Paste this block above the lab link, then replace the example ID, title, and description with your video's details. You can use the full YouTube URL in place of the 11-character ID.

```html
<button type="button" class="video-item" data-youtube-id="ABC123xyz00">
    <i class="fa-solid fa-play-circle" aria-hidden="true"></i>
    <span>
        <strong>Video title</strong>
        <span>Short description</span>
    </span>
</button>
```

### 3. Update Facebook Page Highlights
In `index.html`, find `#panel-facebook` and look for `<div class="post-list">`.
Copy or edit any `<div class="post-card">` block to share updates right on your site (even if a visitor's browser blocks Facebook embeds).

### 4. Add a New AI Simulation Dashboard
1. Save your AI-generated `.html` dashboard inside the `dashboards/` folder (for example, `dashboards/rc-circuit.html`).
2. In `index.html`, go to `#page-dashboards` and copy one `<article class="card dashboard-card" data-category="...">` block.
3. Set `data-category` to `physics`, `electronics`, or `engineering`.
4. Update the title, description, and `href="dashboards/rc-circuit.html"`.

### 5. Add a Brand-New Website Page
1. In `index.html`, go to the bottom of `<main>` and copy the example `<section class="page" id="page-notes">...</section>` block (change `notes` to your new page name).
2. Add a link to it inside the 3-line menu drawer (`.drawer-list`) and/or top bar (`.nav-links`):
   ```html
   <a href="#notes" data-page-link="notes" class="nav-link">Notes</a>
   ```
That's it — `script.js` automatically switches to the new page when clicked!

---

## Publishing Updates via GitHub
After editing files locally:
1. Commit and push your changes to the `main` branch (`git add .`, `git commit -m "Update site"`, `git push`).
2. GitHub Pages automatically updates the live site within a minute or two.
