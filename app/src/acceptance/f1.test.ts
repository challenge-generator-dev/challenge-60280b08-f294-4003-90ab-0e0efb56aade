import { CreateOrderService } from '../application/orders/create-order-service';
import {
  OrderAlreadyExistsError,
  OrderValidationError,
  RepositoryError,
} from '../domain/orders/errors';
import { OrderRepository } from '../domain/orders/order-repository';
import { Order } from '../domain/orders/order';
import { Clock, IdGenerator } from '../domain/shared/ports';
import { CreateOrderInput } from '../application/orders/order-use-cases';
import { ConditionalCheckFailedException } from '@aws-sdk/client-dynamodb';
import { PutCommand } from '@aws-sdk/lib-dynamodb';
import {
  DynamoOrderRepository,
  OrderRepositoryError,
} from '../infrastructure/persistence/dynamo-order-repository';
import { DynamoClient } from '../infrastructure/persistence/dynamo-client';

describe('CreateOrderService', () => {
  const validItems = [
    { productId: 'product-1', quantity: 2 },
    { productId: 'product-2', quantity: 1 },
  ];

  function buildRepository(create: jest.Mock<Promise<void>, [Order]>): OrderRepository {
    return {
      create,
      findById: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };
  }

  it('crea una orden válida con identidad y estado inicial', async () => {
    const create = jest.fn<Promise<void>, [Order]>().mockResolvedValue(undefined);
    const repository = buildRepository(create);
    const idGenerator: IdGenerator = {
      generate: jest.fn(() => 'order-123'),
    };
    const clock: Clock = {
      now: () => new Date('2026-01-10T12:00:00.000Z'),
    };
    const service = new CreateOrderService(repository, idGenerator, clock);

    const order = await service.execute({ items: validItems });

    expect(order).toMatchObject({
      id: 'order-123',
      status: 'PENDING',
      createdAt: '2026-01-10T12:00:00.000Z',
      updatedAt: '2026-01-10T12:00:00.000Z',
      items: validItems,
    });
    expect(create).toHaveBeenCalledTimes(1);
    expect(create).toHaveBeenCalledWith(order);
  });

  it('rechaza una orden inválida sin persistir', async () => {
    const create = jest.fn<Promise<void>, [Order]>();
    const repository = buildRepository(create);
    const service = new CreateOrderService(repository, {
      generate: jest.fn(() => 'order-123'),
    });
    const invalidCommand = {} as CreateOrderInput;

    await expect(service.execute(invalidCommand)).rejects.toBeInstanceOf(
      OrderValidationError,
    );
    expect(create).not.toHaveBeenCalled();
  });

  it('no confirma creación cuando falla el repositorio', async () => {
    const repositoryError = new RepositoryError(
      'The order could not be persisted',
      new Error('DynamoDB unavailable'),
    );
    const create = jest
      .fn<Promise<void>, [Order]>()
      .mockRejectedValue(repositoryError);
    const repository = buildRepository(create);
    const service = new CreateOrderService(repository, {
      generate: jest.fn(() => 'order-123'),
    });

    await expect(service.execute({ items: validItems })).rejects.toBe(
      repositoryError,
    );
    expect(create).toHaveBeenCalledTimes(1);
  });
});

describe('DynamoOrderRepository', () => {
  const order: Order = {
    id: 'order-123',
    status: 'PENDING',
    createdAt: '2026-01-10T12:00:00.000Z',
    updatedAt: '2026-01-10T12:00:00.000Z',
    items: [
      { productId: 'product-1', quantity: 2 },
      { productId: 'product-2', quantity: 1 },
    ],
  };

  function buildRepository(send: jest.Mock): DynamoOrderRepository {
    return new DynamoOrderRepository(
      { send } as unknown as DynamoClient,
      'orders-test',
    );
  }

  it('persiste con condición de no existencia', async () => {
    const send = jest.fn().mockResolvedValue({});
    const repository = buildRepository(send);

    await repository.save(order);

    expect(send).toHaveBeenCalledTimes(1);
    const command = send.mock.calls[0][0] as PutCommand;
    expect(command).toBeInstanceOf(PutCommand);
    expect(command.input).toMatchObject({
      TableName: 'orders-test',
      Item: order,
      ConditionExpression: 'attribute_not_exists(id)',
    });
  });

  it('traduce una colisión de identidad a conflicto', async () => {
    const conditionalError = new ConditionalCheckFailedException({
      message: 'The conditional request failed',
      $metadata: {},
    });
    const send = jest.fn().mockRejectedValue(conditionalError);
    const repository = buildRepository(send);

    const error = await repository.save(order).then(
      () => null,
      (reason: unknown) => reason,
    );

    expect(error).toBeInstanceOf(OrderAlreadyExistsError);
    expect(error).not.toBe(conditionalError);
  });

  it('encapsula un fallo de infraestructura conservando la causa', async () => {
    const capacityError = new Error('Provisioned throughput exceeded');
    const send = jest.fn().mockRejectedValue(capacityError);
    const repository = buildRepository(send);

    const error = await repository.save(order).then(
      () => null,
      (reason: unknown) => reason,
    );

    expect(error).toBeInstanceOf(OrderRepositoryError);
    expect(error).toBeInstanceOf(RepositoryError);
    expect((error as RepositoryError).cause).toBe(capacityError);
  });
});