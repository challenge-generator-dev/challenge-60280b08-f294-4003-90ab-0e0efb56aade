import { Order } from './order';

/**
 * Puerto de persistencia del agregado Order.
 *
 * La capa de aplicación depende únicamente de este contrato; los detalles de
 * DynamoDB, sus condiciones de escritura y sus errores permanecen en el
 * adaptador de infraestructura.
 */
export interface OrderRepository {
  /**
   * Crea una orden nueva. La implementación debe fallar con OrderConflictError
   * si el identificador ya existe, en lugar de sobrescribir el registro.
   */
  create(order: Order): Promise<void>;

  /**
   * Devuelve la orden o null cuando no existe ningún registro con ese id.
   */
  findById(id: string): Promise<Order | null>;

  /**
   * Persiste el estado completo de una orden existente. La ausencia del
   * registro se traduce a OrderNotFoundError.
   */
  update(order: Order): Promise<void>;

  /**
   * Elimina una orden existente. La operación no debe convertirse en una
   * escritura ciega: si el registro no existe se informa OrderNotFoundError.
   */
  delete(id: string): Promise<void>;
}

export interface OrderReadRepository {
  findById(id: string): Promise<Order | null>;
}

export interface OrderWriteRepository {
  create(order: Order): Promise<void>;
  update(order: Order): Promise<void>;
  delete(id: string): Promise<void>;
}

export type OrderPersistencePort = OrderRepository;