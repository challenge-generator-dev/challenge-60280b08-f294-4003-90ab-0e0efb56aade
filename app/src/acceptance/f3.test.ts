import { DeleteOrderService } from '../application/orders/delete-order-service';
import {
  OrderNotFoundError,
  ValidationError,
} from '../domain/orders/errors';
import { OrderRepository } from '../domain/orders/order-repository';

function buildRepository(
  deleteMock: jest.Mock<Promise<void>, [string]>,
): OrderRepository {
  return {
    create: jest.fn(),
    findById: jest.fn(),
    update: jest.fn(),
    delete: deleteMock,
  };
}

describe('DeleteOrderService', () => {
  it('elimina una orden existente', async () => {
    const deleteMock = jest
      .fn<Promise<void>, [string]>()
      .mockResolvedValue(undefined);
    const service = new DeleteOrderService(buildRepository(deleteMock));

    await expect(service.execute('order-123')).resolves.toBeUndefined();

    expect(deleteMock).toHaveBeenCalledTimes(1);
    expect(deleteMock).toHaveBeenCalledWith('order-123');
  });

  it('rechaza un identificador de borrado inválido', async () => {
    const deleteMock = jest
      .fn<Promise<void>, [string]>()
      .mockResolvedValue(undefined);
    const service = new DeleteOrderService(buildRepository(deleteMock));

    await expect(service.execute('')).rejects.toBeInstanceOf(ValidationError);

    expect(deleteMock).not.toHaveBeenCalled();
  });

  it('propaga el borrado de una orden inexistente', async () => {
    const notFoundError = new OrderNotFoundError('order-missing');
    const deleteMock = jest
      .fn<Promise<void>, [string]>()
      .mockRejectedValue(notFoundError);
    const service = new DeleteOrderService(buildRepository(deleteMock));

    await expect(service.execute('order-missing')).rejects.toBeInstanceOf(
      OrderNotFoundError,
    );

    expect(deleteMock).toHaveBeenCalledTimes(1);
    expect(deleteMock).toHaveBeenCalledWith('order-missing');
  });
});