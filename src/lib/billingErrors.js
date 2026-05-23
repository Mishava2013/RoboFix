export class BillingError extends Error {
  constructor(message, code = 'BILLING_ERROR', status = 400) {
    super(message);
    this.name = 'BillingError';
    this.code = code;
    this.status = status;
  }
}

export class BillingConfigurationError extends BillingError {
  constructor(message) {
    super(message, 'BILLING_CONFIGURATION_ERROR', 500);
    this.name = 'BillingConfigurationError';
  }
}

export class InvalidPlanError extends BillingError {
  constructor(planCode) {
    super(`Invalid target plan: ${planCode}`, 'INVALID_PLAN', 400);
    this.name = 'InvalidPlanError';
  }
}
