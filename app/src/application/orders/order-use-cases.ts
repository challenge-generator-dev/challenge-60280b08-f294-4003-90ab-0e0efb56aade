import {
  Order,
  OrderItem,
  OrderStatus,
  assertValidOrderItems,
  isOrderStatus,
} from '../../domain/orders/order';
import { ValidationError } from '../../domain/orders/errors';

export interface CreateOrderCommand {
  items: OrderItem[];
}

export interface UpdateOrderCommand {
  id: string;
  status?: OrderStatus | string;
  items?: OrderItem[];
}

export interface GetOrderByIdQuery {
  id: string;
}

export interface DeleteOrderCommand {
  id: string;
}

export type CreateOrderInput = CreateOrderCommand;
export type UpdateOrderInput = UpdateOrderCommand;
export type GetOrderInput = GetOrderByIdQuery;
export type DeleteOrderInput = DeleteOrderCommand;
export type OrderIdQuery = GetOrderByIdQuery;

export interface UseCase<TCommand, TResult> {
  execute(command: TCommand): Promise<TResult>;
}

export interface CreateOrderUseCase
  extends UseCase<CreateOrderCommand, Order> {}

export interface GetOrderByIdUseCase
  extends UseCase<GetOrderByIdQuery, Order> {}

export interface UpdateOrderUseCase
  extends UseCase<UpdateOrderCommand, Order> {}

export interface DeleteOrderUseCase
  extends UseCase<DeleteOrderCommand, void> {}

export type GetOrderUseCase = GetOrderByIdUseCase;
export type ReplaceOrderUseCase = UpdateOrderUseCase;
export type PatchOrderUseCase = UpdateOrderUseCase;

export type CreateOrderResult = Order;
export type GetOrderResult = Order;
export type UpdateOrderResult = Order;

export function assertValidOrderId(id: unknown): asserts id is string {
  if (typeof id !== 'string' || id.trim().length === 0) {
    throw new ValidationError('The order identifier is invalid', [
      'id must be a non-empty string',
    ]);
  }
}

export function assertCreateOrderCommand(
  command: CreateOrderCommand,
): void {
  if (!command || typeof command !== 'object') {
    throw new ValidationError('The create order command is invalid', [
      'A command object is required',
    ]);
  }

  assertValidOrderItems(command.items);
}

/**
 * Valida la intención de actualización antes de cargar la orden. Las reglas de
 * transición dependen del estado almacenado y se comprueban en el caso de uso.
 */
export function assertUpdateOrderCommand(
  command: UpdateOrderCommand,
): void {
  if (!command || typeof command !== 'object') {
    throw new ValidationError('The update order command is invalid', [
      'A command object is required',
    ]);
  }

  assertValidOrderId(command.id);

  const hasStatus = command.status !== undefined;
  const hasItems = command.items !== undefined;

  if (!hasStatus && !hasItems) {
    throw new ValidationError('The order update is empty', [
      'At least one of status or items must be provided',
    ]);
  }

  if (hasStatus && !isOrderStatus(command.status)) {
    throw new ValidationError('The requested order status is invalid', [
      'status must be one of: PENDING, CONFIRMED, CANCELLED',
    ]);
  }

  if (hasItems) {
    assertValidOrderItems(command.items);
  }
}

export function assertGetOrderByIdQuery(
  query: GetOrderByIdQuery,
): void {
  if (!query || typeof query !== 'object') {
    throw new ValidationError('The get order query is invalid', [
      'A query object is required',
    ]);
  }

  assertValidOrderId(query.id);
}

export function assertDeleteOrderCommand(
  command: DeleteOrderCommand,
): void {
  if (!command || typeof command !== 'object') {
    throw new ValidationError('The delete order command is invalid', [
      'A command object is required',
    ]);
  }

  assertValidOrderId(command.id);
}