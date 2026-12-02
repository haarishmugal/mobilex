# MobileX Business & Backend Implementation Guide

This repository now includes both the front-end storefront and a serverless API scaffold under [`api/`](../api/) that uses shared server-authoritative pricing in [`src/utils/pricing.js`](../src/utils/pricing.js).

## Included API Endpoints

| Endpoint | Method | Purpose |
| --- | --- | --- |
| `/api/products` | `GET` | Serves the catalog JSON (swap `src/data/products.js` for Supabase/Shopify later). |
| `/api/pincode?pin=560001` | `GET` | Validates Indian 6-digit PIN codes, delivery SLA, and COD eligibility. |
| `/api/create-order` | `POST` | Recomputes cart totals, promo discounts, shipping, and COD fees from catalog prices on the server; creates a Razorpay order when `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` are set. |
| `/api/verify-payment` | `POST` | Verifies Razorpay HMAC-SHA256 signatures server-side using `RAZORPAY_KEY_SECRET`. |

## Going Live Checklist

1. **Approved Catalog**: Populate [`docs/product-catalog-intake.csv`](product-catalog-intake.csv) with verified supplier SKUs, BIS safety records for electronics, and original product photos.
2. **Environment Variables**: Copy `.env.example` into your deployment host (such as Vercel) and configure `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`.
3. **Database & Stock**: Connect `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY` (or Shopify Storefront API) inside `api/products.js` and `api/create-order.js` to persist orders and decrement stock atomically.
4. **Shipping & GST**: Connect Shiprocket / Delhivery in `api/pincode.js` and generate GST invoices using your registered GSTIN and product HSN codes.
5. **Legal & Policies**: Update placeholder company name, GSTIN, support email, and WhatsApp contact on `/shipping-returns`, `/warranty`, `/privacy`, `/terms`, and `/support`.
