import {
  type ErrorRequestHandler,
  type NextFunction,
  type Request,
  type Response,
} from 'express';
import {
  DomainError,
  OrderConflictError,
  OrderNotFoundError,
  RepositoryError,
  ValidationError,
} from '../../domain/orders/errors';
import {
  type ErrorLogger,
  type LogContext,
} from '../../domain/shared/ports';
import { type HttpErrorResponse } from './order-http-models';

interface HttpErrorMapping {
  status: number;
  body: HttpErrorResponse;
}

export interface OrdersErrorHandlerOptions {
  errorLogger?: ErrorLogger;
  logger?: ErrorLogger;
}

const fallbackErrorLogger: ErrorLogger = {
  error(error: unknown, context: LogContext = {}): void {
    const detail =
      error instanceof Error ? (error.stack ?? error.message) : String(error);

    console.error('[orders-api] request failed', { ...context, detail });
  },
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isErrorLogger(value: unknown): value is ErrorLogger {
  return isRecord(value) && typeof value.error === 'function';
}

function resolveErrorLogger(
  errorLoggerOrOptions?: ErrorLogger | OrdersErrorHandlerOptions,
): ErrorLogger {
  if (!errorLoggerOrOptions) {
    return fallbackErrorLogger;
  }

  if (isErrorLogger(errorLoggerOrOptions)) {
    return errorLoggerOrOptions;
  }

  if (isErrorLogger(errorLoggerOrOptions.errorLogger)) {
    return errorLoggerOrOptions.errorLogger;
  }

  if (isErrorLogger(errorLoggerOrOptions.logger)) {
    return errorLoggerOrOptions.logger;
  }

  return fallbackErrorLogger;
}

function getHttpStatusCode(error: unknown): number | undefined {
  if (!isRecord(error)) {
    return undefined;
  }

  const candidate =
    typeof error.status === 'number' ? error.status : error.statusCode;

  if (
    typeof candidate !== 'number' ||
    !Number.isInteger(candidate) ||
    candidate < 400 ||
    candidate > 599
  ) {
    return undefined;
  }

  return candidate;
}

function isMalformedJsonError(error: unknown): boolean {
  return error instanceof SyntaxError && getHttpStatusCode(error) === 400;
}

function buildErrorBody(
  code: string,
  message: string,
  details?: readonly string[],
): HttpErrorResponse {
  const body: HttpErrorResponse = {
    error: code,
    message,
  };

  if (details && details.length > 0) {
    body.details = [...details];
  }

  return body;
}

function mapDomainError(error: DomainError): HttpErrorMapping {
  if (error instanceof ValidationError) {
    return {
      status: 400,
      body: buildErrorBody(error.code, error.message, error.details),
    };
  }

  if (error instanceof OrderNotFoundError) {
    return {
      status: 404,
      body: buildErrorBody(error.code, error.message),
    };
  }

  if (error instanceof OrderConflictError) {
    return {
      status: 409,
      body: buildErrorBody(error.code, error.message),
    };
  }

  if (error instanceof RepositoryError) {
    return {
      status: 503,
      body: buildErrorBody(
        error.code,
        error.message || 'The order repository is unavailable',
      ),
    };
  }

  switch (error.code) {
    case 'VALIDATION_ERROR':
    case 'ORDER_VALIDATION_ERROR':
    case 'INVALID_ORDER_ITEMS':
      return {
        status: 400,
        body: buildErrorBody(error.code, error.message),
      };
    case 'ORDER_NOT_FOUND':
      return {
        status: 404,
        body: buildErrorBody(error.code, error.message),
      };
    case 'ORDER_CONFLICT':
    case 'ORDER_ALREADY_EXISTS':
    case 'INVALID_ORDER_STATE_TRANSITION':
      return {
        status: 409,
        body: buildErrorBody(error.code, error.message),
      };
    case 'REPOSITORY_ERROR':
      return {
        status: 503,
        body: buildErrorBody(error.code, error.message),
      };
    default:
      return {
        status: 400,
        body: buildErrorBody(error.code, error.message),
      };
  }
}

function mapErrorToHttp(error: unknown): HttpErrorMapping {
  if (error instanceof DomainError) {
    return mapDomainError(error);
  }

  if (isMalformedJsonError(error)) {
    return {
      status: 400,
      body: buildErrorBody(
        'INVALID_JSON',
        'The request body contains malformed JSON',
      ),
    };
  }

  const httpStatus = getHttpStatusCode(error);

  if (httpStatus === 413) {
    return {
      status: 413,
      body: buildErrorBody(
        'PAYLOAD_TOO_LARGE',
        'The request body exceeds the allowed size',
      ),
    };
  }

  if (httpStatus !== undefined && httpStatus < 500) {
    const message =
      error instanceof Error && error.message.trim().length > 0
        ? error.message
        : 'The request could not be processed';

    return {
      status: httpStatus,
      body: buildErrorBody('HTTP_REQUEST_ERROR', message),
    };
  }

  return {
    status: 500,
    body: buildErrorBody(
      'INTERNAL_SERVER_ERROR',
      'An unexpected error occurred while processing the request',
    ),
  };
}

function writeErrorResponse(
  res: Response,
  mapping: HttpErrorMapping,
): void {
  const serializedBody = JSON.stringify(mapping.body);

  res.statusCode = mapping.status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Content-Length', Buffer.byteLength(serializedBody));
  res.end(serializedBody);
}

export class OrdersErrorHandler {
  private readonly errorLogger: ErrorLogger;

  constructor(errorLoggerOrOptions?: ErrorLogger | OrdersErrorHandlerOptions) {
    this.errorLogger = resolveErrorLogger(errorLoggerOrOptions);
  }

  public readonly handle: ErrorRequestHandler = (
    error: unknown,
    req: Request,
    res: Response,
    next: NextFunction,
  ): void => {
    const mapping = mapErrorToHttp(error);
    const context: LogContext = {
      statusCode: mapping.status,
      errorCode: mapping.body.error,
      method: req.method,
      path: req.originalUrl,
    };

    try {
      this.errorLogger.error(error, context);
    } catch {
      // Un fallo del logger no debe reemplazar la respuesta del manejador.
    }

    if (res.headersSent) {
      next(error);
      return;
    }

    writeErrorResponse(res, mapping);
  };

  public readonly handleError: ErrorRequestHandler = this.handle;

  public readonly middleware: ErrorRequestHandler = this.handle;

  public asMiddleware(): ErrorRequestHandler {
    return this.handle;
  }
}

export function createOrdersErrorHandler(
  errorLoggerOrOptions?: ErrorLogger | OrdersErrorHandlerOptions,
): ErrorRequestHandler {
  return new OrdersErrorHandler(errorLoggerOrOptions).handle;
}