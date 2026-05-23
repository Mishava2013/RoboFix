# Stage 2 Release Checklist (Final Readiness)

## Core release gates
- [x] `npm run lint` passes
- [x] `npm test` passes
- [x] `npm run typecheck` passes
- [x] Plans remain `free`, `regular`, `pro` only
- [x] Robot type remains `robot_vacuum` only

## Permission and enforcement verification
- [x] Free cannot access paid billing benefits
- [x] Canceled / past_due billing does not unlock paid features
- [x] Free cannot order parts
- [x] Regular can manual order only
- [x] Pro can manual order + auto-order (when enabled)
- [x] Child-mode sensitive actions require guardian approval flow
- [x] Admin service/route guards block normal users
- [x] Notification preferences gate delivery creation
- [x] Diagnostics engine deterministic for same input

## UX and copy stabilization
- [x] Loading/empty/error states verified on key account/support/admin lists
- [x] Mobile overflow mitigated in admin table container
- [x] RoboFix brand naming consistency reviewed and corrected

## Release decision
- [x] Ready for Stage 2 user testing (see known limitations)
