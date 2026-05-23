# Stage 2.4 Deterministic Diagnostics Engine

## Scope
Stage 2.4 upgrades robot vacuum scans from simple mock output to deterministic rule-based diagnostics.

## Supported robot type
- `robot_vacuum` only.

## Data additions
Migration: `supabase/migrations/005_diagnostics.sql`
- `scan_inputs` captures normalized symptoms and usage context.
- `scan_score_breakdowns` stores component scores.
- `scan_issues.confidence_score` stores deterministic confidence.

## Deterministic rules
The engine scores battery, brush, filter, wheel, and sensors from:
- user symptoms
- usage frequency
- has pets context
- last scan history flags
- completed care tasks (when provided)

No random output is used.

## Engine output
Each diagnostics run returns:
- overall health score
- score breakdown
- 1 to 3 likely issues
- severity
- confidence score
- repair steps
- related parts suggestions (plan-gated)
- care calendar recommendations

## Limitations
- Rule engine is deterministic but heuristic-based; it is not computer vision/audio/hardware integrated.
- Non-robot-vacuum device categories are intentionally unsupported.
