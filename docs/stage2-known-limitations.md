# Stage 2 Known Limitations

1. Stripe behavior is represented by a safe adapter in this repo; production still requires full Stripe SDK wiring, real keys, and deployed webhook infrastructure.
2. Email notifications are delivery-queue ready (pending/sent/failed) but do not include SMTP/provider transport execution in this codebase.
3. In-memory repositories are included for local development/tests; production deployment must use real persistent data adapters.
4. UI is functionally complete for Stage 2 testing but intentionally minimal; accessibility polish and visual refinement remain post-Stage-2 tasks.
5. Mobile verification in this pass is a manual sanity check, not full multi-device automated visual regression.
6. Stage 2 scope remains consumer-only with `robot_vacuum` and `free`/`regular`/`pro` plans; no business tools, DIY plans, or new robot types are included.
