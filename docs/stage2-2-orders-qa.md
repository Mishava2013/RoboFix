# Stage 2.2 Orders QA Checklist

## Free plan checks
- [ ] Free user sees locked upgrade message on Parts screen.
- [ ] Free user cannot submit manual order.

## Regular plan checks
- [ ] Regular user sees part suggestions and part detail.
- [ ] Regular user can create manual order with approved supplier product.
- [ ] Regular user cannot enable auto-order.

## Pro plan checks
- [ ] Pro user can create manual order.
- [ ] Pro user can view order history with source and status.
- [ ] Pro auto-order creates an order only when auto-order setting is enabled.

## Safety checks
- [ ] Auto-order does not run when no approved in-stock supplier exists.
- [ ] Draft cancel works; non-draft cancel is blocked.
