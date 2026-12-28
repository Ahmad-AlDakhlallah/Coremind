# CoreMind

**CoreMind** is a modern, responsive software studio website featuring a company landing page, a functional e-commerce store, and a legal information page.

🔗 **Live Demo:** [View Live Website](https://ahmad-aldakhlallah.github.io/Coremind/)

---

## About the Project

CoreMind is a multi-page website built to represent a software development company and showcase its services through a modern digital experience.

The project consists of three interconnected pages, combining company presentation, real API integration, interactive shopping functionality, and legal documentation.

The main goal was to build a complete, responsive, and accessible website using vanilla HTML, CSS, and JavaScript without relying on frontend frameworks.

### Key Features

- Responsive design for mobile, tablet, and desktop.
- Light and dark themes with persistent user preferences.
- English and Arabic language support with RTL layout.
- Shared navigation and footer across all pages.
- Smooth animations and interactive UI elements.
- Dynamic product loading from an external API.
- Debounced product search.
- Category filtering and price sorting.
- Grid and list product views.
- Product details modal.
- Shopping cart with persistent local storage.
- Interactive legal tabs with URL hash navigation.

---

## Technologies & APIs

### Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Semantic page structure and content |
| CSS3 | Styling, responsive layouts, animations, and themes |
| JavaScript (Vanilla) | DOM manipulation and interactive functionality |
| CSS Variables | Centralized theme and color management |
| LocalStorage | Persisting theme, language, cart, and view preferences |
| Intersection Observer | Triggering scroll-based animations |
| Dialog API | Product details and shopping cart modals |
| Git & GitHub | Version control and project hosting |

### External API

**Fake Store API**


The E-Store page uses the Fake Store API to retrieve real product data.

The API provides product information, including titles, prices, descriptions, categories, and images.

Product searching, filtering, sorting, and pagination are implemented on the client side using JavaScript.

**Important:** The shopping cart is managed locally using JavaScript and LocalStorage because the Fake Store API does not provide persistent cart storage.

---

## Website Pages

The website consists of three main pages:

| Page | File | Description |
|---|---|---|
| Landing Page | `index.html` | Introduces CoreMind, presents the company's software services, showcases projects, and provides contact information. |
| E-Store | `store.html` | Displays products retrieved from Fake Store API with search, category filtering, price sorting, pagination, grid/list views, product details, and shopping cart functionality. |
| Legal | `legal.html` | Provides Privacy Policy and Terms and Conditions through an interactive tab interface with direct URL navigation. |

---

## Project Structure & Implementation

The project was built using vanilla HTML, CSS, and JavaScript, with a modular file structure that separates page content, styling, and functionality.

### Folder Structure

```text
CoreMind/
│
├── index.html
├── store.html
├── legal.html
│
├── css/
│   └── styles.css
│
├── js/
│   ├── landing.js
│   ├── store.js
│   └── legal.js
│
├── images/
│   └── logo.png
│   └── hero.png
│   └── store-project.png
│
├── README.md
└── ...
```

*The structure above represents the main organization of the project. Additional files and assets may exist in the actual repository.*

### How It Was Built

**1. HTML Structure**

Semantic HTML elements were used to organize the website into meaningful sections, improve accessibility, and maintain clean page structures.

**2. CSS Styling**

A shared stylesheet handles common components and design rules. CSS custom properties are used to manage light and dark themes, while responsive layouts ensure the website works across different screen sizes.

**3. JavaScript Functionality**

Each page has its own JavaScript file to keep functionality organized and separated.

- `landing.js`: Handles landing page interactions, navigation behavior, language switching, and scroll animations.
- `store.js`: Handles API requests, product rendering, search, filters, sorting, pagination, modals, and shopping cart functionality.
- `legal.js`: Controls legal tabs and URL hash navigation.

**4. API Integration**

The E-Store retrieves product and category data asynchronously using the Fetch API. The retrieved products are processed locally to provide searching, filtering, sorting, and pagination without unnecessary additional API requests.

**5. Data Persistence**

LocalStorage is used to preserve user preferences and shopping cart data between page reloads.

**6. Responsive Design**

CSS media queries and flexible layouts are used to adapt the website to different screen sizes, including mobile, tablet, and desktop.

---

## What I Learned

Building CoreMind helped me improve my frontend development skills and understand how to structure and develop a complete multi-page website.

Some of the main things I learned and practiced include:

- Building structured, multi-page websites using semantic HTML.
- Writing maintainable and reusable CSS.
- Managing light and dark themes using CSS custom properties.
- Implementing responsive layouts for different screen sizes.
- Working with external APIs and handling asynchronous JavaScript operations.
- Using the Fetch API to retrieve and process dynamic data.
- Implementing debounced search functionality.
- Combining search, filtering, sorting, and pagination.
- Managing application state using JavaScript and LocalStorage.
- Building interactive modals using the native HTML Dialog API.
- Implementing accessibility features and keyboard interactions.
- Supporting both LTR and RTL layouts.
- Using Intersection Observer for scroll animations.
- Managing project versions and tracking changes using Git and GitHub.
- Debugging application issues and testing functionality across different devices.

This project provided practical experience in combining different frontend concepts into one functional and consistent web application.

---

## Screenshots

Here are some previews of the CoreMind website.

### 1. Landing Page

![CoreMind Landing Page](./images/screenshots/landingAr.png)
![CoreMind Landing Page](./images/screenshots/landingEn.png)

### 2. E-Store

![CoreMind E-Store](./images/screenshots/store-page.png)

### 3. Legal Page

![CoreMind Legal Page](./images/screenshots/legal-page.png)

### 4. API Network Requests

![Fake Store API Network Requests](./images/screenshots/network-requests.png)

---

## Getting Started

To run the project locally:

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Navigate to the project directory:

```bash
cd CoreMind
```

3. Open `index.html` in your browser or use a local development server such as VS Code Live Server.

No additional dependencies or build tools are required.

---

## Author

**Ahmad Ayman**

Frontend Developer | Software Engineering Graduate

- GitHub: [Your GitHub Profile](YOUR_GITHUB_PROFILE_URL)
- LinkedIn: [Your LinkedIn Profile](YOUR_LINKEDIN_URL)

---

*Built with HTML, CSS, and JavaScript.*
