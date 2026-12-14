/**
 * Error base del dominio. El código es estable y puede reutilizarse en logs o
 * respuestas HTTP sin exponer detalles internos de infraestructura.
 */
export class DomainError extends Error {
  public readonly code: string;

  constructor(message: string, code = 'DOMAIN_ERROR') {
    super(message);
    this.name = new.target.name;
    this.code = code;
    Object.setPrototypeOf(this, new.target.prototype);

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, new.target);
    }
  }
}

/**
 * Error de entrada o de invariantes. details contiene mensajes aptos para el
 * consumidor y nunca stack traces ni información de AWS.
 */
export class ValidationError extends DomainError {
  public readonly details: string[];

  constructor(
    message: string,
    details: string[] = [],
    code = 'VALIDATION_ERROR',
  ) {
    super(message, code);
    this.details = [...details];
  }
}

export class OrderValidationError extends ValidationError {
  constructor(message = 'The order is invalid', details: string[] = []) {
    super(message, details, 'VALIDATION_ERROR');
  }
}

export class InvalidOrderItemsError extends OrderValidationError {
  constructor(details: string[] = []) {
    super('The order items are invalid', details);
  }
}

export class OrderNotFoundError extends DomainError {
  public readonly orderId: string;

  constructor(orderId: string) {
    super(`Order "${orderId}" was not found`, 'ORDER_NOT_FOUND');
    this.orderId = orderId;
  }
}

export class OrderConflictError extends DomainError {
  public readonly orderId?: string;

  constructor(
    message = 'The order conflicts with its current state',
    orderId?: string,
  ) {
    super(message, 'ORDER_CONFLICT');
    this.orderId = orderId;
  }
}

export class InvalidOrderStateTransitionError extends OrderConflictError {
  public readonly currentStatus: string;
  public readonly nextStatus: string;

  constructor(currentStatus: string, nextStatus: string) {
    super(
      `Cannot transition an order from ${currentStatus} to ${nextStatus}`,
    );
    this.currentStatus = currentStatus;
    this.nextStatus = nextStatus;
  }
}

export class OrderAlreadyExistsError extends OrderConflictError {
  constructor(orderId: string) {
    super(`Order "${orderId}" already exists`, orderId);
  }
}

/**
 * Envuelve fallos inesperados del mecanismo de persistencia sin filtrar
 * credenciales, endpoints ni trazas del SDK al exterior.
 */
export class RepositoryError extends DomainError {
  public readonly cause?: unknown;
  public readonly originalError?: unknown;

  constructor(message: string, cause?: unknown) {
    super(message, 'REPOSITORY_ERROR');
    this.cause = cause;
    this.originalError = cause;
  }
}

export function isDomainError(error: unknown): error is DomainError {
  return error instanceof DomainError;
}