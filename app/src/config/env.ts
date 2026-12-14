import { config as configureDotenv } from 'dotenv';

export interface DynamoDbEnvironmentConfig {
  readonly region: string;
  readonly tableName: string;
  readonly endpoint?: string;
}

export interface AppConfig {
  readonly nodeEnv: string;
  readonly port: number;
  readonly awsRegion: string;
  readonly ordersTableName: string;
  readonly dynamoDbEndpoint?: string;
  readonly region: string;
  readonly tableName: string;
  readonly dynamodbEndpoint?: string;
  readonly dynamodbTableName: string;
  readonly dynamodb: DynamoDbEnvironmentConfig;
  readonly dynamoDb: DynamoDbEnvironmentConfig;
}

export type EnvConfig = AppConfig;
export type EnvironmentConfig = AppConfig;
export type ApplicationConfig = AppConfig;
export type EnvironmentSource = Readonly<Record<string, string | undefined>>;

export const DEFAULT_PORT = 3000;
export const DEFAULT_AWS_REGION = 'us-east-1';
export const DEFAULT_ORDERS_TABLE_NAME = 'orders';
export const DEFAULT_NODE_ENV = 'development';

let dotenvLoaded = false;

/**
 * Carga .env una sola vez y únicamente cuando se lee process.env.
 *
 * La ausencia del archivo no es un error: las variables no secretas tienen
 * valores locales por defecto y las credenciales de AWS permanecen fuera de
 * esta configuración para que las resuelva la cadena estándar del SDK.
 */
function ensureDotenvLoaded(source: EnvironmentSource): void {
  if (dotenvLoaded || source !== process.env) {
    return;
  }

  dotenvLoaded = true;
  configureDotenv();
}

function readFirst(
  source: EnvironmentSource,
  ...keys: readonly string[]
): string | undefined {
  for (const key of keys) {
    const value = source[key]?.trim();

    if (value !== undefined && value.length > 0) {
      return value;
    }
  }

  return undefined;
}

function readPort(source: EnvironmentSource): number {
  const rawPort = readFirst(source, 'PORT', 'APP_PORT');

  if (rawPort === undefined) {
    return DEFAULT_PORT;
  }

  if (!/^\d+$/.test(rawPort)) {
    throw new Error(
      `Invalid PORT value "${rawPort}". Expected an integer between 1 and 65535.`,
    );
  }

  const port = Number(rawPort);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(
      `Invalid PORT value "${rawPort}". Expected an integer between 1 and 65535.`,
    );
  }

  return port;
}

function readTableName(source: EnvironmentSource): string {
  const tableName =
    readFirst(
      source,
      'ORDERS_TABLE_NAME',
      'DYNAMODB_TABLE_NAME',
      'ORDERS_TABLE',
    ) ?? DEFAULT_ORDERS_TABLE_NAME;

  if (
    tableName.length < 3 ||
    tableName.length > 255 ||
    !/^[A-Za-z0-9_.-]+$/.test(tableName)
  ) {
    throw new Error(
      `Invalid ORDERS_TABLE_NAME value "${tableName}". ` +
        'Use between 3 and 255 letters, numbers, dots, underscores or hyphens.',
    );
  }

  return tableName;
}

function readAwsRegion(source: EnvironmentSource): string {
  return (
    readFirst(source, 'AWS_REGION', 'AWS_DEFAULT_REGION') ??
    DEFAULT_AWS_REGION
  );
}

function readDynamoDbEndpoint(
  source: EnvironmentSource,
): string | undefined {
  const endpoint = readFirst(
    source,
    'DYNAMODB_ENDPOINT',
    'DYNAMODB_ENDPOINT_URL',
  );

  if (endpoint === undefined) {
    return undefined;
  }

  let parsedEndpoint: URL;

  try {
    parsedEndpoint = new URL(endpoint);
  } catch {
    throw new Error(
      `Invalid DYNAMODB_ENDPOINT value "${endpoint}". Expected an absolute HTTP URL.`,
    );
  }

  if (
    parsedEndpoint.protocol !== 'http:' &&
    parsedEndpoint.protocol !== 'https:'
  ) {
    throw new Error(
      `Invalid DYNAMODB_ENDPOINT protocol "${parsedEndpoint.protocol}". ` +
        'Only http and https are supported.',
    );
  }

  return endpoint;
}

/**
 * Construye una configuración inmutable a partir de una fuente de variables.
 *
 * Recibir la fuente como parámetro permite probar la normalización sin mutar
 * process.env. Cuando no se proporcionan variables externas, la aplicación
 * conserva los valores necesarios para desarrollo local.
 */
export function loadEnvConfig(
  source: EnvironmentSource = process.env,
): AppConfig {
  ensureDotenvLoaded(source);

  const nodeEnv =
    readFirst(source, 'NODE_ENV', 'APP_ENV') ?? DEFAULT_NODE_ENV;
  const port = readPort(source);
  const awsRegion = readAwsRegion(source);
  const ordersTableName = readTableName(source);
  const dynamoDbEndpoint = readDynamoDbEndpoint(source);

  const dynamodb: DynamoDbEnvironmentConfig = {
    region: awsRegion,
    tableName: ordersTableName,
    endpoint: dynamoDbEndpoint,
  };

  return {
    nodeEnv,
    port,
    awsRegion,
    ordersTableName,
    dynamoDbEndpoint,
    region: awsRegion,
    tableName: ordersTableName,
    dynamodbEndpoint: dynamoDbEndpoint,
    dynamodbTableName: ordersTableName,
    dynamodb,
    dynamoDb: dynamodb,
  };
}

let cachedConfig: AppConfig | undefined;

/**
 * Devuelve la configuración compartida del proceso. Una fuente explícita se
 * procesa sin alterar la caché, lo que resulta útil para pruebas aisladas.
 */
export function getEnvConfig(source?: EnvironmentSource): AppConfig {
  if (source !== undefined) {
    return loadEnvConfig(source);
  }

  if (cachedConfig === undefined) {
    cachedConfig = loadEnvConfig();
  }

  return cachedConfig;
}

export const loadEnv = loadEnvConfig;
export const loadConfig = loadEnvConfig;
export const loadEnvironment = loadEnvConfig;
export const readEnvConfig = loadEnvConfig;
export const getEnv = getEnvConfig;
export const getConfig = getEnvConfig;

export const env: AppConfig = getEnvConfig();
export const appConfig: AppConfig = env;
export const config: AppConfig = env;
export const environment: AppConfig = env;

export default env;