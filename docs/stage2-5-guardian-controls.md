# Stage 2.5 Guardian Controls

## Scope
Stage 2.5 adds family-safe controls for younger users with guardian approval workflows around sensitive actions.

## Data model
Migration: `supabase/migrations/006_guardian_controls.sql`
- `guardian_links` tracks guardian relationship status.
- `approval_requests` tracks approval flow for restricted actions.

## Restricted actions in child safe mode
When `child_mode = true`, service-layer checks can require approvals for:
- `manual_order`
- `auto_order_enable`
- `plan_change`

## Service behavior
- `guardianService` persists guardian settings and evaluates whether action can proceed.
- `approvalService` creates approval requests and blocks actions with explicit messages until approved.

## UX behavior
- Guardian settings screen exposes child safe mode controls.
- Approval requests screen lists request status.
- Clear child-safe notice shown when restrictions are active.

## Limitations
- This stage adds workflow gating and approval records only; it does not add social/family feeds or new plan tiers.
