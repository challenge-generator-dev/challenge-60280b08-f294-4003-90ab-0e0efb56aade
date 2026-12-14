import type { Server } from 'http';

import { createApp } from './app';
import { type AppConfig, loadEnv } from './config/env';
import { ConsoleErrorLogger } from './infrastructure/logging/console-error-logger';

export function startServer(config: AppConfig = loadEnv()): Server {
  const logger = new ConsoleErrorLogger('orders-api');
  // createApp recibe una única opción con la configuración y el logger de errores.
  const app = createApp({ config, errorLogger: logger, logger });

  // El arranque solo abre el puerto HTTP. DynamoDB se contacta bajo demanda,
  // por lo que /health puede verificarse aunque la tabla no esté disponible.
  const server = app.listen(config.port, () => {
    logger.info('HTTP server listening', {
      port: config.port,
      environment: config.nodeEnv,
      healthPath: '/health',
      ordersPath: '/orders',
    });
  });

  server.on('error', (error: Error) => {
    logger.error(error, {
      event: 'http_server_error',
      port: config.port,
    });
    process.exitCode = 1;
  });

  return server;
}

function registerShutdownHandlers(
  server: Server,
  logger: ConsoleErrorLogger,
): void {
  let shutdownStarted = false;

  const shutdown = (signal: NodeJS.Signals): void => {
    if (shutdownStarted) {
      return;
    }

    shutdownStarted = true;
    logger.info('Stopping HTTP server', { signal });

    // Cierra el listener y deja terminar las peticiones que ya están en curso.
    server.close((error?: Error) => {
      if (error) {
        logger.error(error, {
          event: 'http_server_shutdown_failed',
          signal,
        });
        process.exitCode = 1;
        return;
      }

      logger.info('HTTP server stopped', { signal });
    });
  };

  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));
}

if (require.main === module) {
  const logger = new ConsoleErrorLogger('orders-bootstrap');

  try {
    const server = startServer();
    registerShutdownHandlers(server, logger);
  } catch (error) {
    logger.error(error, { event: 'application_start_failed' });
    process.exitCode = 1;
  }
}