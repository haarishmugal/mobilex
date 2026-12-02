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
- Browser-persisted cart with quantity controls, removal, subtotal, and visible discount/shipping/tax configuration states.
- Cart contents saved in this browser's `localStorage` under `mobileCart`.
- Checkout route shows an order review preview. It does not collect customer details, create an order, calculate shipping/tax, or take payment.

The product catalog is maintained in `src/data/products.js`. It currently contains sample names, prices, comparison prices, ratings, review counts, and Unsplash images. None are approved product claims or verified compatibility information. The storefront labels the collection as a preview. Product images and Google Fonts require a network connection.

## Preparing the approved catalog

Start with [`docs/product-catalog-intake.csv`](docs/product-catalog-intake.csv), one row per sellable variant (for example, each color or storage option). Add only details checked against an approved supplier/manufacturer source or MobileX-owned records. Keep a source reference for every listing and variant. Leave ratings and reviews blank unless MobileX has an approved, traceable review source; do not copy sample values.

For cases and other device-specific accessories, record the exact phone brand, model name, and model identifier supported. Confirm fit against the manufacturer or supplier compatibility list and record the evidence. Do not infer compatibility from connector type, product name, or a similar phone model. For universal accessories, state the actual supported standard and requirements instead of listing phone models.

Use original or licensed images that show the exact variant being sold. Provide a consistent neutral background, a clear front/primary view, back and side views, and close-ups of ports or details where relevant. Keep image paths or asset filenames in the intake sheet and check that each image matches its SKU and variant. Do not publish stock imagery as if it depicts the actual item.

After the business approves the completed catalog and assets, replace the demo records in `src/data/products.js` and adapt storefront filters and product details to the verified fields. Contact, shipping, returns, and FAQ content should be added once the business has decided those policies. Analytics and live order, shipping/tax, and payment integrations belong in a later launch phase.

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
