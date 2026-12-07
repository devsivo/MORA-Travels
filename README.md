# MORA Travels

A responsive, dual-theme static web experience for **MORA Travels**, a boutique overland and private motorcoach charter agency.

## Highlights

- **Semantic HTML5 Architecture:** Clean landmark structure (`header`, `nav`, `main`, `section`, `footer`), OpenGraph metadata, skip-to-content navigation, and native `<dialog>` legal notices.
- **Dual-Theme Design System:** CSS custom-property tokens supporting dark pine-slate and light mineral-stone modes with a persistent coastal-jade accent and WCAG-AA/AAA contrast across surfaces.
- **Interactive Corridor Explorer:** Keyboard-accessible (`Arrow` keys + `tablist`/`tabpanel` ARIA roles) route switcher that updates imagery, distance, seasonal window, and coach recommendations, and pre-fills the charter inquiry form.
- **Asymmetric Bento Fleet Grid:** Mixed photography and telemetry blocks highlighting cabin specs and dispatch logistics with responsive mobile collapse.
- **Accessible Form Lifecycle:** Inline field validation, `aria-invalid` state management, loading feedback, and a composed trip-brief confirmation view with zero `window.alert()` calls.
- **Performance & Motion Hygiene:** GPU-accelerated `transform`/`opacity` transitions, `IntersectionObserver` scroll reveals and active nav tracking, optimized local assets in `assets/`, and full `prefers-reduced-motion` support.

## Project Structure

```text
MORA-Travels/
├── assets/
│   ├── coastal-aerial.jpg
│   ├── favicon.svg
│   ├── fleet-cabin.jpg
│   ├── forest-highway.jpg
│   ├── golden-coach.jpg
│   └── hero-coach.jpg
├── index.html
├── style.css
├── script.js
└── README.md
```

## Local Preview

Open `index.html` directly in a browser or serve locally with Python:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.
