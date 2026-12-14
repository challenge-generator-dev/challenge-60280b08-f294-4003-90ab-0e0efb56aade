import {
  Order,
  OrderItem,
  OrderStatus,
  isOrderStatus,
} from '../../domain/orders/order';
import { RepositoryError } from '../../domain/orders/errors';

/**
 * Forma en la que una orden se almacena en DynamoDB.
 *
 * Se mantiene separada del modelo de dominio para que un cambio en la
 * persistencia no obligue a modificar las reglas de negocio.
 */
export interface OrderRecord {
  id: string;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
  items: OrderItemRecord[];
}

export interface OrderItemRecord {
  productId: string;
  quantity: number;
}

export type StoredOrderRecord = OrderRecord;
export type DynamoOrderRecord = OrderRecord;

export function toOrderRecord(order: Order): OrderRecord {
  if (!order || typeof order.id !== 'string' || order.id.trim().length === 0) {
    throw new RepositoryError('Cannot persist an order without a valid id');
  }

  if (!isOrderStatus(order.status)) {
    throw new RepositoryError(
      `Cannot persist order ${order.id} with an unsupported status`,
    );
  }

  return {
    id: order.id,
    status: order.status,
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
    items: order.items.map((item) => toOrderItemRecord(item)),
  };
}

export function toDomainOrder(record: OrderRecord): Order {
  assertOrderRecord(record);

  return {
    id: record.id,
    status: record.status,
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
    items: record.items.map((item) => ({
      productId: item.productId,
      quantity: item.quantity,
    })),
  };
}

export function fromDynamoItem(value: unknown): Order {
  return toDomainOrder(parseOrderRecord(value));
}

export function parseOrderRecord(value: unknown): OrderRecord {
  assertOrderRecord(value);

  return {
    id: value.id,
    status: value.status,
    createdAt: value.createdAt,
    updatedAt: value.updatedAt,
    items: value.items.map((item) => ({
      productId: item.productId,
      quantity: item.quantity,
    })),
  };
}

function toOrderItemRecord(item: OrderItem): OrderItemRecord {
  return {
    productId: item.productId,
    quantity: item.quantity,
  };
}

function assertOrderRecord(value: unknown): asserts value is OrderRecord {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new RepositoryError('The stored order item is not a valid record');
  }

  const candidate = value as Record<string, unknown>;

  if (typeof candidate.id !== 'string' || candidate.id.trim().length === 0) {
    throw new RepositoryError('The stored order record has no valid id');
  }

  if (!isOrderStatus(candidate.status)) {
    throw new RepositoryError(
      `The stored order ${candidate.id} has an unsupported status`,
    );
  }

  if (
    typeof candidate.createdAt !== 'string' ||
    candidate.createdAt.trim().length === 0 ||
    typeof candidate.updatedAt !== 'string' ||
    candidate.updatedAt.trim().length === 0
  ) {
    throw new RepositoryError(
      `The stored order ${candidate.id} has invalid timestamps`,
    );
  }

  if (!Array.isArray(candidate.items)) {
    throw new RepositoryError(`The stored order ${candidate.id} has no items`);
  }

  const storedItems = candidate.items;

  storedItems.forEach((item: unknown, index: number) => {
    if (typeof item !== 'object' || item === null || Array.isArray(item)) {
      throw new RepositoryError(
        `The stored order ${candidate.id} contains an invalid item at position ${index}`,
      );
    }

    const storedItem = item as Record<string, unknown>;

    if (
      typeof storedItem.productId !== 'string' ||
      storedItem.productId.trim().length === 0 ||
      typeof storedItem.quantity !== 'number' ||
      !Number.isInteger(storedItem.quantity) ||
      storedItem.quantity <= 0
    ) {
      throw new RepositoryError(
        `The stored order ${candidate.id} contains an invalid item at position ${index}`,
      );
    }
  });
}

export const orderToRecord = toOrderRecord;
export const recordToOrder = toDomainOrder;
export const toStoredOrderRecord = toOrderRecord;
export const fromOrderRecord = toDomainOrder;
export const toDynamoItem = toOrderRecord;