import {
  InvalidOrderStateTransitionError,
  OrderValidationError,
} from './errors';

/**
 * Estados posibles de una orden. Se exponen como constantes para poder usar
 * tanto OrderStatus.PENDING como el literal 'PENDING' sin conversiones.
 */
export const OrderStatus = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  CANCELLED: 'CANCELLED',
} as const;

export type OrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus];

export const ORDER_STATUSES: readonly OrderStatus[] = [
  OrderStatus.PENDING,
  OrderStatus.CONFIRMED,
  OrderStatus.CANCELLED,
];

export interface OrderItem {
  productId: string;
  quantity: number;
}

/**
 * Representación persistible de una orden. Las fechas viajan como cadenas
 * ISO-8601 para mantener el mismo contrato en dominio, DynamoDB y HTTP.
 */
export interface Order {
  id: string;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
  items: OrderItem[];
}

export type OrderEntity = Order;

export interface CreateOrderData {
  id: string;
  items: OrderItem[];
  createdAt: string;
  updatedAt: string;
  status?: OrderStatus;
}

const TERMINAL_STATUSES: readonly OrderStatus[] = [
  OrderStatus.CONFIRMED,
  OrderStatus.CANCELLED,
];

const ALLOWED_TRANSITIONS: Record<OrderStatus, readonly OrderStatus[]> = {
  [OrderStatus.PENDING]: [OrderStatus.CONFIRMED, OrderStatus.CANCELLED],
  [OrderStatus.CONFIRMED]: [],
  [OrderStatus.CANCELLED]: [],
};

export function isOrderStatus(value: unknown): value is OrderStatus {
  return (
    typeof value === 'string' &&
    (ORDER_STATUSES as readonly string[]).includes(value)
  );
}

export function isTerminalOrderStatus(status: OrderStatus): boolean {
  return TERMINAL_STATUSES.includes(status);
}

/**
 * Una actualización que conserva el estado actual es idempotente. Cualquier
 * cambio real debe pertenecer a la tabla de transiciones permitidas.
 */
export function canTransitionOrderStatus(
  currentStatus: OrderStatus,
  nextStatus: OrderStatus,
): boolean {
  if (!isOrderStatus(currentStatus) || !isOrderStatus(nextStatus)) {
    return false;
  }

  if (currentStatus === nextStatus) {
    return true;
  }

  return ALLOWED_TRANSITIONS[currentStatus].includes(nextStatus);
}

export function assertValidOrderStatusTransition(
  currentStatus: OrderStatus,
  nextStatus: OrderStatus,
): void {
  if (!isOrderStatus(currentStatus)) {
    throw new OrderValidationError('The stored order status is invalid', [
      `Unknown current status: ${String(currentStatus)}`,
    ]);
  }

  if (!isOrderStatus(nextStatus)) {
    throw new OrderValidationError('The requested order status is invalid', [
      `status must be one of: ${ORDER_STATUSES.join(', ')}`,
    ]);
  }

  if (!canTransitionOrderStatus(currentStatus, nextStatus)) {
    throw new InvalidOrderStateTransitionError(currentStatus, nextStatus);
  }
}

/**
 * Devuelve todos los problemas de los ítems para que la capa HTTP pueda
 * responder con detalles útiles en una sola validación.
 */
export function collectOrderItemErrors(items: unknown): string[] {
  if (!Array.isArray(items)) {
    return ['items must be an array'];
  }

  if (items.length === 0) {
    return ['items must contain at least one product'];
  }

  const errors: string[] = [];
  const seenProductIds = new Set<string>();

  items.forEach((item: unknown, index: number) => {
    if (typeof item !== 'object' || item === null || Array.isArray(item)) {
      errors.push(`items[${index}] must be an object`);
      return;
    }

    const candidate = item as Record<string, unknown>;
    const productId = candidate.productId;
    const quantity = candidate.quantity;

    if (typeof productId !== 'string' || productId.trim().length === 0) {
      errors.push(`items[${index}].productId must be a non-empty string`);
    } else if (seenProductIds.has(productId)) {
      errors.push(`items[${index}].productId is duplicated: ${productId}`);
    } else {
      seenProductIds.add(productId);
    }

    if (
      typeof quantity !== 'number' ||
      !Number.isInteger(quantity) ||
      quantity <= 0
    ) {
      errors.push(`items[${index}].quantity must be a positive integer`);
    }
  });

  return errors;
}

export function assertValidOrderItems(
  items: unknown,
): asserts items is OrderItem[] {
  const errors = collectOrderItemErrors(items);

  if (errors.length > 0) {
    throw new OrderValidationError('The order items are invalid', errors);
  }
}

export function cloneOrderItems(items: readonly OrderItem[]): OrderItem[] {
  return items.map((item) => ({
    productId: item.productId,
    quantity: item.quantity,
  }));
}

export function createOrder(data: CreateOrderData): Order {
  if (typeof data.id !== 'string' || data.id.trim().length === 0) {
    throw new OrderValidationError('The order identifier is invalid', [
      'id must be a non-empty string',
    ]);
  }

  if (data.status !== undefined && !isOrderStatus(data.status)) {
    throw new OrderValidationError('The order status is invalid', [
      `status must be one of: ${ORDER_STATUSES.join(', ')}`,
    ]);
  }

  assertValidOrderItems(data.items);

  return {
    id: data.id,
    status: data.status ?? OrderStatus.PENDING,
    createdAt: data.createdAt,
    updatedAt: data.updatedAt,
    items: cloneOrderItems(data.items),
  };
}

export const buildOrder = createOrder;

export function applyOrderStatusTransition(
  order: Order,
  nextStatus: OrderStatus,
  updatedAt: string,
): Order {
  assertValidOrderStatusTransition(order.status, nextStatus);

  return {
    ...order,
    status: nextStatus,
    updatedAt,
    items: cloneOrderItems(order.items),
  };
}

export function replaceOrderItems(
  order: Order,
  items: OrderItem[],
  updatedAt: string,
): Order {
  assertValidOrderItems(items);

  return {
    ...order,
    updatedAt,
    items: cloneOrderItems(items),
  };
}

export const updateOrderItems = replaceOrderItems;