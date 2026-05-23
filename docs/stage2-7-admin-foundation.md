# Stage 2.7 Admin Foundation

## Scope
Stage 2.7 adds protected internal admin tools for parts, suppliers, and orders.

## Database
Migration: `supabase/migrations/008_admin_foundation.sql`
- `user_roles` table with `user` and `admin` roles.
- RLS policy allows users to read only their own role row.
- Admin mutations are expected through backend/service-role paths.

## Guardrails
- Admin routes/services require `admin` role checks.
- Non-admin users are blocked in service layer and guarded in UI routes.
- Parts admin actions enforce `robot_vacuum` only.

## Admin capabilities
- View/add/edit/deactivate parts
- View/add/edit/deactivate supplier products
- View orders and update order status

## Out of scope
- No public marketplace
- No business customer features
- No new robot types
