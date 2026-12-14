// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  CreateOrderInput,
  CreateOrderUseCase,
} from './order-use-cases';
import {
  OrderValidationError,
  ValidationError,
} from '../../domain/orders/errors';
import { OrderRepository } from '../../domain/orders/order-repository';
import { Clock, IdGenerator } from '../../domain/shared/ports';
import {
  Order,
  OrderItem,
  OrderStatus,
  assertValidOrderItems,
} from '../../domain/orders/order';

/**
 * Caso de uso que valida, construye y persiste una orden nueva.
 */
export class CreateOrderService implements CreateOrderUseCase {
  private readonly orderRepository: OrderRepository;
  private readonly idGenerator: IdGenerator;
  private readonly clock?: Clock;

  constructor(
    orderRepository: OrderRepository,
    idGenerator: IdGenerator,
    clock?: Clock,
  ) {
    this.orderRepository = orderRepository;
    this.idGenerator = idGenerator;
    this.clock = clock;
  }

  async execute(command: CreateOrderInput): Promise<Order> {
    throw new Error('TODO(reto): execute');
  }

  private validateAndNormalize(command: CreateOrderInput): OrderItem[] {
    throw new Error('TODO(reto): validateAndNormalize');
  }

  private currentTimestamp(): string {
    throw new Error('TODO(reto): currentTimestamp');
  }
}