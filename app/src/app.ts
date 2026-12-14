import express, { type Express, type Router } from 'express';
import { CreateOrderService } from './application/orders/create-order-service';
import { DeleteOrderService } from './application/orders/delete-order-service';
import { GetOrderService } from './application/orders/get-order-service';
import { UpdateOrderService } from './application/orders/update-order-service';
import type { AppConfig } from './config/env';
import type { Clock, ErrorLogger, IdGenerator } from './domain/shared/ports';
import { ConsoleErrorLogger } from './infrastructure/logging/console-error-logger';
import {
  createDynamoClient,
  type DynamoClient,
  type DynamoClientOptions,
} from './infrastructure/persistence/dynamo-client';
import { DynamoOrderRepository } from './infrastructure/persistence/dynamo-order-repository';
import {
  SystemClock,
  UuidIdGenerator,
} from './infrastructure/system/system-adapters';
import { OrdersController } from './interfaces/http/orders-controller';
import { OrdersErrorHandler } from './interfaces/http/orders-error-handler';
import { registerOrderRoutes } from './interfaces/http/orders-routes';

// Composición raíz: aquí se ensamblan los adaptadores y los casos de uso.
// Las reglas de negocio viven en los servicios de aplicación; este archivo
// solo conecta dependencias y no contiene lógica del dominio.

const DEFAULT_ORDERS_TABLE_NAME = 'orders';
const JSON_BODY_LIMIT = '1mb';

export interface CreateAppOptions {
  config?: AppConfig;
  dynamoClient?: DynamoClient;
  dynamoClientOptions?: DynamoClientOptions;
  ordersTableName?: string;
  tableName?: string;
  clock?: Clock;
  idGenerator?: IdGenerator;
  errorLogger?: ErrorLogger;
  logger?: ErrorLogger;
}

function isAppConfig(value: CreateAppOptions | AppConfig): value is AppConfig {
  return 'nodeEnv' in value && 'port' in value && 'dynamodb' in value;
}

function firstNonBlank(...values: Array<string | undefined>): string | undefined {
  for (const value of values) {
    if (typeof value === 'string' && value.trim().length > 0) {
      return value.trim();
    }
  }

  return undefined;
}

function resolveOrdersTableName(
  options: CreateAppOptions,
  config?: AppConfig,
): string {
  return (
    firstNonBlank(
      options.ordersTableName,
      options.tableName,
      config?.ordersTableName,
      config?.dynamodb.tableName,
      process.env.ORDERS_TABLE_NAME,
      process.env.DYNAMODB_TABLE_NAME,
    ) ?? DEFAULT_ORDERS_TABLE_NAME
  );
}

function resolveDynamoClient(
  options: CreateAppOptions,
  config?: AppConfig,
): DynamoClient {
  if (options.dynamoClient !== undefined) {
    return options.dynamoClient;
  }

  return createDynamoClient({
    ...options.dynamoClientOptions,
    region: options.dynamoClientOptions?.region ?? config?.awsRegion,
    endpoint:
      options.dynamoClientOptions?.endpoint ?? config?.dynamoDbEndpoint,
  });
}

export function createApp(): Express;
export function createApp(config: AppConfig): Express;
export function createApp(options: CreateAppOptions): Express;
export function createApp(
  optionsOrConfig: CreateAppOptions | AppConfig = {},
): Express {
  const options: CreateAppOptions = isAppConfig(optionsOrConfig)
    ? { config: optionsOrConfig }
    : optionsOrConfig;
  const config = options.config;
  const clock = options.clock ?? new SystemClock();
  const idGenerator = options.idGenerator ?? new UuidIdGenerator();
  const errorLogger =
    options.errorLogger ??
    options.logger ??
    new ConsoleErrorLogger('orders-api');
  const dynamoClient = resolveDynamoClient(options, config);
  const orderRepository = new DynamoOrderRepository(dynamoClient, {
    tableName: resolveOrdersTableName(options, config),
  });

  // Los servicios de aplicación son dueños de su lógica; aquí solo se instancian.
  const createOrderService = new CreateOrderService(
    orderRepository,
    idGenerator,
    clock,
  );
  const getOrderService = new GetOrderService(orderRepository);
  const updateOrderService = new UpdateOrderService(orderRepository, clock);
  const deleteOrderService = new DeleteOrderService(orderRepository);

  const controller = new OrdersController(
    createOrderService,
    getOrderService,
    updateOrderService,
    deleteOrderService,
  );
  const errorHandler = new OrdersErrorHandler(errorLogger);

  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: JSON_BODY_LIMIT }));

  const router: Router = express.Router();
  registerOrderRoutes(router, controller, errorHandler.handle);
  app.use(router);

  // El manejador de errores se registra después de las rutas para capturar
  // los rechazos propagados por next() desde los controladores.
  app.use(errorHandler.handle);

  return app;
}

export const buildApp = createApp;
export const createApplication = createApp;
export const buildApplication = createApp;
export const createExpressApp = createApp;

export default createApp;