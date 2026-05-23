# Stage 2.6 Account and Support

## Scope
Stage 2.6 improves account management and user support readiness for real users.

## Added capabilities
- Profile edit flow
- Password reset request support in account service and edit profile screen
- Support request creation and listing
- Basic data export service
- Delete-account request flow with explicit confirmation
- About/version section in account screen

## Database
Migration: `supabase/migrations/007_account_support.sql`
- `support_requests` table with category/status constraints.

## Safety and confirmation
- Dangerous action (account delete request) requires `DELETE` confirmation text.
- Support categories are validated server-side in service logic.

## Limitations
- This stage provides support-request intake and account workflows; it does not add live chat or business tooling.
