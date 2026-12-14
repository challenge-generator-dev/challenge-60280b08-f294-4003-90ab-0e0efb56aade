// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ValidationError } from '../../domain/orders/errors';
import { OrderRepository } from '../../domain/orders/order-repository';
import {
  DeleteOrderCommand,
  DeleteOrderUseCase,
} from './order-use-cases';

/**
 * Caso de uso de eliminación segura de ordenes.
 *
 * Valida el identificador antes de tocar la persistencia, delega una única
 * operación condicional en el repositorio y deja que la ausencia de la orden
 * se propague como OrderNotFoundError sin convertirla en un borrado exitoso.
 */
export class DeleteOrderService implements DeleteOrderUseCase {
  private readonly orderRepository: OrderRepository;

  constructor(orderRepository: OrderRepository) {
    if (
      !orderRepository ||
      typeof orderRepository.delete !== 'function'
    ) {
      throw new ValidationError('The order repository is required', [
        'orderRepository must expose a delete operation',
      ]);
    }

    this.orderRepository = orderRepository;
  }

  async execute(orderId: string): Promise<void>;
  async execute(command: DeleteOrderCommand): Promise<void>;
  async execute(
    orderIdOrCommand: string | DeleteOrderCommand,
  ): Promise<void> {
    throw new Error('TODO(reto): execute');
  }

  private resolveOrderId(
    orderIdOrCommand: string | DeleteOrderCommand,
  ): string {
    throw new Error('TODO(reto): resolveOrderId');
  }

  private assertValidOrderId(orderId: string): void {
    throw new Error('TODO(reto): assertValidOrderId');
  }
}