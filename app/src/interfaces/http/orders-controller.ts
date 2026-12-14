import {
  NextFunction,
  Request,
  RequestHandler,
  Response,
} from 'express';
import {
  CreateOrderUseCase,
  DeleteOrderUseCase,
  GetOrderUseCase,
  UpdateOrderCommand,
  UpdateOrderUseCase,
} from '../../application/orders/order-use-cases';
import { Order } from '../../domain/orders/order';
import {
  HealthResponse,
  parseCreateOrderRequest,
  parseUpdateOrderRequest,
  toOrderResponse,
} from './order-http-models';

export interface OrdersHttpController {
  readonly createOrder: RequestHandler;
  readonly getOrderById: RequestHandler;
  readonly replaceOrder: RequestHandler;
  readonly patchOrder: RequestHandler;
  readonly deleteOrder: RequestHandler;
  readonly health: RequestHandler;
}

export interface OrdersControllerDependencies {
  createOrderUseCase?: CreateOrderUseCase;
  createOrder?: CreateOrderUseCase;
  create?: CreateOrderUseCase;
  getOrderUseCase?: GetOrderUseCase;
  getOrderByIdUseCase?: GetOrderUseCase;
  getOrder?: GetOrderUseCase;
  getOrderById?: GetOrderUseCase;
  getById?: GetOrderUseCase;
  updateOrderUseCase?: UpdateOrderUseCase;
  updateOrder?: UpdateOrderUseCase;
  patchOrder?: UpdateOrderUseCase;
  replaceOrder?: UpdateOrderUseCase;
  deleteOrderUseCase?: DeleteOrderUseCase;
  deleteOrder?: DeleteOrderUseCase;
  removeOrder?: DeleteOrderUseCase;
  remove?: DeleteOrderUseCase;
}

function isUseCase(value: unknown): boolean {
  return (
    typeof value === 'object' &&
    value !== null &&
    typeof (value as { execute?: unknown }).execute === 'function'
  );
}

function isOrdersControllerDependencies(
  value: unknown,
): value is OrdersControllerDependencies {
  return typeof value === 'object' && value !== null && !isUseCase(value);
}

function requireUseCase<T>(
  useCase: T | undefined,
  dependencyName: string,
): T {
  if (useCase === undefined || useCase === null) {
    throw new Error(`Missing required dependency: ${dependencyName}`);
  }

  return useCase;
}

function resolveCreateOrderUseCase(
  dependencies: OrdersControllerDependencies,
): CreateOrderUseCase {
  return requireUseCase(
    dependencies.createOrderUseCase ??
      dependencies.createOrder ??
      dependencies.create,
    'CreateOrderUseCase',
  );
}

function resolveGetOrderUseCase(
  dependencies: OrdersControllerDependencies,
): GetOrderUseCase {
  return requireUseCase(
    dependencies.getOrderUseCase ??
      dependencies.getOrderByIdUseCase ??
      dependencies.getOrder ??
      dependencies.getOrderById ??
      dependencies.getById,
    'GetOrderUseCase',
  );
}

function resolveUpdateOrderUseCase(
  dependencies: OrdersControllerDependencies,
): UpdateOrderUseCase {
  return requireUseCase(
    dependencies.updateOrderUseCase ??
      dependencies.updateOrder ??
      dependencies.patchOrder ??
      dependencies.replaceOrder,
    'UpdateOrderUseCase',
  );
}

function resolveDeleteOrderUseCase(
  dependencies: OrdersControllerDependencies,
): DeleteOrderUseCase {
  return requireUseCase(
    dependencies.deleteOrderUseCase ??
      dependencies.deleteOrder ??
      dependencies.removeOrder ??
      dependencies.remove,
    'DeleteOrderUseCase',
  );
}

function sendOrder(
  res: Response,
  order: Order,
  statusCode = 200,
): void {
  res.statusCode = statusCode;
  res.json(toOrderResponse(order));
}

export class OrdersController implements OrdersHttpController {
  private readonly createOrderUseCase: CreateOrderUseCase;
  private readonly getOrderUseCase: GetOrderUseCase;
  private readonly updateOrderUseCase: UpdateOrderUseCase;
  private readonly deleteOrderUseCase: DeleteOrderUseCase;

  public readonly createOrder: RequestHandler;
  public readonly create: RequestHandler;
  public readonly getOrderById: RequestHandler;
  public readonly getById: RequestHandler;
  public readonly getOrder: RequestHandler;
  public readonly replaceOrder: RequestHandler;
  public readonly patchOrder: RequestHandler;
  public readonly updateOrder: RequestHandler;
  public readonly deleteOrder: RequestHandler;
  public readonly remove: RequestHandler;
  public readonly health: RequestHandler;
  public readonly healthCheck: RequestHandler;

  constructor(
    createOrderUseCaseOrDependencies:
      | CreateOrderUseCase
      | OrdersControllerDependencies,
    getOrderUseCase?: GetOrderUseCase,
    updateOrderUseCase?: UpdateOrderUseCase,
    deleteOrderUseCase?: DeleteOrderUseCase,
  ) {
    if (isOrdersControllerDependencies(createOrderUseCaseOrDependencies)) {
      this.createOrderUseCase = resolveCreateOrderUseCase(
        createOrderUseCaseOrDependencies,
      );
      this.getOrderUseCase = resolveGetOrderUseCase(
        createOrderUseCaseOrDependencies,
      );
      this.updateOrderUseCase = resolveUpdateOrderUseCase(
        createOrderUseCaseOrDependencies,
      );
      this.deleteOrderUseCase = resolveDeleteOrderUseCase(
        createOrderUseCaseOrDependencies,
      );
    } else {
      this.createOrderUseCase = createOrderUseCaseOrDependencies;
      this.getOrderUseCase = requireUseCase(
        getOrderUseCase,
        'GetOrderUseCase',
      );
      this.updateOrderUseCase = requireUseCase(
        updateOrderUseCase,
        'UpdateOrderUseCase',
      );
      this.deleteOrderUseCase = requireUseCase(
        deleteOrderUseCase,
        'DeleteOrderUseCase',
      );
    }

    this.createOrder = async (
      req: Request,
      res: Response,
      next: NextFunction,
    ): Promise<void> => {
      try {
        const request = parseCreateOrderRequest(req.body);
        const order = await this.createOrderUseCase.execute({
          items: request.items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
          })),
        });

        res.statusCode = 201;
        res.location(`/orders/${encodeURIComponent(order.id)}`);
        res.json(toOrderResponse(order));
      } catch (error) {
        next(error);
      }
    };

    this.getOrderById = async (
      req: Request,
      res: Response,
      next: NextFunction,
    ): Promise<void> => {
      try {
        const order = await this.getOrderUseCase.execute({
          id: req.params.id,
        });

        sendOrder(res, order);
      } catch (error) {
        next(error);
      }
    };

    this.replaceOrder = (
      req: Request,
      res: Response,
      next: NextFunction,
    ): void => {
      void this.executeUpdate(req, res, next);
    };

    this.patchOrder = this.replaceOrder;

    this.deleteOrder = async (
      req: Request,
      res: Response,
      next: NextFunction,
    ): Promise<void> => {
      try {
        await this.deleteOrderUseCase.execute({
          id: req.params.id,
        });

        res.statusCode = 204;
        res.end();
      } catch (error) {
        next(error);
      }
    };

    this.health = (_req: Request, res: Response): void => {
      const response: HealthResponse = { status: 'ok' };
      res.statusCode = 200;
      res.json(response);
    };

    this.create = this.createOrder;
    this.getById = this.getOrderById;
    this.getOrder = this.getOrderById;
    this.updateOrder = this.patchOrder;
    this.remove = this.deleteOrder;
    this.healthCheck = this.health;
  }

  private async executeUpdate(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const request = parseUpdateOrderRequest(req.body);
      const command: UpdateOrderCommand = {
        id: req.params.id,
      };

      if (request.status !== undefined) {
        command.status = request.status;
      }

      if (request.items !== undefined) {
        command.items = request.items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
        }));
      }

      const order = await this.updateOrderUseCase.execute(command);
      sendOrder(res, order);
    } catch (error) {
      next(error);
    }
  }
}

export function createOrdersController(
  createOrderUseCaseOrDependencies:
    | CreateOrderUseCase
    | OrdersControllerDependencies,
  getOrderUseCase?: GetOrderUseCase,
  updateOrderUseCase?: UpdateOrderUseCase,
  deleteOrderUseCase?: DeleteOrderUseCase,
): OrdersController {
  return new OrdersController(
    createOrderUseCaseOrDependencies,
    getOrderUseCase,
    updateOrderUseCase,
    deleteOrderUseCase,
  );
}