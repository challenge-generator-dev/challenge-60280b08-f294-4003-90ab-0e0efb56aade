export type LogContext = Record<string, unknown>;

/**
 * Fuente de tiempo del sistema. Los casos de uso la reciben por constructor
 * para que las fechas sean deterministas en pruebas y no dependan del reloj
 * global esparcido por el código.
 */
export interface Clock {
  now(): Date;
}

/**
 * Generador de identificadores opacos. El dominio no conoce si la
 * implementación usa UUID, ULID o un generador de pruebas.
 */
export interface IdGenerator {
  generate(): string;
}

/**
 * Puerto mínimo para registrar fallos del servidor. La respuesta HTTP se
 * construye por separado y nunca reutiliza el stack trace registrado aquí.
 */
export interface ErrorLogger {
  error(error: unknown, context?: LogContext): void;
}

export interface Logger extends ErrorLogger {
  info?(message: string, context?: LogContext): void;
  warn?(message: string, context?: LogContext): void;
  debug?(message: string, context?: LogContext): void;
}

export type ClockPort = Clock;
export type IdGeneratorPort = IdGenerator;
export type ErrorLoggerPort = ErrorLogger;
export type LoggerPort = Logger;