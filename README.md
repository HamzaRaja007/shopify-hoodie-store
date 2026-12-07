# ATELIER NOIR — Shopify-Style Product Page

A premium, responsive single-product e-commerce storefront built with **React (Vite)** and **Tailwind CSS** for **ATELIER NOIR**, showcasing the **Heavyweight Studio Hoodie (480 GSM)** with live variant selection, an interactive media gallery, persistent cart drawer, customer reviews, and GitHub Pages deployment support.

## Features

- **Interactive Product Gallery**
  - Thumbnail rail (vertical on desktop, horizontal on mobile)
  - Smooth cursor-tracking zoom on desktop hover
  - Touch swipe navigation and dot indicators on mobile
  - Automatically switches gallery imagery when changing colourways
- **Live Variant Picker & Pricing**
  - Colour swatches (`Obsidian Black`, `Heather Ash`, `Forest Moss`, `Bone Cream`)
  - Size selector (`XS` – `XXL`) with real-time stock status, low-stock alerts, and `"Out of stock"` handling for unavailable colour/size combinations
  - Price, compare-at price, and dynamic `"Save X%"` badge
- **Slide-Over Cart Drawer (`localStorage` + React Context)**
  - Slides in from the right with backdrop blur and keyboard (`Escape`) support
  - Live free shipping progress bar (unlocks complimentary express shipping over **$75**)
  - Update item quantities, remove items, view subtotal, and persist cart state across reloads
- **Mobile Sticky Add-to-Cart Bar**
  - Fixed bottom bar on mobile viewports displaying the active variant, price, and quick Add button
- **Product Information Tabs**
  - **Description:** Editorial copy and structured garment specification table
  - **Size Guide:** Responsive measurement chart (Chest, Body Length, Sleeve, Shoulder)
  - **Shipping & Returns:** Express shipping and 30-day return policy details
- **Customer Reviews (`localStorage`)**
  - Average rating summary with verified buyer badges
  - Interactive `"Write a Review"` form that saves new reviews directly to `localStorage`
- **You May Also Like Slider**
  - Horizontal product carousel with smooth scroll buttons and one-click Quick Add to bag

## Tech Stack

- **Framework:** React 19 + Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **State Management:** React Context API + `localStorage`
- **Icons:** Lucide React
- **Deployment:** GitHub Pages (`gh-pages` & GitHub Actions)

## Screenshots

> Add screenshots of your deployed storefront in `docs/screenshots/` and reference them below:

| Desktop Product View | Slide-Over Cart Drawer | Mobile Sticky Bar |
| --- | --- | --- |
| ![Desktop Product View](docs/screenshots/desktop-product.png) | ![Cart Drawer](docs/screenshots/cart-drawer.png) | ![Mobile View](docs/screenshots/mobile-view.png) |

## Setup & Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/shopify-hoodie-store.git
   cd shopify-hoodie-store
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   Open the local URL printed in your terminal (typically `http://localhost:5173`).

4. **Create a production build**
   ```bash
   npm run build
   ```

## Deploying to GitHub Pages

This project is pre-configured for GitHub Pages (`base: './'` in `vite.config.js`).

### Option 1: GitHub Actions (Recommended)
1. Push this repository to GitHub on the `main` branch.
2. Go to **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Every push to `main` will automatically build and deploy via `.github/workflows/deploy.yml`.

### Option 2: Manual `gh-pages` CLI
1. Update the `"homepage"` field in `package.json` with your GitHub username and repository name.
2. Run:
   ```bash
   npm run deploy
   ```

## Project Structure

```text
shopify-hoodie-store/
├── .github/workflows/deploy.yml
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── components/
    │   ├── CartDrawer.jsx
    │   ├── Footer.jsx
    │   ├── Navbar.jsx
    │   ├── ProductGallery.jsx
    │   ├── ProductTabs.jsx
    │   ├── RelatedProducts.jsx
    │   ├── ReviewsSection.jsx
    │   ├── StickyMobileBar.jsx
    │   └── VariantPicker.jsx
    ├── context/
    │   └── CartContext.jsx
    ├── data/
    │   └── productData.js
    ├── App.jsx
    ├── index.css
    └── main.jsx
```
