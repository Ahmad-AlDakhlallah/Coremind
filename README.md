# CoreMind

**CoreMind** is a responsive, multi-page website for a software development company focused on web development, UI/UX design, and software solutions.

**Live Demo:** [Insert the actual live demo URL]

## About the Project

CoreMind presents the company's services, selected projects, online store, and legal information in a consistent and modern interface. The landing page introduces the brand and its capabilities, the store demonstrates a complete client-side shopping experience, and the legal page provides accessible Privacy Policy and Terms and Conditions content.

The project is designed for visitors who want to explore CoreMind's capabilities and for customers who want to browse products, manage a cart, and switch between themes and languages.

### Key Features

- Responsive landing page with a full-height hero section
- Light and dark themes with local preference persistence
- English and Arabic language support with RTL layouts
- Animated ambient background with reduced-motion support
- Product search, category filtering, price sorting, and pagination
- Grid and list product views
- Native product details, cart, and removal confirmation dialogs
- Persistent client-side cart
- Accessible legal tabs with URL hash navigation
- Headroom-style header behavior and scroll reveal animations

## Technologies and APIs

### Frontend Technologies

| Technology | Purpose |
| --- | --- |
| HTML5 | Semantic page structure and native dialog elements |
| CSS3 | Responsive layout, design tokens, animations, themes, and ambient backgrounds |
| Vanilla JavaScript ES6+ | DOM interactions, API integration, filtering, cart state, and dialogs |

### JavaScript Libraries

No JavaScript libraries or frontend frameworks are used. The project relies on native browser APIs, including `Fetch`, `IntersectionObserver`, `localStorage`, `<dialog>`, and `requestAnimationFrame`.

### External API

| API | Information Provided | Integration |
| --- | --- | --- |
| [Fake Store API](https://fakestoreapi.com/) | Products and product categories | `js/store.js` fetches products and categories once during initial store loading. Search, filtering, sorting, and pagination use the locally stored response data. |

API endpoints used:

- `https://fakestoreapi.com/products`
- `https://fakestoreapi.com/products/categories`

## Website Pages

| Page | Description |
| --- | --- |
| Home (`index.html`) | Presents the CoreMind brand, hero section, Web Development, UI/UX Design, and Software Solutions services, project cards, and contact call-to-action. It also includes theme and language controls, an animated ambient background, and a live store preview. |
| Store (`store.html`) | Displays API products with title search, category filtering, price sorting, pagination, grid/list views, product details, cart quantity controls, item removal confirmation, and persistent cart totals. |
| Legal (`legal.html`) | Presents Privacy Policy and Terms and Conditions content in accessible tabs. The active tab is synchronized with `#privacy` or `#terms` in the URL and supports English and Arabic layouts. |

## Project Structure

```text
coremind/
├── index.html
├── store.html
├── legal.html
├── css/
│   └── styles.css
├── js/
│   ├── landing.js
│   ├── store.js
│   └── legal.js
├── images/
│   ├── hero.png
│   ├── logo.png
│   └── store-preview.png
└── README.md
```

### Development Approach

All pages share `css/styles.css` for design tokens, themes, navigation, ambient backgrounds, cards, dialogs, and responsive layouts. Each page loads a dedicated JavaScript file:

- `js/landing.js` manages landing-page translation, theme controls, mobile navigation, header behavior, reveal animations, and cursor effects.
- `js/store.js` manages API loading, local filtering, pagination, grid/list preferences, product dialogs, cart state, and cart confirmation dialogs.
- `js/legal.js` manages legal translation, theme controls, mobile navigation, tabs, and URL hash synchronization.

The store does not send search, filter, sort, or pagination requests back to the API. Those operations run locally against the product and category arrays loaded during the initial request.

## What I Learned

Through this project, I gained practical experience in:

- Building and maintaining a multi-page website with shared HTML and CSS patterns
- Creating accessible native dialogs and keyboard-friendly tab components
- Fetching and handling external API data asynchronously
- Designing a local data processing pipeline for search, filtering, sorting, and pagination
- Managing persistent state with `localStorage`
- Implementing light, dark, English, and Arabic user experiences
- Building responsive layouts and mobile navigation
- Using CSS custom properties, `color-mix()`, keyframes, and GPU-friendly transforms
- Respecting reduced-motion preferences
- Debugging DOM interactions, browser behavior, and cross-page consistency

## Screenshots

Screenshots are not included in the repository at this time. The following screenshot placeholders are intended for final GitHub presentation:

### Homepage

`Add a screenshot at: screenshots/homepage.png`

### Store

`Add a screenshot at: screenshots/store.png`

### Legal

`Add a screenshot at: screenshots/legal.png`

Optional presentation screenshots:

- `screenshots/cart-modal.png`
- `screenshots/network-api.png`
- `screenshots/homepage-light.png`
- `screenshots/homepage-dark.png`

No screenshot files should be linked until they are added to the repository.

## Installation and Local Development

No package installation or build process is required.

### Option 1: Open Directly

Open `index.html` in a modern browser.

### Option 2: Use a Local Server

```bash
cd coremind
python -m http.server 4173
```

Then open:

```text
http://localhost:4173/index.html
```

## Environment Variables

No environment variables or API keys are required.

## Browser and Device Considerations

Modern browsers are recommended because the project uses native features such as `<dialog>`, `IntersectionObserver`, `color-mix()`, `inert`, and `localStorage`.

The layouts should be checked at desktop, tablet, and mobile widths. The Fake Store API availability may depend on network access and external service status.
