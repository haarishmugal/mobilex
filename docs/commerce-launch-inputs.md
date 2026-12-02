# MobileX commerce launch inputs

This checklist separates implementation work from business decisions. Do not enable real checkout until the launch-blocking items are decided, supplied, and configured.

## Phase 1: Approved catalog and images

- [ ] Complete `product-catalog-intake.csv` from MobileX-approved supplier, manufacturer, or owned records.
- [ ] Approve product names, descriptions, specifications, SKUs, variants, prices, and stock.
- [ ] For device-specific products, approve exact phone brand/model identifiers and retain compatibility evidence.
- [ ] Supply original or licensed images for the exact product and variant, including useful front, back, side, and detail views.
- [ ] Provide a traceable review source before publishing any rating or review count.
- [ ] Assign a person or role to approve catalog changes and compatibility claims.

## Phase 2: Business, support, shipping, and policies

- [ ] Legal business name and customer-facing seller details.
- [ ] Support channels, contact details, and support hours.
- [ ] Countries/regions served and any delivery exclusions.
- [ ] Fulfillment location(s), shipping carriers/services, delivery estimates, and rate rules.
- [ ] Cancellation, returns, exchanges, refund, and warranty rules.
- [ ] Approved shipping, returns, privacy, terms, and FAQ content.
- [ ] Applicable tax jurisdictions and the chosen tax calculation approach.

## Phase 3: Verified catalog and compatibility

- [ ] Confirm the catalog source of truth and who may publish changes.
- [ ] Confirm how source evidence and approval history should be retained.
- [ ] Confirm how compatibility corrections and customer-reported fit issues are reviewed.
- [ ] Supply approved product image files and usage rights.

## Phase 4: Orders, checkout, shipping, tax, and payments

- [ ] Choose the order backend/platform and define order statuses and staff workflow.
- [ ] Choose payment provider and supported payment methods; configure merchant account credentials outside source control.
- [ ] Decide whether checkout is guest-only or offers optional customer accounts.
- [ ] Select shipping/rate and tax services or provide approved calculation rules.
- [ ] Define fulfillment, cancellation, refund, and payment-failure handling.
- [ ] Choose transactional email/SMS provider and approve notification templates.
- [ ] Confirm currency, address fields, and validation rules for each served region.

## Phase 5: Analytics and privacy

- [ ] Choose analytics provider and approve events/metrics to collect.
- [ ] Decide consent behavior, retention periods, and who can access reports.
- [ ] Provide accurate privacy notice content for the selected services.
- [ ] Ensure personal data and payment data are excluded from analytics events.

## Phase 6: Launch readiness

- [ ] Name owners for support, fulfillment, refunds, catalog approval, and incident response.
- [ ] Define backup, monitoring, alerting, and recovery expectations.
- [ ] Approve end-to-end test cases for stock, cart totals, shipping/tax, payment success/failure, order updates, cancellation, and refunds.
- [ ] Complete accessibility, mobile/browser, performance, and security reviews.
- [ ] Verify all catalog, policy, support, payment, shipping, and tax settings before enabling live checkout.

## Current implementation

- The cart persists in this browser and supports quantity updates and removal.
- The order summary shows subtotal and makes discount, shipping, and tax configuration states visible. It does not invent final values.
- Checkout is an order review preview only. It does not collect personal details or submit an order.
- Product records are still demo data, so real ordering and payments must remain disabled.
