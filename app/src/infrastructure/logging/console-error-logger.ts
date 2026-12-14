import type { ErrorLogger, LogContext } from '../../domain/shared/ports';

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

/**
 * Adaptador de logging que escribe eventos estructurados en la consola.
 *
 * La capa HTTP solo conoce el puerto ErrorLogger. De esta forma, los errores
 * pueden registrarse sin acoplar el dominio a console, a un proveedor de logs
 * o al formato de salida de una plataforma concreta.
 */
export class ConsoleErrorLogger implements ErrorLogger {
  private readonly scope: string;

  constructor(scope = 'orders-api') {
    const normalizedScope = scope.trim();
    this.scope = normalizedScope.length > 0 ? normalizedScope : 'orders-api';
  }

  error(error: unknown, context: LogContext = {}): void {
    this.write('error', this.describeError(error), context);
  }

  warn(message: string, context: LogContext = {}): void {
    this.write('warn', message, context);
  }

  info(message: string, context: LogContext = {}): void {
    this.write('info', message, context);
  }

  debug(message: string, context: LogContext = {}): void {
    this.write('debug', message, context);
  }

  private write(level: LogLevel, message: string, context?: LogContext): void {
    const entry: Record<string, unknown> = {
      timestamp: new Date().toISOString(),
      level,
      scope: this.scope,
      message,
    };

    if (context !== undefined && Object.keys(context).length > 0) {
      entry.context = context;
    }

    const line = this.serialize(entry);

    if (level === 'error') {
      console.error(line);
      return;
    }

    if (level === 'warn') {
      console.warn(line);
      return;
    }

    console.log(line);
  }

  private describeError(error: unknown): string {
    if (error instanceof Error) {
      return error.stack ?? `${error.name}: ${error.message}`;
    }

    if (typeof error === 'string') {
      return error;
    }

    return this.serialize(error);
  }

  /**
   * Serializa errores y contextos sin permitir que referencias circulares,
   * BigInt o valores con serializadores defectuosos interrumpan el request.
   */
  private serialize(value: unknown): string {
    const visited = new WeakSet<object>();

    try {
      const serialized = JSON.stringify(value, (_key, nested: unknown) => {
        if (typeof nested === 'bigint') {
          return nested.toString();
        }

        if (typeof nested === 'object' && nested !== null) {
          if (visited.has(nested)) {
            return '[Circular]';
          }

          visited.add(nested);
        }

        return nested;
      });

      return serialized ?? String(value);
    } catch {
      return '[Unserializable log entry]';
    }
  }
}

export {
  ConsoleErrorLogger as ConsoleLogger,
  ConsoleErrorLogger as ConsoleErrorLoggerAdapter,
};

export default ConsoleErrorLogger;