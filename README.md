# Auto Flow Frontend

This project was refactored from one large HTML file into a clean, beginner-friendly static frontend structure.

## Folder Structure

```text
project/
|-- index.html
|-- css/
|   |-- style.css
|   |-- navbar.css
|   |-- sections.css
|   |-- footer.css
|   `-- responsive.css
|-- js/
|   |-- components.js
|   |-- animations.js
|   |-- navbar.js
|   |-- faq.js
|   |-- booking.js
|   `-- main.js
|-- components/
|   |-- floating-contact.html
|   |-- navbar.html
|   |-- footer.html
|   `-- sections/
|       |-- hero.html
|       |-- pain-points.html
|       |-- solutions.html
|       |-- results.html
|       |-- process.html
|       |-- founding-offer.html
|       |-- pricing.html
|       |-- booking.html
|       |-- faq.html
|       `-- final-cta.html
|-- assets/
|   |-- images/
|   |-- icons/
|   |   `-- whatsapp.svg
|   `-- fonts/
`-- README.md
```

## Purpose Of Each File

- `index.html`: Main page shell. It loads shared components and section partials.
- `css/style.css`: Global reset, variables, typography, buttons, and reusable utility styles.
- `css/navbar.css`: Navbar and floating contact button styles.
- `css/sections.css`: Styles for hero, content sections, cards, booking area, FAQ, and CTA.
- `css/footer.css`: Footer-only styles.
- `css/responsive.css`: All responsive layout rules in one place.
- `js/components.js`: Loads reusable HTML partials into the page.
- `js/animations.js`: Handles reveal-on-scroll animations.
- `js/navbar.js`: Handles the mobile navigation menu.
- `js/faq.js`: Handles FAQ open and close behavior.
- `js/booking.js`: Handles day selection, time selection, and booking button behavior.
- `js/main.js`: Starts the page after components are loaded.
- `components/navbar.html`: Shared top navigation.
- `components/footer.html`: Shared footer.
- `components/floating-contact.html`: Shared floating call-to-action button.
- `components/sections/*.html`: Individual website sections. Each section can be edited independently.
- `assets/icons/whatsapp.svg`: Extracted icon asset used by the floating contact button.

## How To Edit Sections Later

- Update content for a section by editing its file inside `components/sections/`.
- Update only the navigation by editing `components/navbar.html`.
- Update only the footer by editing `components/footer.html`.
- Change global colors, fonts, spacing, or button styles in `css/style.css`.
- Change layout and section-specific visuals in `css/sections.css`.
- Change mobile and tablet behavior in `css/responsive.css`.
- Update interactivity without touching HTML by editing the matching file in `js/`.

## How To Run Locally

Because the page loads HTML partials with `fetch()`, run it through a local server instead of opening `index.html` directly with `file://`.

### Option 1: VS Code Live Server

1. Open the project folder in VS Code.
2. Install the Live Server extension if needed.
3. Right-click `index.html`.
4. Click `Open with Live Server`.

### Option 2: Python

If Python is installed:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Notes

- The UI and interactions were preserved while moving the code into maintainable files.
- Duplicate inline JavaScript and inline styling patterns were cleaned up.
- The booking form currently works as a front-end demo flow and is ready to be connected to a real backend or calendar service.
- The structure is designed so future pages can reuse the same shared components.
