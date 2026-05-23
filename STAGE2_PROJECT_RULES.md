# Robofix Stage 2 Project Rules

Robofix Stage 1 is complete or nearly complete.

## Stage 1 scope
- consumer app only
- robot_vacuum only
- plans: free, regular, pro
- Supabase persistence
- robot vacuum profiles
- scan history
- parts suggestions
- Care Calendar
- Pro auto-order preference
- official Robofix branding

## Stage 2 implementation policy
Stage 2 must be built in small sub-stages.

Do not combine multiple Stage 2 sub-stages unless explicitly instructed.

## Hard limits
- Keep robot support limited to `robot_vacuum` unless a written future stage explicitly says otherwise.
- Keep plans limited to `free`, `regular`, `pro` unless a written future stage explicitly says otherwise.
- Do not add business, recovery, DIY, or enterprise features during Stage 2.
- Do not rename Free, Regular, or Pro.
- Do not add unsupported robot categories.
- Do not spawn subagents unless explicitly requested.
- Do not redesign the full app unless the task specifically asks for a design change.

## Required checklist after every task
1. run lint
2. run tests
3. run type/syntax checks if available
4. fix failures
5. summarize files created, files updated, commands run, tests passed, and remaining limitations

## Default build approach
- preserve existing architecture
- add migrations instead of rewriting schema
- keep service logic centralized
- keep plan rules centralized
- use clear loading, empty, and error states
- protect all restricted features in backend/service logic, not just UI
