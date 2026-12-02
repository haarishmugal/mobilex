# MobileX

MobileX is a responsive phone-accessories storefront demo built with React, Vite, React Router, and Tailwind CSS. It includes a product catalog, product detail pages, a browser-persisted cart, and a checkout form preview.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Getting started

```sh
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run build` | Create a production build in `dist/`. |
| `npm run preview` | Preview the production build locally. Run `npm run build` first. |
| `npm run lint` | Run ESLint over the project. |

## Store features

- Home page with category links, product search, category filters, and price/rating sorting.
- Product cards and detail pages with the catalog's listed prices and ratings.
- Cart quantity controls, remove actions, and totals.
- Cart contents saved in this browser's `localStorage` under `mobileCart`.
- Responsive checkout form with client-side field validation and a demo confirmation preview.

The product catalog is maintained in `src/data/products.js`. Product images are loaded from Unsplash URLs, and the storefront requests its DM Sans and Manrope fonts from Google Fonts. These external assets require a network connection. Replace sample catalog data and image URLs with approved store content before launch.

## Routes

| Path | Page |
| --- | --- |
| `/` | Store home and product collection |
| `/product/:id` | Product details for a catalog item |
| `/cart` | Shopping cart |
| `/checkout` | Checkout form preview |

## Demo limitations and launch work

The checkout is a front-end preview only. It does not send customer information to a server, create an order, calculate shipping, or process a payment. Do not use real customer data in the demo. A production store needs a backend for order creation and fulfillment, a payment provider, shipping and tax configuration, and verified policies and support contact details.

The ratings, review totals, product names, prices, and comparison prices are sample values in the local catalog and should be confirmed before publishing. The cart is stored only in the current browser; it is not shared across devices or accounts.
