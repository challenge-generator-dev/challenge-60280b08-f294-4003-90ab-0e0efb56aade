import {
  Order,
  OrderItem,
  assertValidOrderItems,
  isOrderStatus,
} from '../../domain/orders/order';
import { ValidationError } from '../../domain/orders/errors';

export interface OrderItemRequest {
  productId: string;
  quantity: number;
}

export interface CreateOrderRequest {
  items: OrderItemRequest[];
}

export interface UpdateOrderRequest {
  status?: string;
  items?: OrderItemRequest[];
}

export interface OrderResponse {
  id: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  items: OrderItem[];
}

export interface HttpErrorResponse {
  error: string;
  message: string;
  details?: string[];
}

export interface HealthResponse {
  status: string;
}

export interface OrderIdParams {
  id: string;
}

/**
 * DELETE /orders/:id responde 204 y no serializa ningún cuerpo.
 */
export type NoContentResponse = undefined;
export type EmptyResponseBody = undefined;

export type CreateOrderHttpRequest = CreateOrderRequest;
export type UpdateOrderHttpRequest = UpdateOrderRequest;
export type CreateOrderBody = CreateOrderRequest;
export type UpdateOrderBody = UpdateOrderRequest;
export type OrderItemPayload = OrderItemRequest;
export type OrderItemResponse = OrderItem;
export type OrderDto = OrderResponse;
export type ErrorResponse = HttpErrorResponse;

const CREATE_ORDER_FIELDS = ['items'];
const UPDATE_ORDER_FIELDS = ['status', 'items'];
const SERVER_MANAGED_FIELDS = ['id', 'createdAt', 'updatedAt'];

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function findUnsupportedFields(
  body: Record<string, unknown>,
  allowedFields: readonly string[],
): string[] {
  return Object.keys(body).filter((field) => !allowedFields.includes(field));
}

function rejectUnsupportedFields(
  body: Record<string, unknown>,
  allowedFields: readonly string[],
  operation: string,
): void {
  const unsupportedFields = findUnsupportedFields(body, allowedFields);

  if (unsupportedFields.length === 0) {
    return;
  }

  const details = [
    `Unsupported field(s) for ${operation}: ${unsupportedFields.join(', ')}`,
  ];
  const protectedFields = unsupportedFields.filter((field) =>
    SERVER_MANAGED_FIELDS.includes(field),
  );

  if (protectedFields.length > 0) {
    details.push(
      `${protectedFields.join(', ')} are managed by the server and cannot be supplied by the client`,
    );
  }

  throw new ValidationError('The request contains unsupported fields', details);
}

export function parseCreateOrderRequest(body: unknown): CreateOrderRequest {
  if (!isPlainRecord(body)) {
    throw new ValidationError('The request body is invalid', [
      'body must be a JSON object',
    ]);
  }

  rejectUnsupportedFields(body, CREATE_ORDER_FIELDS, 'order creation');

  if (!('items' in body)) {
    throw new ValidationError('The order creation request is invalid', [
      'items is required',
    ]);
  }

  assertValidOrderItems(body.items);

  return {
    items: body.items.map((item) => ({
      productId: item.productId,
      quantity: item.quantity,
    })),
  };
}

export function parseUpdateOrderRequest(body: unknown): UpdateOrderRequest {
  if (!isPlainRecord(body)) {
    throw new ValidationError('The request body is invalid', [
      'body must be a JSON object',
    ]);
  }

  rejectUnsupportedFields(body, UPDATE_ORDER_FIELDS, 'order update');

  const hasStatus = body.status !== undefined;
  const hasItems = body.items !== undefined;

  if (!hasStatus && !hasItems) {
    throw new ValidationError('The order update is empty', [
      'At least one of status or items must be provided',
    ]);
  }

  const request: UpdateOrderRequest = {};

  if (hasStatus) {
    if (!isOrderStatus(body.status)) {
      throw new ValidationError('The requested order status is invalid', [
        'status must be one of: PENDING, CONFIRMED, CANCELLED',
      ]);
    }

    request.status = body.status;
  }

  if (hasItems) {
    assertValidOrderItems(body.items);
    request.items = body.items.map((item) => ({
      productId: item.productId,
      quantity: item.quantity,
    }));
  }

  return request;
}

export const validateCreateOrderRequest = parseCreateOrderRequest;
export const validateUpdateOrderRequest = parseUpdateOrderRequest;

export function toOrderResponse(order: Order): OrderResponse {
  return {
    id: order.id,
    status: order.status,
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
    items: order.items.map((item) => ({
      productId: item.productId,
      quantity: item.quantity,
    })),
  };
}

export const mapOrderToResponse = toOrderResponse;