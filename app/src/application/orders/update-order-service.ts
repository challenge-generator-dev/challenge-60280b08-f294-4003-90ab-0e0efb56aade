// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  Order,
  OrderItem,
  OrderStatus,
  assertValidOrderItems,
  isOrderStatus,
} from '../../domain/orders/order';
import {
  OrderConflictError,
  OrderNotFoundError,
  OrderValidationError,
} from '../../domain/orders/errors';
import { OrderRepository } from '../../domain/orders/order-repository';
import { Clock } from '../../domain/shared/ports';
import {
  UpdateOrderCommand,
  UpdateOrderInput,
  UpdateOrderUseCase,
} from './order-use-cases';

/**
 * Forma admitida para la actualización: solo status e items, más los campos
 * protegidos que pueden llegar en una petición y deben ser rechazados.
 */
export type UpdateOrderPatch = Partial<
  Pick<UpdateOrderInput, 'status' | 'items'>
> & {
  id?: string;
  createdAt?: string;
  updatedAt?: string;
};

interface NormalizedOrderPatch {
  status?: OrderStatus;
  items?: OrderItem[];
}

/**
 * Caso de uso de actualización parcial de una orden.
 * Valida la forma del cambio, respeta las transiciones de estado y delega
 * la escritura condicional en el puerto de persistencia.
 */
export class UpdateOrderService implements UpdateOrderUseCase {
  private readonly orderRepository: OrderRepository;
  private readonly clock: Clock;

  constructor(orderRepository: OrderRepository, clock: Clock) {
    this.orderRepository = orderRepository;
    this.clock = clock;
  }

  async execute(orderId: string, patch: UpdateOrderPatch): Promise<Order>;
  async execute(command: UpdateOrderCommand): Promise<Order>;
  async execute(
    orderIdOrCommand: string | UpdateOrderCommand,
    patch?: UpdateOrderPatch,
  ): Promise<Order> {
    throw new Error('TODO(reto): execute');
  }

  private normalizeArguments(
    orderIdOrCommand: string | UpdateOrderCommand,
    patch?: UpdateOrderPatch,
  ): { orderId: string; patch: UpdateOrderPatch } {
    if (typeof orderIdOrCommand === 'string') {
      return {
        orderId: orderIdOrCommand,
        patch: patch ?? {},
      };
    }

    if (orderIdOrCommand !== null && typeof orderIdOrCommand === 'object') {
      const command = orderIdOrCommand;
      const commandPatch: UpdateOrderPatch = {};

      if (command.status !== undefined) {
        commandPatch.status = command.status;
      }

      if (command.items !== undefined) {
        commandPatch.items = command.items;
      }

      return {
        orderId: typeof command.id === 'string' ? command.id : '',
        patch: commandPatch,
      };
    }

    return { orderId: '', patch: {} };
  }

  private assertValidOrderId(orderId: string): void {
    throw new Error('TODO(reto): assertValidOrderId');
  }

  private validatePatch(
    patch: UpdateOrderPatch,
    orderId: string,
  ): NormalizedOrderPatch {
    throw new Error('TODO(reto): validatePatch');
  }

  private applyPatch(
    existingOrder: Order,
    patch: NormalizedOrderPatch,
  ): Order {
    throw new Error('TODO(reto): applyPatch');
  }

  private assertTransitionAllowed(order: Order, nextStatus: OrderStatus): void {
    throw new Error('TODO(reto): assertTransitionAllowed');
  }
}