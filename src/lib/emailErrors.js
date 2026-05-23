export class EmailError extends Error {
  constructor(message, code = 'EMAIL_ERROR', status = 500) {
    super(message);
    this.name = 'EmailError';
    this.code = code;
    this.status = status;
  }
}

export class EmailConfigurationError extends EmailError {
  constructor(message) {
    super(message, 'EMAIL_CONFIGURATION_ERROR', 500);
    this.name = 'EmailConfigurationError';
  }
}

export class EmailRecipientError extends EmailError {
  constructor(message) {
    super(message, 'EMAIL_RECIPIENT_ERROR', 400);
    this.name = 'EmailRecipientError';
  }
}
