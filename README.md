# CoreMind

CoreMind is a premium, responsive website for a software development company, built with semantic HTML, CSS, and vanilla JavaScript.

The project includes a complete landing page, a live product store powered by the Fake Store API, and a bilingual legal information page.

## Features

- Responsive landing page with services, projects, and contact sections
- Light and dark themes with system preference detection
- Persistent theme and language preferences
- English and Arabic landing and store language support
- RTL layout support
- Shared animated ambient background
- Store search, category filtering, price sorting, and pagination
- Grid and list product views
- Native product details, cart, and removal confirmation dialogs
- Persistent client-side cart
- Accessible legal tabs with URL hash navigation
- Headroom-style header behavior and scroll reveal animations
- Reduced-motion support

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)

No frontend framework or external JavaScript dependency is used.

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

## Installation and Local Setup

Clone or download this repository, then open the project folder.

```bash
git clone <repository-url>
cd coremind
```

No package installation or build step is required.

## Running the Project

Open `index.html` directly in a browser, or run a local static server:

```bash
# Python 3
python -m http.server 4173

# Then visit
http://localhost:4173/index.html
```

Alternative local server tools may also be used.

## Fake Store API

The store uses the Fake Store API:

- Products: `https://fakestoreapi.com/products`
- Categories: `https://fakestoreapi.com/products/categories`

The product and category endpoints are requested once during the initial successful store load. Search, category filtering, sorting, and pagination are processed locally from the stored JavaScript arrays.

## Theme System

The active theme is detected from `prefers-color-scheme` when no manual preference exists.

Manual theme choices are stored in `localStorage` under `coremind-theme` and restored across pages.

## Language System

Landing and Store content support English and Arabic.

The selected language is stored in `localStorage` under `coremind-language`. The page updates `lang` and `dir` accordingly:

- English: `lang="en"` and `dir="ltr"`
- Arabic: `lang="ar"` and `dir="rtl"`

## Store Functionality

The store includes:

- Debounced title search
- Category filtering
- Low-to-high and high-to-low price sorting
- Eight products per page
- Grid and list views
- Product details dialog
- Persistent cart
- Quantity controls
- Remove confirmation dialog
- Live cart count and subtotal

Cart and grid/list preferences are stored locally in the browser.

## Screenshots

Screenshot placeholders for the final GitHub presentation:

### Landing Page - Light Mode

![Landing page light mode](screenshots/landing-light.png)

### Landing Page - Dark Mode

![Landing page dark mode](screenshots/landing-dark.png)

### Store Page

![Store page](screenshots/store.png)

### Cart Modal

![Cart modal](screenshots/cart-modal.png)

### Legal Page

![Legal page](screenshots/legal.png)

### Network API Requests

![Fake Store API network requests](screenshots/network.png)

Screenshot files are placeholders and should be added to a `screenshots/` directory after capturing final browser views.

## Future Improvements

- Add a full checkout experience
- Add account authentication
- Add a real backend and database
- Add a CMS for projects and legal content
- Expand the store catalog
- Add automated end-to-end and accessibility tests
- Optimize large image assets and introduce responsive image formats

## Browser Support

The project uses native HTML, CSS, and JavaScript features such as `<dialog>`, `IntersectionObserver`, `color-mix()`, and `localStorage`. Modern browsers are recommended.
