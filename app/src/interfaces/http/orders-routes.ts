import { Router } from 'express';
import type { ErrorRequestHandler, RequestHandler } from 'express';
import type { ErrorLogger } from '../../domain/shared/ports';
import { OrdersController } from './orders-controller';
import type { OrdersHttpController } from './orders-controller';
import { OrdersErrorHandler } from './orders-error-handler';

export interface ErrorHandlerProvider {
  handle?: ErrorRequestHandler;
  middleware?: ErrorRequestHandler;
}

export type OrdersErrorHandlerInput =
  | ErrorRequestHandler
  | OrdersErrorHandler
  | ErrorHandlerProvider
  | ErrorLogger;

export interface OrdersRouterOptions {
  controller: OrdersHttpController;
  errorHandler?: OrdersErrorHandlerInput;
  errorLogger?: ErrorLogger;
  logger?: ErrorLogger;
}

type MountMode = 'mounted' | 'root';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isErrorLogger(value: unknown): value is ErrorLogger {
  return isRecord(value) && typeof value.error === 'function';
}

function resolveOrdersErrorHandler(
  errorHandler?: OrdersErrorHandlerInput,
  errorLogger?: ErrorLogger,
): ErrorRequestHandler {
  if (typeof errorHandler === 'function') {
    return errorHandler;
  }

  if (isRecord(errorHandler)) {
    if (typeof errorHandler.handle === 'function') {
      return errorHandler.handle as ErrorRequestHandler;
    }

    if (typeof errorHandler.middleware === 'function') {
      return errorHandler.middleware as ErrorRequestHandler;
    }

    if (isErrorLogger(errorHandler)) {
      return new OrdersErrorHandler(errorHandler).handle;
    }
  }

  return new OrdersErrorHandler(errorLogger).handle;
}

function restrictToMountMode(
  mode: MountMode,
  handler: RequestHandler,
): RequestHandler {
  return (req, res, next): void => {
    const baseUrl = req.baseUrl;
    const isMounted = baseUrl !== '' && baseUrl !== '/';

    if (isMounted !== (mode === 'mounted')) {
      next();
      return;
    }

    handler(req, res, next);
  };
}

function registerOrderEndpoints(
  router: Router,
  controller: OrdersHttpController,
): void {
  const mounted = (handler: RequestHandler): RequestHandler =>
    restrictToMountMode('mounted', handler);
  const root = (handler: RequestHandler): RequestHandler =>
    restrictToMountMode('root', handler);

  router.post('/', mounted(controller.createOrder));
  router.get('/:id', mounted(controller.getOrderById));
  router.put('/:id', mounted(controller.replaceOrder));
  router.patch('/:id', mounted(controller.patchOrder));
  router.delete('/:id', mounted(controller.deleteOrder));

  router.post('/orders', root(controller.createOrder));
  router.get('/orders/:id', root(controller.getOrderById));
  router.put('/orders/:id', root(controller.replaceOrder));
  router.patch('/orders/:id', root(controller.patchOrder));
  router.delete('/orders/:id', root(controller.deleteOrder));
  router.get('/health', root(controller.health));
}

export function registerOrdersRoutes(
  router: Router,
  controller: OrdersHttpController,
  errorHandler?: OrdersErrorHandlerInput,
  errorLogger?: ErrorLogger,
): Router {
  registerOrderEndpoints(router, controller);
  router.use(resolveOrdersErrorHandler(errorHandler, errorLogger));
  return router;
}

function isOrdersRouterOptions(
  value: OrdersHttpController | OrdersRouterOptions,
): value is OrdersRouterOptions {
  return isRecord(value) && 'controller' in value;
}

export function createOrdersRouter(options: OrdersRouterOptions): Router;
export function createOrdersRouter(
  controller: OrdersHttpController,
  errorHandler?: OrdersErrorHandlerInput,
  errorLogger?: ErrorLogger,
): Router;
export function createOrdersRouter(
  controllerOrOptions: OrdersHttpController | OrdersRouterOptions,
  errorHandler?: OrdersErrorHandlerInput,
  errorLogger?: ErrorLogger,
): Router {
  const options: OrdersRouterOptions = isOrdersRouterOptions(
    controllerOrOptions,
  )
    ? controllerOrOptions
    : {
        controller: controllerOrOptions,
        errorHandler,
        errorLogger,
      };
  const router = Router();
  const resolvedErrorHandler = resolveOrdersErrorHandler(
    options.errorHandler,
    options.errorLogger ?? options.logger,
  );

  return registerOrdersRoutes(
    router,
    options.controller,
    resolvedErrorHandler,
  );
}

export { OrdersController };
export const createOrdersRoutes = createOrdersRouter;
export const createOrderRouter = createOrdersRouter;
export const registerOrderRoutes = registerOrdersRoutes;
export default createOrdersRouter;