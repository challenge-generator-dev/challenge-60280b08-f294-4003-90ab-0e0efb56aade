// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Order } from '../../domain/orders/order';
import {
  OrderNotFoundError,
  OrderValidationError,
} from '../../domain/orders/errors';
import { OrderRepository } from '../../domain/orders/order-repository';
import { GetOrderByIdQuery, GetOrderUseCase } from './order-use-cases';

/**
 * Caso de uso de consulta de una orden por su identidad.
 * La validación del identificador ocurre antes de tocar el repositorio.
 */
export class GetOrderService implements GetOrderUseCase {
  private readonly orderRepository: OrderRepository;

  constructor(orderRepository: OrderRepository) {
    this.orderRepository = orderRepository;
  }

  async execute(orderId: string): Promise<Order>;
  async execute(query: GetOrderByIdQuery): Promise<Order>;
  async execute(orderIdOrQuery: string | GetOrderByIdQuery): Promise<Order> {
    throw new Error('TODO(reto): execute');
  }

  private resolveOrderId(orderIdOrQuery: string | GetOrderByIdQuery): string {
    throw new Error('TODO(reto): resolveOrderId');
  }

  private assertValidOrderId(orderId: string): void {
    throw new Error('TODO(reto): assertValidOrderId');
  }
}