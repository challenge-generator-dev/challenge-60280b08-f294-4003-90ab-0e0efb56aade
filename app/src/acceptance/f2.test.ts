import { GetOrderService } from '../application/orders/get-order-service';
import {
  UpdateOrderPatch,
  UpdateOrderService,
} from '../application/orders/update-order-service';
import { Order } from '../domain/orders/order';
import {
  OrderConflictError,
  OrderNotFoundError,
  ValidationError,
} from '../domain/orders/errors';
import { OrderRepository } from '../domain/orders/order-repository';
import { Clock } from '../domain/shared/ports';

const FIXED_NOW = new Date('2024-02-03T10:15:30.000Z');
const CREATED_AT = '2024-01-01T00:00:00.000Z';

function buildOrder(overrides: Partial<Order> = {}): Order {
  return {
    id: 'order-123',
    status: 'PENDING',
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    items: [{ productId: 'product-1', quantity: 2 }],
    ...overrides,
  };
}

function buildRepository(): jest.Mocked<OrderRepository> {
  return {
    create: jest.fn(),
    findById: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };
}

function buildClock(): Clock {
  return {
    now: () => new Date(FIXED_NOW.getTime()),
  };
}

describe('GetOrderService', () => {
  it('devuelve una orden existente', async () => {
    const order = buildOrder();
    const repository = buildRepository();
    repository.findById.mockResolvedValue(order);
    const service = new GetOrderService(repository);

    const result = await service.execute('order-123');

    expect(result).toBe(order);
    expect(repository.findById).toHaveBeenCalledTimes(1);
    expect(repository.findById).toHaveBeenCalledWith('order-123');
  });

  it('rechaza un identificador de consulta inválido', async () => {
    const repository = buildRepository();
    const service = new GetOrderService(repository);

    await expect(service.execute('')).rejects.toBeInstanceOf(ValidationError);
    await expect(service.execute('   ')).rejects.toBeInstanceOf(ValidationError);

    expect(repository.findById).not.toHaveBeenCalled();
  });

  it('informa una orden inexistente', async () => {
    const repository = buildRepository();
    repository.findById.mockResolvedValue(null);
    const service = new GetOrderService(repository);

    await expect(service.execute('missing-order')).rejects.toBeInstanceOf(
      OrderNotFoundError,
    );
    expect(repository.findById).toHaveBeenCalledWith('missing-order');
  });
});

describe('UpdateOrderService', () => {
  it('actualiza solo los campos permitidos', async () => {
    const existing = buildOrder();
    const repository = buildRepository();
    repository.findById.mockResolvedValue(existing);
    const service = new UpdateOrderService(repository, buildClock());
    const patch: UpdateOrderPatch = {
      status: 'CONFIRMED',
      items: [{ productId: 'product-2', quantity: 4 }],
    };

    const result = await service.execute('order-123', patch);

    expect(repository.findById).toHaveBeenCalledWith('order-123');
    expect(repository.update).toHaveBeenCalledTimes(1);

    const persisted = repository.update.mock.calls[0][0];
    expect(result).toBe(persisted);
    expect(persisted.id).toBe(existing.id);
    expect(persisted.createdAt).toBe(existing.createdAt);
    expect(persisted.status).toBe('CONFIRMED');
    expect(persisted.items).toEqual([{ productId: 'product-2', quantity: 4 }]);
    expect(persisted.updatedAt).toBe(FIXED_NOW.toISOString());
  });

  it('rechaza una actualización vacía o con campos protegidos', async () => {
    const repository = buildRepository();
    repository.findById.mockResolvedValue(buildOrder());
    const service = new UpdateOrderService(repository, buildClock());

    await expect(service.execute('order-123', {})).rejects.toBeInstanceOf(
      ValidationError,
    );
    await expect(
      service.execute('order-123', { id: 'order-999' }),
    ).rejects.toBeInstanceOf(ValidationError);

    expect(repository.update).not.toHaveBeenCalled();
  });

  it('no actualiza una orden inexistente', async () => {
    const repository = buildRepository();
    repository.findById.mockResolvedValue(null);
    const service = new UpdateOrderService(repository, buildClock());

    await expect(
      service.execute('missing-order', { status: 'CONFIRMED' }),
    ).rejects.toBeInstanceOf(OrderNotFoundError);

    expect(repository.update).not.toHaveBeenCalled();
  });

  it('rechaza una transición de estado inválida', async () => {
    const delivered = buildOrder({
      status: 'DELIVERED' as unknown as Order['status'],
    });
    const repository = buildRepository();
    repository.findById.mockResolvedValue(delivered);
    const service = new UpdateOrderService(repository, buildClock());

    await expect(
      service.execute('order-123', { status: 'CANCELLED' }),
    ).rejects.toBeInstanceOf(OrderConflictError);

    expect(repository.update).not.toHaveBeenCalled();
  });
});