# Nahid — Video Editor Portfolio

A responsive, single-page portfolio starter built with plain HTML, CSS and JavaScript. It is ready for GitHub Pages.

## Publish with GitHub Pages
1. Download and unzip the project.
2. Open your GitHub repository for the portfolio.
3. Upload the contents of this folder (not the folder itself) to the repository root.
4. In **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. Open your published Pages URL after deployment finishes.

## Personalize before publishing
- In `index.html`, change the name, bio, service copy and contact email (`hello@your-email.com`).
- Replace the four sample project cards in the `#work` section with your real project links and thumbnails. The current artwork is CSS placeholder artwork.
- The About section already uses `assets/nahid-portrait.webp` in a responsive 3:4 portrait frame. Replace that asset if you want to use a different photo.
- Replace the Instagram, YouTube and Behance `href="#"` values with your profile links.
- Edit colors in the `:root` section at the top of `style.css`. The accent is currently lime green (`--lime`).

## Notes
- No build tools or dependencies are required.
- Google Fonts are loaded online; system fallbacks are included.
- The layout includes a mobile navigation menu, scroll reveal animations and reduced-motion support.


## Updated version
- The About portrait now uses a consistent 3:4 crop with rounded corners.
- Repeated CSS patch blocks were consolidated.
- Mobile navigation closes after choosing a link, pressing Escape, or clicking outside the menu.
- Reveal animations respect the reduced-motion accessibility setting.
