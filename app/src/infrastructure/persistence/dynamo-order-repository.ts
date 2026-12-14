// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ConditionalCheckFailedException } from '@aws-sdk/client-dynamodb';
import {
  DeleteCommand,
  GetCommand,
  PutCommand,
} from '@aws-sdk/lib-dynamodb';
import {
  OrderAlreadyExistsError,
  OrderNotFoundError,
  RepositoryError,
} from '../../domain/orders/errors';
import { OrderRepository } from '../../domain/orders/order-repository';
import {
  Order,
  OrderItem,
  assertValidOrderItems,
  isOrderStatus,
} from '../../domain/orders/order';
import type { DynamoClient } from './dynamo-client';
import type { OrderRecord } from './order-record';

export { RepositoryError as OrderRepositoryError };

export interface DynamoOrderRepositoryOptions {
  tableName?: string;
  ordersTableName?: string;
}

interface StoredOrderRecord {
  id: string;
  status: Order['status'];
  createdAt: string;
  updatedAt: string;
  items: OrderItem[];
}

interface DynamoCommandSender {
  send(command: unknown): Promise<unknown>;
}

/**
 * Adaptador de persistencia que mantiene las condiciones de escritura de DynamoDB.
 */
export class DynamoOrderRepository implements OrderRepository {
  private readonly client: DynamoClient;
  private readonly tableName: string;

  constructor(
    client: DynamoClient,
    tableNameOrOptions?: string | DynamoOrderRepositoryOptions,
  ) {
    this.client = client;
    this.tableName = this.resolveTableName(tableNameOrOptions);
  }

  async create(order: Order): Promise<void> {
    throw new Error('TODO(reto): create');
  }

  async save(order: Order): Promise<void> {
    throw new Error('TODO(reto): save');
  }

  async findById(id: string): Promise<Order | null> {
    throw new Error('TODO(reto): findById');
  }

  async update(order: Order): Promise<void> {
    throw new Error('TODO(reto): update');
  }

  async delete(id: string): Promise<void> {
    throw new Error('TODO(reto): delete');
  }

  private async sendCommand(
    command: PutCommand | GetCommand | DeleteCommand,
  ): Promise<unknown> {
    throw new Error('TODO(reto): sendCommand');
  }

  private toOrderRecord(order: Order): OrderRecord {
    throw new Error('TODO(reto): toOrderRecord');
  }

  private toDomainOrder(value: unknown): Order {
    throw new Error('TODO(reto): toDomainOrder');
  }

  private translatePersistenceError(
    error: unknown,
    operation: 'create' | 'find' | 'update' | 'delete',
    orderId: string,
  ): Error {
    throw new Error('TODO(reto): translatePersistenceError');
  }

  private isConditionalCheckFailed(error: unknown): boolean {
    throw new Error('TODO(reto): isConditionalCheckFailed');
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    throw new Error('TODO(reto): isRecord');
  }

  private resolveTableName(
    tableNameOrOptions?: string | DynamoOrderRepositoryOptions,
  ): string {
    if (typeof tableNameOrOptions === 'string') {
      const tableName = tableNameOrOptions.trim();
      if (tableName.length > 0) {
        return tableName;
      }
    }

    if (tableNameOrOptions && typeof tableNameOrOptions === 'object') {
      const configuredName =
        tableNameOrOptions.tableName ?? tableNameOrOptions.ordersTableName;

      if (typeof configuredName === 'string' && configuredName.trim().length > 0) {
        return configuredName.trim();
      }
    }

    const environmentName = process.env.ORDERS_TABLE_NAME;
    return environmentName && environmentName.trim().length > 0
      ? environmentName.trim()
      : 'orders';
  }
}