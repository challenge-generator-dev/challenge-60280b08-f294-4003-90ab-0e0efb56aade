import {
  DynamoDBClient,
  DynamoDBClientConfig,
} from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';

/**
 * Tipo que consumen los repositorios. Se expone como alias para que la capa de
 * aplicación no dependa de los tipos concretos del SDK de AWS.
 */
export type DynamoClient = DynamoDBDocumentClient;
export type DynamoDocumentClient = DynamoDBDocumentClient;

export interface DynamoClientOptions {
  region?: string;
  endpoint?: string;
  tableName?: string;
}

export const DEFAULT_AWS_REGION = 'us-east-1';
export const DEFAULT_ORDERS_TABLE_NAME = 'orders';

function firstNonBlank(
  ...values: Array<string | undefined>
): string | undefined {
  for (const value of values) {
    if (typeof value === 'string' && value.trim().length > 0) {
      return value.trim();
    }
  }

  return undefined;
}

export function resolveAwsRegion(explicitRegion?: string): string {
  return (
    firstNonBlank(
      explicitRegion,
      process.env.AWS_REGION,
      process.env.AWS_DEFAULT_REGION,
    ) ?? DEFAULT_AWS_REGION
  );
}

export function resolveDynamoEndpoint(
  explicitEndpoint?: string,
): string | undefined {
  return firstNonBlank(
    explicitEndpoint,
    process.env.DYNAMODB_ENDPOINT,
    process.env.AWS_ENDPOINT_URL_DYNAMODB,
    process.env.AWS_ENDPOINT_URL,
  );
}

export function resolveOrdersTableName(explicitTableName?: string): string {
  return (
    firstNonBlank(
      explicitTableName,
      process.env.ORDERS_TABLE_NAME,
      process.env.DYNAMODB_TABLE_NAME,
    ) ?? DEFAULT_ORDERS_TABLE_NAME
  );
}

/**
 * Crea el cliente documental sin abrir conexiones. El SDK resuelve las
 * credenciales con su cadena estándar y la primera llamada de red ocurre
 * recién cuando un repositorio ejecuta un comando.
 */
export function createDynamoClient(
  options: DynamoClientOptions = {},
): DynamoClient {
  const config: DynamoDBClientConfig = {
    region: resolveAwsRegion(options.region),
  };

  const endpoint = resolveDynamoEndpoint(options.endpoint);

  if (endpoint !== undefined) {
    config.endpoint = endpoint;
  }

  const lowLevelClient = new DynamoDBClient(config);

  return DynamoDBDocumentClient.from(lowLevelClient, {
    marshallOptions: {
      removeUndefinedValues: true,
      convertEmptyValues: false,
    },
    unmarshallOptions: {
      wrapNumbers: false,
    },
  });
}

export function createDynamoClientFromEnv(
  overrides: DynamoClientOptions = {},
): DynamoClient {
  return createDynamoClient(overrides);
}

export const createDynamoDocumentClient = createDynamoClient;
export const createOrdersDynamoClient = createDynamoClient;
export const buildDynamoClient = createDynamoClient;

let sharedClient: DynamoClient | undefined;

/**
 * Provee una instancia compartida para la composición de la aplicación.
 * La creación es perezosa: la ausencia de región, tabla o credenciales no
 * impide que el proceso arranque ni que GET /health responda.
 */
export function getDynamoClient(options?: DynamoClientOptions): DynamoClient {
  if (sharedClient === undefined) {
    sharedClient = createDynamoClient(options);
  }

  return sharedClient;
}

export function resetDynamoClient(): void {
  sharedClient = undefined;
}