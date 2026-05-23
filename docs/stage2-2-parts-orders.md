# Stage 2.2 Parts Catalog and Orders

## Scope
Stage 2.2 adds persisted robot vacuum parts catalog, approved supplier products, manual ordering for Regular/Pro, and safe Pro auto-order evaluation.

## Data model
- `parts_catalog`: approved/active robot vacuum parts only.
- `supplier_products`: approved supplier listings tied to catalog parts.
- `orders`: user-owned manual/auto_order records.
- `order_items`: selected parts and supplier options per order.

## Plan enforcement
- Free: no parts suggestions, no ordering.
- Regular: parts suggestions + manual order.
- Pro: parts suggestions + manual order + auto-order (when enabled).

## Setup
1. Run migration: `supabase/migrations/003_parts_orders.sql`.
2. Seed demo catalog: `supabase/seed_parts.sql`.
3. Ensure service layer checks `orderRules` before creating orders.

## Service map
- `partsCatalogService`: catalog retrieval and compatibility filtering.
- `orderService`: manual order creation/list/get/total/cancel draft.
- `autoOrderService`: auto-order eligibility and safe creation flow.

## Limitations
- No public marketplace, taxes, returns, bidding, or supplier self-service.
- No non-vacuum robot parts.
- Auto-order only uses approved + in-stock supplier products.
