# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `app/src/application/orders/create-order-service.ts` — La pieza p1 (fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `app/src/infrastructure/persistence/dynamo-order-repository.ts` — La pieza p3 (fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `app/src/application/orders/get-order-service.ts` — La pieza p4 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `app/src/application/orders/update-order-service.ts` — La pieza p5 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `app/src/application/orders/delete-order-service.ts` — La pieza p6 (fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

## Mapa de componentes

El repo tiene una carpeta por componente. Cada uno se instala y verifica dentro de la suya.

| Componente | Carpeta | Rol | Capa | Track | Tecnologias |
|---|---|---|---|---|---|
| `app` | `app/` | practice, chapter | server | Node | Express, DynamoDB |
| `infra` | `infra/` | support | infra | Terraform (AWS) | Terraform |
| `infra-local` | (raiz) | support | infra | Compose local | DynamoDB |

## Orden de arranque

1. `docker compose up -d` (en la raiz) — levanta la infraestructura local.
2. `cd infra && terraform init -backend=false && terraform -chdir=modules/orders-dynamodb init -backend=false && terraform validate && terraform -chdir=modules/orders-dynamodb validate` — componente `infra` (support).
3. `cd app && npm install --no-audit --no-fund && npm run build` — componente `app` (practice, chapter).

### Contratos entre componentes

- `app` expone http (api: http://localhost:3000):
  - `POST /orders`
  - `GET /orders/:id`
  - `PUT /orders/:id`
  - `PATCH /orders/:id`
  - `DELETE /orders/:id`
  - `GET /health`

## Lo que le falta a este proyecto

Esto NO lo tenes que adivinar: salio de comparar el proyecto contra la arquitectura declarada del reto y de un analisis estatico del codigo. Completalo TODO.

### Referencias colgando en el codigo que si esta

Cada una rompe la compilacion:

- `app/src/interfaces/http/orders-controller.ts` — `Response.json`: Se invoca `json` sobre `Response`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.
- `app/src/interfaces/http/orders-controller.ts` — `Response.location`: Se invoca `location` sobre `Response`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.
- `app/src/app.ts` — `CreateAppOptions.trim`: Se invoca `trim` sobre `CreateAppOptions`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.

## Como saber que terminaste

```bash
(cd app && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-dynamodb init -backend=false && terraform validate && terraform -chdir=modules/orders-dynamodb validate) && docker compose config -q
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2

### Brecha de conocimiento
CRUD de ordenes en DynamoDB expuesto por una API REST (corrida e2e c2-2)

### Misión / candidato
Persistir y consultar ordenes

### Reto
- Tema: CRUD de ordenes sobre DynamoDB
- Seniority: advanced-l2
- Tipo: practical
- Título: Implementación de CRUD de ordenes en DynamoDB
- Tiempo estimado: 12 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Configuración inicial y creación de ordenes — objetivo: Configurar el entorno y permitir la creación de nuevas ordenes. — entregable (NO resolver): Entorno de desarrollo configurado y funcionalidad para crear nuevas ordenes.
- Fase 2: Lectura y actualización de ordenes — objetivo: Implementar la funcionalidad para leer y actualizar ordenes existentes. — entregable (NO resolver): Funcionalidad para leer y actualizar ordenes existentes.
- Fase 3: Eliminación de ordenes y manejo de errores — objetivo: Implementar la funcionalidad para eliminar ordenes y manejar adecuadamente los errores del dominio. — entregable (NO resolver): Funcionalidad para eliminar ordenes y manejo adecuado de errores del dominio.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: app/package.json ===
{
  "name": "reto-express",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "@aws-sdk/client-dynamodb": "3.1190.0",
    "@aws-sdk/lib-dynamodb": "3.1190.0",
    "dotenv": "18.0.10",
    "express": "4.22.3"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  },
  "infrastructure": {
    "terraformResource": "aws_dynamodb_table"
  }
}

// === ARCHIVO: app/tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.test.ts",
    "src/**/*.spec.ts"
  ]
}

// === ARCHIVO: app/src/domain/orders/order.ts ===
import {
  InvalidOrderStateTransitionError,
  OrderValidationError,
} from './errors';

/**
 * Estados posibles de una orden. Se exponen como constantes para poder usar
 * tanto OrderStatus.PENDING como el literal 'PENDING' sin conversiones.
 */
export const OrderStatus = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  CANCELLED: 'CANCELLED',
} as const;

export type OrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus];

export const ORDER_STATUSES: readonly OrderStatus[] = [
  OrderStatus.PENDING,
  OrderStatus.CONFIRMED,
  OrderStatus.CANCELLED,
];

export interface OrderItem {
  productId: string;
  quantity: number;
}

/**
 * Representación persistible de una orden. Las fechas viajan como cadenas
 * ISO-8601 para mantener el mismo contrato en dominio, DynamoDB y HTTP.
 */
export interface Order {
  id: string;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
  items: OrderItem[];
}

export type OrderEntity = Order;

export interface CreateOrderData {
  id: string;
  items: OrderItem[];
  createdAt: string;
  updatedAt: string;
  status?: OrderStatus;
}

const TERMINAL_STATUSES: readonly OrderStatus[] = [
  OrderStatus.CONFIRMED,
  OrderStatus.CANCELLED,
];

const ALLOWED_TRANSITIONS: Record<OrderStatus, readonly OrderStatus[]> = {
  [OrderStatus.PENDING]: [OrderStatus.CONFIRMED, OrderStatus.CANCELLED],
  [OrderStatus.CONFIRMED]: [],
  [OrderStatus.CANCELLED]: [],
};

export function isOrderStatus(value: unknown): value is OrderStatus {
  return (
    typeof value === 'string' &&
    (ORDER_STATUSES as readonly string[]).includes(value)
  );
}

export function isTerminalOrderStatus(status: OrderStatus): boolean {
  return TERMINAL_STATUSES.includes(status);
}

/**
 * Una actualización que conserva el estado actual es idempotente. Cualquier
 * cambio real debe pertenecer a la tabla de transiciones permitidas.
 */
export function canTransitionOrderStatus(
  currentStatus: OrderStatus,
  nextStatus: OrderStatus,
): boolean {
  if (!isOrderStatus(currentStatus) || !isOrderStatus(nextStatus)) {
    return false;
  }

  if (currentStatus === nextStatus) {
    return true;
  }

  return ALLOWED_TRANSITIONS[currentStatus].includes(nextStatus);
}

export function assertValidOrderStatusTransition(
  currentStatus: OrderStatus,
  nextStatus: OrderStatus,
): void {
  if (!isOrderStatus(currentStatus)) {
    throw new OrderValidationError('The stored order status is invalid', [
      `Unknown current status: ${String(currentStatus)}`,
    ]);
  }

  if (!isOrderStatus(nextStatus)) {
    throw new OrderValidationError('The requested order status is invalid', [
      `status must be one of: ${ORDER_STATUSES.join(', ')}`,
    ]);
  }

  if (!canTransitionOrderStatus(currentStatus, nextStatus)) {
    throw new InvalidOrderStateTransitionError(currentStatus, nextStatus);
  }
}

/**
 * Devuelve todos los problemas de los ítems para que la capa HTTP pueda
 * responder con detalles útiles en una sola validación.
 */
export function collectOrderItemErrors(items: unknown): string[] {
  if (!Array.isArray(items)) {
    return ['items must be an array'];
  }

  if (items.length === 0) {
    return ['items must contain at least one product'];
  }

  const errors: string[] = [];
  const seenProductIds = new Set<string>();

  items.forEach((item: unknown, index: number) => {
    if (typeof item !== 'object' || item === null || Array.isArray(item)) {
      errors.push(`items[${index}] must be an object`);
      return;
    }

    const candidate = item as Record<string, unknown>;
    const productId = candidate.productId;
    const quantity = candidate.quantity;

    if (typeof productId !== 'string' || productId.trim().length === 0) {
      errors.push(`items[${index}].productId must be a non-empty string`);
    } else if (seenProductIds.has(productId)) {
      errors.push(`items[${index}].productId is duplicated: ${productId}`);
    } else {
      seenProductIds.add(productId);
    }

    if (
      typeof quantity !== 'number' ||
      !Number.isInteger(quantity) ||
      quantity <= 0
    ) {
      errors.push(`items[${index}].quantity must be a positive integer`);
    }
  });

  return errors;
}

export function assertValidOrderItems(
  items: unknown,
): asserts items is OrderItem[] {
  const errors = collectOrderItemErrors(items);

  if (errors.length > 0) {
    throw new OrderValidationError('The order items are invalid', errors);
  }
}

export function cloneOrderItems(items: readonly OrderItem[]): OrderItem[] {
  return items.map((item) => ({
    productId: item.productId,
    quantity: item.quantity,
  }));
}

export function createOrder(data: CreateOrderData): Order {
  if (typeof data.id !== 'string' || data.id.trim().length === 0) {
    throw new OrderValidationError('The order identifier is invalid', [
      'id must be a non-empty string',
    ]);
  }

  if (data.status !== undefined && !isOrderStatus(data.status)) {
    throw new OrderValidationError('The order status is invalid', [
      `status must be one of: ${ORDER_STATUSES.join(', ')}`,
    ]);
  }

  assertValidOrderItems(data.items);

  return {
    id: data.id,
    status: data.status ?? OrderStatus.PENDING,
    createdAt: data.createdAt,
    updatedAt: data.updatedAt,
    items: cloneOrderItems(data.items),
  };
}

export const buildOrder = createOrder;

export function applyOrderStatusTransition(
  order: Order,
  nextStatus: OrderStatus,
  updatedAt: string,
): Order {
  assertValidOrderStatusTransition(order.status, nextStatus);

  return {
    ...order,
    status: nextStatus,
    updatedAt,
    items: cloneOrderItems(order.items),
  };
}

export function replaceOrderItems(
  order: Order,
  items: OrderItem[],
  updatedAt: string,
): Order {
  assertValidOrderItems(items);

  return {
    ...order,
    updatedAt,
    items: cloneOrderItems(items),
  };
}

export const updateOrderItems = replaceOrderItems;

// === ARCHIVO: app/src/domain/orders/order-repository.ts ===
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

// === ARCHIVO: app/src/domain/orders/errors.ts ===
/**
 * Error base del dominio. El código es estable y puede reutilizarse en logs o
 * respuestas HTTP sin exponer detalles internos de infraestructura.
 */
export class DomainError extends Error {
  public readonly code: string;

  constructor(message: string, code = 'DOMAIN_ERROR') {
    super(message);
    this.name = new.target.name;
    this.code = code;
    Object.setPrototypeOf(this, new.target.prototype);

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, new.target);
    }
  }
}

/**
 * Error de entrada o de invariantes. details contiene mensajes aptos para el
 * consumidor y nunca stack traces ni información de AWS.
 */
export class ValidationError extends DomainError {
  public readonly details: string[];

  constructor(
    message: string,
    details: string[] = [],
    code = 'VALIDATION_ERROR',
  ) {
    super(message, code);
    this.details = [...details];
  }
}

export class OrderValidationError extends ValidationError {
  constructor(message = 'The order is invalid', details: string[] = []) {
    super(message, details, 'VALIDATION_ERROR');
  }
}

export class InvalidOrderItemsError extends OrderValidationError {
  constructor(details: string[] = []) {
    super('The order items are invalid', details);
  }
}

export class OrderNotFoundError extends DomainError {
  public readonly orderId: string;

  constructor(orderId: string) {
    super(`Order "${orderId}" was not found`, 'ORDER_NOT_FOUND');
    this.orderId = orderId;
  }
}

export class OrderConflictError extends DomainError {
  public readonly orderId?: string;

  constructor(
    message = 'The order conflicts with its current state',
    orderId?: string,
  ) {
    super(message, 'ORDER_CONFLICT');
    this.orderId = orderId;
  }
}

export class InvalidOrderStateTransitionError extends OrderConflictError {
  public readonly currentStatus: string;
  public readonly nextStatus: string;

  constructor(currentStatus: string, nextStatus: string) {
    super(
      `Cannot transition an order from ${currentStatus} to ${nextStatus}`,
    );
    this.currentStatus = currentStatus;
    this.nextStatus = nextStatus;
  }
}

export class OrderAlreadyExistsError extends OrderConflictError {
  constructor(orderId: string) {
    super(`Order "${orderId}" already exists`, orderId);
  }
}

/**
 * Envuelve fallos inesperados del mecanismo de persistencia sin filtrar
 * credenciales, endpoints ni trazas del SDK al exterior.
 */
export class RepositoryError extends DomainError {
  public readonly cause?: unknown;
  public readonly originalError?: unknown;

  constructor(message: string, cause?: unknown) {
    super(message, 'REPOSITORY_ERROR');
    this.cause = cause;
    this.originalError = cause;
  }
}

export function isDomainError(error: unknown): error is DomainError {
  return error instanceof DomainError;
}

// === ARCHIVO: app/src/domain/shared/ports.ts ===
export type LogContext = Record<string, unknown>;

/**
 * Fuente de tiempo del sistema. Los casos de uso la reciben por constructor
 * para que las fechas sean deterministas en pruebas y no dependan del reloj
 * global esparcido por el código.
 */
export interface Clock {
  now(): Date;
}

/**
 * Generador de identificadores opacos. El dominio no conoce si la
 * implementación usa UUID, ULID o un generador de pruebas.
 */
export interface IdGenerator {
  generate(): string;
}

/**
 * Puerto mínimo para registrar fallos del servidor. La respuesta HTTP se
 * construye por separado y nunca reutiliza el stack trace registrado aquí.
 */
export interface ErrorLogger {
  error(error: unknown, context?: LogContext): void;
}

export interface Logger extends ErrorLogger {
  info?(message: string, context?: LogContext): void;
  warn?(message: string, context?: LogContext): void;
  debug?(message: string, context?: LogContext): void;
}

export type ClockPort = Clock;
export type IdGeneratorPort = IdGenerator;
export type ErrorLoggerPort = ErrorLogger;
export type LoggerPort = Logger;

// === ARCHIVO: app/src/application/orders/order-use-cases.ts ===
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

// === ARCHIVO: app/src/interfaces/http/order-http-models.ts ===
import {
  Order,
  OrderItem,
  assertValidOrderItems,
  isOrderStatus,
} from '../../domain/orders/order';
import { ValidationError } from '../../domain/orders/errors';

export interface OrderItemRequest {
  productId: string;
  quantity: number;
}

export interface CreateOrderRequest {
  items: OrderItemRequest[];
}

export interface UpdateOrderRequest {
  status?: string;
  items?: OrderItemRequest[];
}

export interface OrderResponse {
  id: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  items: OrderItem[];
}

export interface HttpErrorResponse {
  error: string;
  message: string;
  details?: string[];
}

export interface HealthResponse {
  status: string;
}

export interface OrderIdParams {
  id: string;
}

/**
 * DELETE /orders/:id responde 204 y no serializa ningún cuerpo.
 */
export type NoContentResponse = undefined;
export type EmptyResponseBody = undefined;

export type CreateOrderHttpRequest = CreateOrderRequest;
export type UpdateOrderHttpRequest = UpdateOrderRequest;
export type CreateOrderBody = CreateOrderRequest;
export type UpdateOrderBody = UpdateOrderRequest;
export type OrderItemPayload = OrderItemRequest;
export type OrderItemResponse = OrderItem;
export type OrderDto = OrderResponse;
export type ErrorResponse = HttpErrorResponse;

const CREATE_ORDER_FIELDS = ['items'];
const UPDATE_ORDER_FIELDS = ['status', 'items'];
const SERVER_MANAGED_FIELDS = ['id', 'createdAt', 'updatedAt'];

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function findUnsupportedFields(
  body: Record<string, unknown>,
  allowedFields: readonly string[],
): string[] {
  return Object.keys(body).filter((field) => !allowedFields.includes(field));
}

function rejectUnsupportedFields(
  body: Record<string, unknown>,
  allowedFields: readonly string[],
  operation: string,
): void {
  const unsupportedFields = findUnsupportedFields(body, allowedFields);

  if (unsupportedFields.length === 0) {
    return;
  }

  const details = [
    `Unsupported field(s) for ${operation}: ${unsupportedFields.join(', ')}`,
  ];
  const protectedFields = unsupportedFields.filter((field) =>
    SERVER_MANAGED_FIELDS.includes(field),
  );

  if (protectedFields.length > 0) {
    details.push(
      `${protectedFields.join(', ')} are managed by the server and cannot be supplied by the client`,
    );
  }

  throw new ValidationError('The request contains unsupported fields', details);
}

export function parseCreateOrderRequest(body: unknown): CreateOrderRequest {
  if (!isPlainRecord(body)) {
    throw new ValidationError('The request body is invalid', [
      'body must be a JSON object',
    ]);
  }

  rejectUnsupportedFields(body, CREATE_ORDER_FIELDS, 'order creation');

  if (!('items' in body)) {
    throw new ValidationError('The order creation request is invalid', [
      'items is required',
    ]);
  }

  assertValidOrderItems(body.items);

  return {
    items: body.items.map((item) => ({
      productId: item.productId,
      quantity: item.quantity,
    })),
  };
}

export function parseUpdateOrderRequest(body: unknown): UpdateOrderRequest {
  if (!isPlainRecord(body)) {
    throw new ValidationError('The request body is invalid', [
      'body must be a JSON object',
    ]);
  }

  rejectUnsupportedFields(body, UPDATE_ORDER_FIELDS, 'order update');

  const hasStatus = body.status !== undefined;
  const hasItems = body.items !== undefined;

  if (!hasStatus && !hasItems) {
    throw new ValidationError('The order update is empty', [
      'At least one of status or items must be provided',
    ]);
  }

  const request: UpdateOrderRequest = {};

  if (hasStatus) {
    if (!isOrderStatus(body.status)) {
      throw new ValidationError('The requested order status is invalid', [
        'status must be one of: PENDING, CONFIRMED, CANCELLED',
      ]);
    }

    request.status = body.status;
  }

  if (hasItems) {
    assertValidOrderItems(body.items);
    request.items = body.items.map((item) => ({
      productId: item.productId,
      quantity: item.quantity,
    }));
  }

  return request;
}

export const validateCreateOrderRequest = parseCreateOrderRequest;
export const validateUpdateOrderRequest = parseUpdateOrderRequest;

export function toOrderResponse(order: Order): OrderResponse {
  return {
    id: order.id,
    status: order.status,
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
    items: order.items.map((item) => ({
      productId: item.productId,
      quantity: item.quantity,
    })),
  };
}

export const mapOrderToResponse = toOrderResponse;

// === ARCHIVO: app/src/application/orders/create-order-service.ts ===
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

// === ARCHIVO: app/src/infrastructure/persistence/dynamo-order-repository.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ConditionalCheckFailedException } from '@aws-sdk/client-dynamodb';
import {
  DeleteCommand,
  GetCommand,
  PutCommand,
} from '@aws-sdk/lib-dynamodb';
import {
  OrderAlreadyExistsError,
  OrderNotFoundError,
  RepositoryError,
} from '../../domain/orders/errors';
import { OrderRepository } from '../../domain/orders/order-repository';
import {
  Order,
  OrderItem,
  assertValidOrderItems,
  isOrderStatus,
} from '../../domain/orders/order';
import type { DynamoClient } from './dynamo-client';
import type { OrderRecord } from './order-record';

export { RepositoryError as OrderRepositoryError };

export interface DynamoOrderRepositoryOptions {
  tableName?: string;
  ordersTableName?: string;
}

interface StoredOrderRecord {
  id: string;
  status: Order['status'];
  createdAt: string;
  updatedAt: string;
  items: OrderItem[];
}

interface DynamoCommandSender {
  send(command: unknown): Promise<unknown>;
}

/**
 * Adaptador de persistencia que mantiene las condiciones de escritura de DynamoDB.
 */
export class DynamoOrderRepository implements OrderRepository {
  private readonly client: DynamoClient;
  private readonly tableName: string;

  constructor(
    client: DynamoClient,
    tableNameOrOptions?: string | DynamoOrderRepositoryOptions,
  ) {
    this.client = client;
    this.tableName = this.resolveTableName(tableNameOrOptions);
  }

  async create(order: Order): Promise<void> {
    throw new Error('TODO(reto): create');
  }

  async save(order: Order): Promise<void> {
    throw new Error('TODO(reto): save');
  }

  async findById(id: string): Promise<Order | null> {
    throw new Error('TODO(reto): findById');
  }

  async update(order: Order): Promise<void> {
    throw new Error('TODO(reto): update');
  }

  async delete(id: string): Promise<void> {
    throw new Error('TODO(reto): delete');
  }

  private async sendCommand(
    command: PutCommand | GetCommand | DeleteCommand,
  ): Promise<unknown> {
    throw new Error('TODO(reto): sendCommand');
  }

  private toOrderRecord(order: Order): OrderRecord {
    throw new Error('TODO(reto): toOrderRecord');
  }

  private toDomainOrder(value: unknown): Order {
    throw new Error('TODO(reto): toDomainOrder');
  }

  private translatePersistenceError(
    error: unknown,
    operation: 'create' | 'find' | 'update' | 'delete',
    orderId: string,
  ): Error {
    throw new Error('TODO(reto): translatePersistenceError');
  }

  private isConditionalCheckFailed(error: unknown): boolean {
    throw new Error('TODO(reto): isConditionalCheckFailed');
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    throw new Error('TODO(reto): isRecord');
  }

  private resolveTableName(
    tableNameOrOptions?: string | DynamoOrderRepositoryOptions,
  ): string {
    if (typeof tableNameOrOptions === 'string') {
      const tableName = tableNameOrOptions.trim();
      if (tableName.length > 0) {
        return tableName;
      }
    }

    if (tableNameOrOptions && typeof tableNameOrOptions === 'object') {
      const configuredName =
        tableNameOrOptions.tableName ?? tableNameOrOptions.ordersTableName;

      if (typeof configuredName === 'string' && configuredName.trim().length > 0) {
        return configuredName.trim();
      }
    }

    const environmentName = process.env.ORDERS_TABLE_NAME;
    return environmentName && environmentName.trim().length > 0
      ? environmentName.trim()
      : 'orders';
  }
}

// === ARCHIVO: app/src/application/orders/get-order-service.ts ===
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

// === ARCHIVO: app/src/application/orders/update-order-service.ts ===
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

// === ARCHIVO: app/src/application/orders/delete-order-service.ts ===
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

// === ARCHIVO: app/src/acceptance/f1.test.ts ===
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

// === ARCHIVO: app/src/acceptance/f2.test.ts ===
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

// === ARCHIVO: app/src/acceptance/f3.test.ts ===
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

// === ARCHIVO: app/src/interfaces/http/orders-controller.ts ===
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

// === ARCHIVO: app/src/interfaces/http/orders-error-handler.ts ===
import {
  type ErrorRequestHandler,
  type NextFunction,
  type Request,
  type Response,
} from 'express';
import {
  DomainError,
  OrderConflictError,
  OrderNotFoundError,
  RepositoryError,
  ValidationError,
} from '../../domain/orders/errors';
import {
  type ErrorLogger,
  type LogContext,
} from '../../domain/shared/ports';
import { type HttpErrorResponse } from './order-http-models';

interface HttpErrorMapping {
  status: number;
  body: HttpErrorResponse;
}

export interface OrdersErrorHandlerOptions {
  errorLogger?: ErrorLogger;
  logger?: ErrorLogger;
}

const fallbackErrorLogger: ErrorLogger = {
  error(error: unknown, context: LogContext = {}): void {
    const detail =
      error instanceof Error ? (error.stack ?? error.message) : String(error);

    console.error('[orders-api] request failed', { ...context, detail });
  },
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isErrorLogger(value: unknown): value is ErrorLogger {
  return isRecord(value) && typeof value.error === 'function';
}

function resolveErrorLogger(
  errorLoggerOrOptions?: ErrorLogger | OrdersErrorHandlerOptions,
): ErrorLogger {
  if (!errorLoggerOrOptions) {
    return fallbackErrorLogger;
  }

  if (isErrorLogger(errorLoggerOrOptions)) {
    return errorLoggerOrOptions;
  }

  if (isErrorLogger(errorLoggerOrOptions.errorLogger)) {
    return errorLoggerOrOptions.errorLogger;
  }

  if (isErrorLogger(errorLoggerOrOptions.logger)) {
    return errorLoggerOrOptions.logger;
  }

  return fallbackErrorLogger;
}

function getHttpStatusCode(error: unknown): number | undefined {
  if (!isRecord(error)) {
    return undefined;
  }

  const candidate =
    typeof error.status === 'number' ? error.status : error.statusCode;

  if (
    typeof candidate !== 'number' ||
    !Number.isInteger(candidate) ||
    candidate < 400 ||
    candidate > 599
  ) {
    return undefined;
  }

  return candidate;
}

function isMalformedJsonError(error: unknown): boolean {
  return error instanceof SyntaxError && getHttpStatusCode(error) === 400;
}

function buildErrorBody(
  code: string,
  message: string,
  details?: readonly string[],
): HttpErrorResponse {
  const body: HttpErrorResponse = {
    error: code,
    message,
  };

  if (details && details.length > 0) {
    body.details = [...details];
  }

  return body;
}

function mapDomainError(error: DomainError): HttpErrorMapping {
  if (error instanceof ValidationError) {
    return {
      status: 400,
      body: buildErrorBody(error.code, error.message, error.details),
    };
  }

  if (error instanceof OrderNotFoundError) {
    return {
      status: 404,
      body: buildErrorBody(error.code, error.message),
    };
  }

  if (error instanceof OrderConflictError) {
    return {
      status: 409,
      body: buildErrorBody(error.code, error.message),
    };
  }

  if (error instanceof RepositoryError) {
    return {
      status: 503,
      body: buildErrorBody(
        error.code,
        error.message || 'The order repository is unavailable',
      ),
    };
  }

  switch (error.code) {
    case 'VALIDATION_ERROR':
    case 'ORDER_VALIDATION_ERROR':
    case 'INVALID_ORDER_ITEMS':
      return {
        status: 400,
        body: buildErrorBody(error.code, error.message),
      };
    case 'ORDER_NOT_FOUND':
      return {
        status: 404,
        body: buildErrorBody(error.code, error.message),
      };
    case 'ORDER_CONFLICT':
    case 'ORDER_ALREADY_EXISTS':
    case 'INVALID_ORDER_STATE_TRANSITION':
      return {
        status: 409,
        body: buildErrorBody(error.code, error.message),
      };
    case 'REPOSITORY_ERROR':
      return {
        status: 503,
        body: buildErrorBody(error.code, error.message),
      };
    default:
      return {
        status: 400,
        body: buildErrorBody(error.code, error.message),
      };
  }
}

function mapErrorToHttp(error: unknown): HttpErrorMapping {
  if (error instanceof DomainError) {
    return mapDomainError(error);
  }

  if (isMalformedJsonError(error)) {
    return {
      status: 400,
      body: buildErrorBody(
        'INVALID_JSON',
        'The request body contains malformed JSON',
      ),
    };
  }

  const httpStatus = getHttpStatusCode(error);

  if (httpStatus === 413) {
    return {
      status: 413,
      body: buildErrorBody(
        'PAYLOAD_TOO_LARGE',
        'The request body exceeds the allowed size',
      ),
    };
  }

  if (httpStatus !== undefined && httpStatus < 500) {
    const message =
      error instanceof Error && error.message.trim().length > 0
        ? error.message
        : 'The request could not be processed';

    return {
      status: httpStatus,
      body: buildErrorBody('HTTP_REQUEST_ERROR', message),
    };
  }

  return {
    status: 500,
    body: buildErrorBody(
      'INTERNAL_SERVER_ERROR',
      'An unexpected error occurred while processing the request',
    ),
  };
}

function writeErrorResponse(
  res: Response,
  mapping: HttpErrorMapping,
): void {
  const serializedBody = JSON.stringify(mapping.body);

  res.statusCode = mapping.status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Content-Length', Buffer.byteLength(serializedBody));
  res.end(serializedBody);
}

export class OrdersErrorHandler {
  private readonly errorLogger: ErrorLogger;

  constructor(errorLoggerOrOptions?: ErrorLogger | OrdersErrorHandlerOptions) {
    this.errorLogger = resolveErrorLogger(errorLoggerOrOptions);
  }

  public readonly handle: ErrorRequestHandler = (
    error: unknown,
    req: Request,
    res: Response,
    next: NextFunction,
  ): void => {
    const mapping = mapErrorToHttp(error);
    const context: LogContext = {
      statusCode: mapping.status,
      errorCode: mapping.body.error,
      method: req.method,
      path: req.originalUrl,
    };

    try {
      this.errorLogger.error(error, context);
    } catch {
      // Un fallo del logger no debe reemplazar la respuesta del manejador.
    }

    if (res.headersSent) {
      next(error);
      return;
    }

    writeErrorResponse(res, mapping);
  };

  public readonly handleError: ErrorRequestHandler = this.handle;

  public readonly middleware: ErrorRequestHandler = this.handle;

  public asMiddleware(): ErrorRequestHandler {
    return this.handle;
  }
}

export function createOrdersErrorHandler(
  errorLoggerOrOptions?: ErrorLogger | OrdersErrorHandlerOptions,
): ErrorRequestHandler {
  return new OrdersErrorHandler(errorLoggerOrOptions).handle;
}

// === ARCHIVO: app/src/interfaces/http/orders-routes.ts ===
import { Router } from 'express';
import type { ErrorRequestHandler, RequestHandler } from 'express';
import type { ErrorLogger } from '../../domain/shared/ports';
import { OrdersController } from './orders-controller';
import type { OrdersHttpController } from './orders-controller';
import { OrdersErrorHandler } from './orders-error-handler';

export interface ErrorHandlerProvider {
  handle?: ErrorRequestHandler;
  middleware?: ErrorRequestHandler;
}

export type OrdersErrorHandlerInput =
  | ErrorRequestHandler
  | OrdersErrorHandler
  | ErrorHandlerProvider
  | ErrorLogger;

export interface OrdersRouterOptions {
  controller: OrdersHttpController;
  errorHandler?: OrdersErrorHandlerInput;
  errorLogger?: ErrorLogger;
  logger?: ErrorLogger;
}

type MountMode = 'mounted' | 'root';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isErrorLogger(value: unknown): value is ErrorLogger {
  return isRecord(value) && typeof value.error === 'function';
}

function resolveOrdersErrorHandler(
  errorHandler?: OrdersErrorHandlerInput,
  errorLogger?: ErrorLogger,
): ErrorRequestHandler {
  if (typeof errorHandler === 'function') {
    return errorHandler;
  }

  if (isRecord(errorHandler)) {
    if (typeof errorHandler.handle === 'function') {
      return errorHandler.handle as ErrorRequestHandler;
    }

    if (typeof errorHandler.middleware === 'function') {
      return errorHandler.middleware as ErrorRequestHandler;
    }

    if (isErrorLogger(errorHandler)) {
      return new OrdersErrorHandler(errorHandler).handle;
    }
  }

  return new OrdersErrorHandler(errorLogger).handle;
}

function restrictToMountMode(
  mode: MountMode,
  handler: RequestHandler,
): RequestHandler {
  return (req, res, next): void => {
    const baseUrl = req.baseUrl;
    const isMounted = baseUrl !== '' && baseUrl !== '/';

    if (isMounted !== (mode === 'mounted')) {
      next();
      return;
    }

    handler(req, res, next);
  };
}

function registerOrderEndpoints(
  router: Router,
  controller: OrdersHttpController,
): void {
  const mounted = (handler: RequestHandler): RequestHandler =>
    restrictToMountMode('mounted', handler);
  const root = (handler: RequestHandler): RequestHandler =>
    restrictToMountMode('root', handler);

  router.post('/', mounted(controller.createOrder));
  router.get('/:id', mounted(controller.getOrderById));
  router.put('/:id', mounted(controller.replaceOrder));
  router.patch('/:id', mounted(controller.patchOrder));
  router.delete('/:id', mounted(controller.deleteOrder));

  router.post('/orders', root(controller.createOrder));
  router.get('/orders/:id', root(controller.getOrderById));
  router.put('/orders/:id', root(controller.replaceOrder));
  router.patch('/orders/:id', root(controller.patchOrder));
  router.delete('/orders/:id', root(controller.deleteOrder));
  router.get('/health', root(controller.health));
}

export function registerOrdersRoutes(
  router: Router,
  controller: OrdersHttpController,
  errorHandler?: OrdersErrorHandlerInput,
  errorLogger?: ErrorLogger,
): Router {
  registerOrderEndpoints(router, controller);
  router.use(resolveOrdersErrorHandler(errorHandler, errorLogger));
  return router;
}

function isOrdersRouterOptions(
  value: OrdersHttpController | OrdersRouterOptions,
): value is OrdersRouterOptions {
  return isRecord(value) && 'controller' in value;
}

export function createOrdersRouter(options: OrdersRouterOptions): Router;
export function createOrdersRouter(
  controller: OrdersHttpController,
  errorHandler?: OrdersErrorHandlerInput,
  errorLogger?: ErrorLogger,
): Router;
export function createOrdersRouter(
  controllerOrOptions: OrdersHttpController | OrdersRouterOptions,
  errorHandler?: OrdersErrorHandlerInput,
  errorLogger?: ErrorLogger,
): Router {
  const options: OrdersRouterOptions = isOrdersRouterOptions(
    controllerOrOptions,
  )
    ? controllerOrOptions
    : {
        controller: controllerOrOptions,
        errorHandler,
        errorLogger,
      };
  const router = Router();
  const resolvedErrorHandler = resolveOrdersErrorHandler(
    options.errorHandler,
    options.errorLogger ?? options.logger,
  );

  return registerOrdersRoutes(
    router,
    options.controller,
    resolvedErrorHandler,
  );
}

export { OrdersController };
export const createOrdersRoutes = createOrdersRouter;
export const createOrderRouter = createOrdersRouter;
export const registerOrderRoutes = registerOrdersRoutes;
export default createOrdersRouter;

// === ARCHIVO: app/src/infrastructure/persistence/order-record.ts ===
import {
  Order,
  OrderItem,
  OrderStatus,
  isOrderStatus,
} from '../../domain/orders/order';
import { RepositoryError } from '../../domain/orders/errors';

/**
 * Forma en la que una orden se almacena en DynamoDB.
 *
 * Se mantiene separada del modelo de dominio para que un cambio en la
 * persistencia no obligue a modificar las reglas de negocio.
 */
export interface OrderRecord {
  id: string;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
  items: OrderItemRecord[];
}

export interface OrderItemRecord {
  productId: string;
  quantity: number;
}

export type StoredOrderRecord = OrderRecord;
export type DynamoOrderRecord = OrderRecord;

export function toOrderRecord(order: Order): OrderRecord {
  if (!order || typeof order.id !== 'string' || order.id.trim().length === 0) {
    throw new RepositoryError('Cannot persist an order without a valid id');
  }

  if (!isOrderStatus(order.status)) {
    throw new RepositoryError(
      `Cannot persist order ${order.id} with an unsupported status`,
    );
  }

  return {
    id: order.id,
    status: order.status,
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
    items: order.items.map((item) => toOrderItemRecord(item)),
  };
}

export function toDomainOrder(record: OrderRecord): Order {
  assertOrderRecord(record);

  return {
    id: record.id,
    status: record.status,
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
    items: record.items.map((item) => ({
      productId: item.productId,
      quantity: item.quantity,
    })),
  };
}

export function fromDynamoItem(value: unknown): Order {
  return toDomainOrder(parseOrderRecord(value));
}

export function parseOrderRecord(value: unknown): OrderRecord {
  assertOrderRecord(value);

  return {
    id: value.id,
    status: value.status,
    createdAt: value.createdAt,
    updatedAt: value.updatedAt,
    items: value.items.map((item) => ({
      productId: item.productId,
      quantity: item.quantity,
    })),
  };
}

function toOrderItemRecord(item: OrderItem): OrderItemRecord {
  return {
    productId: item.productId,
    quantity: item.quantity,
  };
}

function assertOrderRecord(value: unknown): asserts value is OrderRecord {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new RepositoryError('The stored order item is not a valid record');
  }

  const candidate = value as Record<string, unknown>;

  if (typeof candidate.id !== 'string' || candidate.id.trim().length === 0) {
    throw new RepositoryError('The stored order record has no valid id');
  }

  if (!isOrderStatus(candidate.status)) {
    throw new RepositoryError(
      `The stored order ${candidate.id} has an unsupported status`,
    );
  }

  if (
    typeof candidate.createdAt !== 'string' ||
    candidate.createdAt.trim().length === 0 ||
    typeof candidate.updatedAt !== 'string' ||
    candidate.updatedAt.trim().length === 0
  ) {
    throw new RepositoryError(
      `The stored order ${candidate.id} has invalid timestamps`,
    );
  }

  if (!Array.isArray(candidate.items)) {
    throw new RepositoryError(`The stored order ${candidate.id} has no items`);
  }

  const storedItems = candidate.items;

  storedItems.forEach((item: unknown, index: number) => {
    if (typeof item !== 'object' || item === null || Array.isArray(item)) {
      throw new RepositoryError(
        `The stored order ${candidate.id} contains an invalid item at position ${index}`,
      );
    }

    const storedItem = item as Record<string, unknown>;

    if (
      typeof storedItem.productId !== 'string' ||
      storedItem.productId.trim().length === 0 ||
      typeof storedItem.quantity !== 'number' ||
      !Number.isInteger(storedItem.quantity) ||
      storedItem.quantity <= 0
    ) {
      throw new RepositoryError(
        `The stored order ${candidate.id} contains an invalid item at position ${index}`,
      );
    }
  });
}

export const orderToRecord = toOrderRecord;
export const recordToOrder = toDomainOrder;
export const toStoredOrderRecord = toOrderRecord;
export const fromOrderRecord = toDomainOrder;
export const toDynamoItem = toOrderRecord;

// === ARCHIVO: app/src/infrastructure/persistence/dynamo-client.ts ===
import {
  DynamoDBClient,
  DynamoDBClientConfig,
} from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';

/**
 * Tipo que consumen los repositorios. Se expone como alias para que la capa de
 * aplicación no dependa de los tipos concretos del SDK de AWS.
 */
export type DynamoClient = DynamoDBDocumentClient;
export type DynamoDocumentClient = DynamoDBDocumentClient;

export interface DynamoClientOptions {
  region?: string;
  endpoint?: string;
  tableName?: string;
}

export const DEFAULT_AWS_REGION = 'us-east-1';
export const DEFAULT_ORDERS_TABLE_NAME = 'orders';

function firstNonBlank(
  ...values: Array<string | undefined>
): string | undefined {
  for (const value of values) {
    if (typeof value === 'string' && value.trim().length > 0) {
      return value.trim();
    }
  }

  return undefined;
}

export function resolveAwsRegion(explicitRegion?: string): string {
  return (
    firstNonBlank(
      explicitRegion,
      process.env.AWS_REGION,
      process.env.AWS_DEFAULT_REGION,
    ) ?? DEFAULT_AWS_REGION
  );
}

export function resolveDynamoEndpoint(
  explicitEndpoint?: string,
): string | undefined {
  return firstNonBlank(
    explicitEndpoint,
    process.env.DYNAMODB_ENDPOINT,
    process.env.AWS_ENDPOINT_URL_DYNAMODB,
    process.env.AWS_ENDPOINT_URL,
  );
}

export function resolveOrdersTableName(explicitTableName?: string): string {
  return (
    firstNonBlank(
      explicitTableName,
      process.env.ORDERS_TABLE_NAME,
      process.env.DYNAMODB_TABLE_NAME,
    ) ?? DEFAULT_ORDERS_TABLE_NAME
  );
}

/**
 * Crea el cliente documental sin abrir conexiones. El SDK resuelve las
 * credenciales con su cadena estándar y la primera llamada de red ocurre
 * recién cuando un repositorio ejecuta un comando.
 */
export function createDynamoClient(
  options: DynamoClientOptions = {},
): DynamoClient {
  const config: DynamoDBClientConfig = {
    region: resolveAwsRegion(options.region),
  };

  const endpoint = resolveDynamoEndpoint(options.endpoint);

  if (endpoint !== undefined) {
    config.endpoint = endpoint;
  }

  const lowLevelClient = new DynamoDBClient(config);

  return DynamoDBDocumentClient.from(lowLevelClient, {
    marshallOptions: {
      removeUndefinedValues: true,
      convertEmptyValues: false,
    },
    unmarshallOptions: {
      wrapNumbers: false,
    },
  });
}

export function createDynamoClientFromEnv(
  overrides: DynamoClientOptions = {},
): DynamoClient {
  return createDynamoClient(overrides);
}

export const createDynamoDocumentClient = createDynamoClient;
export const createOrdersDynamoClient = createDynamoClient;
export const buildDynamoClient = createDynamoClient;

let sharedClient: DynamoClient | undefined;

/**
 * Provee una instancia compartida para la composición de la aplicación.
 * La creación es perezosa: la ausencia de región, tabla o credenciales no
 * impide que el proceso arranque ni que GET /health responda.
 */
export function getDynamoClient(options?: DynamoClientOptions): DynamoClient {
  if (sharedClient === undefined) {
    sharedClient = createDynamoClient(options);
  }

  return sharedClient;
}

export function resetDynamoClient(): void {
  sharedClient = undefined;
}

// === ARCHIVO: app/src/infrastructure/system/system-adapters.ts ===
import { randomUUID } from 'crypto';

import type { Clock, IdGenerator } from '../../domain/shared/ports';

/**
 * Adaptador de reloj basado en el reloj del sistema operativo.
 *
 * Los casos de uso reciben la fecha como una dependencia para que sus reglas
 * no queden acopladas a una fuente concreta de tiempo. Esto permite reemplazar
 * el adaptador por un reloj controlado durante las pruebas sin modificar el
 * dominio ni la capa de aplicación.
 */
export class SystemClock implements Clock {
  now(): Date {
    return new Date();
  }
}

/**
 * Generador de identificadores basado en UUID versión 4.
 *
 * randomUUID utiliza el generador criptográficamente seguro de Node.js y evita
 * que la identidad de una orden dependa de contadores locales, marcas de
 * tiempo o estado compartido entre procesos.
 */
export class UuidIdGenerator implements IdGenerator {
  generate(): string {
    return randomUUID();
  }
}

export {
  SystemClock as SystemClockAdapter,
  UuidIdGenerator as UuidGenerator,
  UuidIdGenerator as SystemIdGenerator,
  UuidIdGenerator as UuidIdGeneratorAdapter,
};

// === ARCHIVO: app/src/infrastructure/logging/console-error-logger.ts ===
import type { ErrorLogger, LogContext } from '../../domain/shared/ports';

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

/**
 * Adaptador de logging que escribe eventos estructurados en la consola.
 *
 * La capa HTTP solo conoce el puerto ErrorLogger. De esta forma, los errores
 * pueden registrarse sin acoplar el dominio a console, a un proveedor de logs
 * o al formato de salida de una plataforma concreta.
 */
export class ConsoleErrorLogger implements ErrorLogger {
  private readonly scope: string;

  constructor(scope = 'orders-api') {
    const normalizedScope = scope.trim();
    this.scope = normalizedScope.length > 0 ? normalizedScope : 'orders-api';
  }

  error(error: unknown, context: LogContext = {}): void {
    this.write('error', this.describeError(error), context);
  }

  warn(message: string, context: LogContext = {}): void {
    this.write('warn', message, context);
  }

  info(message: string, context: LogContext = {}): void {
    this.write('info', message, context);
  }

  debug(message: string, context: LogContext = {}): void {
    this.write('debug', message, context);
  }

  private write(level: LogLevel, message: string, context?: LogContext): void {
    const entry: Record<string, unknown> = {
      timestamp: new Date().toISOString(),
      level,
      scope: this.scope,
      message,
    };

    if (context !== undefined && Object.keys(context).length > 0) {
      entry.context = context;
    }

    const line = this.serialize(entry);

    if (level === 'error') {
      console.error(line);
      return;
    }

    if (level === 'warn') {
      console.warn(line);
      return;
    }

    console.log(line);
  }

  private describeError(error: unknown): string {
    if (error instanceof Error) {
      return error.stack ?? `${error.name}: ${error.message}`;
    }

    if (typeof error === 'string') {
      return error;
    }

    return this.serialize(error);
  }

  /**
   * Serializa errores y contextos sin permitir que referencias circulares,
   * BigInt o valores con serializadores defectuosos interrumpan el request.
   */
  private serialize(value: unknown): string {
    const visited = new WeakSet<object>();

    try {
      const serialized = JSON.stringify(value, (_key, nested: unknown) => {
        if (typeof nested === 'bigint') {
          return nested.toString();
        }

        if (typeof nested === 'object' && nested !== null) {
          if (visited.has(nested)) {
            return '[Circular]';
          }

          visited.add(nested);
        }

        return nested;
      });

      return serialized ?? String(value);
    } catch {
      return '[Unserializable log entry]';
    }
  }
}

export {
  ConsoleErrorLogger as ConsoleLogger,
  ConsoleErrorLogger as ConsoleErrorLoggerAdapter,
};

export default ConsoleErrorLogger;

// === ARCHIVO: app/src/config/env.ts ===
import { config as configureDotenv } from 'dotenv';

export interface DynamoDbEnvironmentConfig {
  readonly region: string;
  readonly tableName: string;
  readonly endpoint?: string;
}

export interface AppConfig {
  readonly nodeEnv: string;
  readonly port: number;
  readonly awsRegion: string;
  readonly ordersTableName: string;
  readonly dynamoDbEndpoint?: string;
  readonly region: string;
  readonly tableName: string;
  readonly dynamodbEndpoint?: string;
  readonly dynamodbTableName: string;
  readonly dynamodb: DynamoDbEnvironmentConfig;
  readonly dynamoDb: DynamoDbEnvironmentConfig;
}

export type EnvConfig = AppConfig;
export type EnvironmentConfig = AppConfig;
export type ApplicationConfig = AppConfig;
export type EnvironmentSource = Readonly<Record<string, string | undefined>>;

export const DEFAULT_PORT = 3000;
export const DEFAULT_AWS_REGION = 'us-east-1';
export const DEFAULT_ORDERS_TABLE_NAME = 'orders';
export const DEFAULT_NODE_ENV = 'development';

let dotenvLoaded = false;

/**
 * Carga .env una sola vez y únicamente cuando se lee process.env.
 *
 * La ausencia del archivo no es un error: las variables no secretas tienen
 * valores locales por defecto y las credenciales de AWS permanecen fuera de
 * esta configuración para que las resuelva la cadena estándar del SDK.
 */
function ensureDotenvLoaded(source: EnvironmentSource): void {
  if (dotenvLoaded || source !== process.env) {
    return;
  }

  dotenvLoaded = true;
  configureDotenv();
}

function readFirst(
  source: EnvironmentSource,
  ...keys: readonly string[]
): string | undefined {
  for (const key of keys) {
    const value = source[key]?.trim();

    if (value !== undefined && value.length > 0) {
      return value;
    }
  }

  return undefined;
}

function readPort(source: EnvironmentSource): number {
  const rawPort = readFirst(source, 'PORT', 'APP_PORT');

  if (rawPort === undefined) {
    return DEFAULT_PORT;
  }

  if (!/^\d+$/.test(rawPort)) {
    throw new Error(
      `Invalid PORT value "${rawPort}". Expected an integer between 1 and 65535.`,
    );
  }

  const port = Number(rawPort);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(
      `Invalid PORT value "${rawPort}". Expected an integer between 1 and 65535.`,
    );
  }

  return port;
}

function readTableName(source: EnvironmentSource): string {
  const tableName =
    readFirst(
      source,
      'ORDERS_TABLE_NAME',
      'DYNAMODB_TABLE_NAME',
      'ORDERS_TABLE',
    ) ?? DEFAULT_ORDERS_TABLE_NAME;

  if (
    tableName.length < 3 ||
    tableName.length > 255 ||
    !/^[A-Za-z0-9_.-]+$/.test(tableName)
  ) {
    throw new Error(
      `Invalid ORDERS_TABLE_NAME value "${tableName}". ` +
        'Use between 3 and 255 letters, numbers, dots, underscores or hyphens.',
    );
  }

  return tableName;
}

function readAwsRegion(source: EnvironmentSource): string {
  return (
    readFirst(source, 'AWS_REGION', 'AWS_DEFAULT_REGION') ??
    DEFAULT_AWS_REGION
  );
}

function readDynamoDbEndpoint(
  source: EnvironmentSource,
): string | undefined {
  const endpoint = readFirst(
    source,
    'DYNAMODB_ENDPOINT',
    'DYNAMODB_ENDPOINT_URL',
  );

  if (endpoint === undefined) {
    return undefined;
  }

  let parsedEndpoint: URL;

  try {
    parsedEndpoint = new URL(endpoint);
  } catch {
    throw new Error(
      `Invalid DYNAMODB_ENDPOINT value "${endpoint}". Expected an absolute HTTP URL.`,
    );
  }

  if (
    parsedEndpoint.protocol !== 'http:' &&
    parsedEndpoint.protocol !== 'https:'
  ) {
    throw new Error(
      `Invalid DYNAMODB_ENDPOINT protocol "${parsedEndpoint.protocol}". ` +
        'Only http and https are supported.',
    );
  }

  return endpoint;
}

/**
 * Construye una configuración inmutable a partir de una fuente de variables.
 *
 * Recibir la fuente como parámetro permite probar la normalización sin mutar
 * process.env. Cuando no se proporcionan variables externas, la aplicación
 * conserva los valores necesarios para desarrollo local.
 */
export function loadEnvConfig(
  source: EnvironmentSource = process.env,
): AppConfig {
  ensureDotenvLoaded(source);

  const nodeEnv =
    readFirst(source, 'NODE_ENV', 'APP_ENV') ?? DEFAULT_NODE_ENV;
  const port = readPort(source);
  const awsRegion = readAwsRegion(source);
  const ordersTableName = readTableName(source);
  const dynamoDbEndpoint = readDynamoDbEndpoint(source);

  const dynamodb: DynamoDbEnvironmentConfig = {
    region: awsRegion,
    tableName: ordersTableName,
    endpoint: dynamoDbEndpoint,
  };

  return {
    nodeEnv,
    port,
    awsRegion,
    ordersTableName,
    dynamoDbEndpoint,
    region: awsRegion,
    tableName: ordersTableName,
    dynamodbEndpoint: dynamoDbEndpoint,
    dynamodbTableName: ordersTableName,
    dynamodb,
    dynamoDb: dynamodb,
  };
}

let cachedConfig: AppConfig | undefined;

/**
 * Devuelve la configuración compartida del proceso. Una fuente explícita se
 * procesa sin alterar la caché, lo que resulta útil para pruebas aisladas.
 */
export function getEnvConfig(source?: EnvironmentSource): AppConfig {
  if (source !== undefined) {
    return loadEnvConfig(source);
  }

  if (cachedConfig === undefined) {
    cachedConfig = loadEnvConfig();
  }

  return cachedConfig;
}

export const loadEnv = loadEnvConfig;
export const loadConfig = loadEnvConfig;
export const loadEnvironment = loadEnvConfig;
export const readEnvConfig = loadEnvConfig;
export const getEnv = getEnvConfig;
export const getConfig = getEnvConfig;

export const env: AppConfig = getEnvConfig();
export const appConfig: AppConfig = env;
export const config: AppConfig = env;
export const environment: AppConfig = env;

export default env;

// === ARCHIVO: app/src/app.ts ===
import express, { type Express, type Router } from 'express';
import { CreateOrderService } from './application/orders/create-order-service';
import { DeleteOrderService } from './application/orders/delete-order-service';
import { GetOrderService } from './application/orders/get-order-service';
import { UpdateOrderService } from './application/orders/update-order-service';
import type { AppConfig } from './config/env';
import type { Clock, ErrorLogger, IdGenerator } from './domain/shared/ports';
import { ConsoleErrorLogger } from './infrastructure/logging/console-error-logger';
import {
  createDynamoClient,
  type DynamoClient,
  type DynamoClientOptions,
} from './infrastructure/persistence/dynamo-client';
import { DynamoOrderRepository } from './infrastructure/persistence/dynamo-order-repository';
import {
  SystemClock,
  UuidIdGenerator,
} from './infrastructure/system/system-adapters';
import { OrdersController } from './interfaces/http/orders-controller';
import { OrdersErrorHandler } from './interfaces/http/orders-error-handler';
import { registerOrderRoutes } from './interfaces/http/orders-routes';

// Composición raíz: aquí se ensamblan los adaptadores y los casos de uso.
// Las reglas de negocio viven en los servicios de aplicación; este archivo
// solo conecta dependencias y no contiene lógica del dominio.

const DEFAULT_ORDERS_TABLE_NAME = 'orders';
const JSON_BODY_LIMIT = '1mb';

export interface CreateAppOptions {
  config?: AppConfig;
  dynamoClient?: DynamoClient;
  dynamoClientOptions?: DynamoClientOptions;
  ordersTableName?: string;
  tableName?: string;
  clock?: Clock;
  idGenerator?: IdGenerator;
  errorLogger?: ErrorLogger;
  logger?: ErrorLogger;
}

function isAppConfig(value: CreateAppOptions | AppConfig): value is AppConfig {
  return 'nodeEnv' in value && 'port' in value && 'dynamodb' in value;
}

function firstNonBlank(...values: Array<string | undefined>): string | undefined {
  for (const value of values) {
    if (typeof value === 'string' && value.trim().length > 0) {
      return value.trim();
    }
  }

  return undefined;
}

function resolveOrdersTableName(
  options: CreateAppOptions,
  config?: AppConfig,
): string {
  return (
    firstNonBlank(
      options.ordersTableName,
      options.tableName,
      config?.ordersTableName,
      config?.dynamodb.tableName,
      process.env.ORDERS_TABLE_NAME,
      process.env.DYNAMODB_TABLE_NAME,
    ) ?? DEFAULT_ORDERS_TABLE_NAME
  );
}

function resolveDynamoClient(
  options: CreateAppOptions,
  config?: AppConfig,
): DynamoClient {
  if (options.dynamoClient !== undefined) {
    return options.dynamoClient;
  }

  return createDynamoClient({
    ...options.dynamoClientOptions,
    region: options.dynamoClientOptions?.region ?? config?.awsRegion,
    endpoint:
      options.dynamoClientOptions?.endpoint ?? config?.dynamoDbEndpoint,
  });
}

export function createApp(): Express;
export function createApp(config: AppConfig): Express;
export function createApp(options: CreateAppOptions): Express;
export function createApp(
  optionsOrConfig: CreateAppOptions | AppConfig = {},
): Express {
  const options: CreateAppOptions = isAppConfig(optionsOrConfig)
    ? { config: optionsOrConfig }
    : optionsOrConfig;
  const config = options.config;
  const clock = options.clock ?? new SystemClock();
  const idGenerator = options.idGenerator ?? new UuidIdGenerator();
  const errorLogger =
    options.errorLogger ??
    options.logger ??
    new ConsoleErrorLogger('orders-api');
  const dynamoClient = resolveDynamoClient(options, config);
  const orderRepository = new DynamoOrderRepository(dynamoClient, {
    tableName: resolveOrdersTableName(options, config),
  });

  // Los servicios de aplicación son dueños de su lógica; aquí solo se instancian.
  const createOrderService = new CreateOrderService(
    orderRepository,
    idGenerator,
    clock,
  );
  const getOrderService = new GetOrderService(orderRepository);
  const updateOrderService = new UpdateOrderService(orderRepository, clock);
  const deleteOrderService = new DeleteOrderService(orderRepository);

  const controller = new OrdersController(
    createOrderService,
    getOrderService,
    updateOrderService,
    deleteOrderService,
  );
  const errorHandler = new OrdersErrorHandler(errorLogger);

  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: JSON_BODY_LIMIT }));

  const router: Router = express.Router();
  registerOrderRoutes(router, controller, errorHandler.handle);
  app.use(router);

  // El manejador de errores se registra después de las rutas para capturar
  // los rechazos propagados por next() desde los controladores.
  app.use(errorHandler.handle);

  return app;
}

export const buildApp = createApp;
export const createApplication = createApp;
export const buildApplication = createApp;
export const createExpressApp = createApp;

export default createApp;

// === ARCHIVO: app/src/main.ts ===
import type { Server } from 'http';

import { createApp } from './app';
import { type AppConfig, loadEnv } from './config/env';
import { ConsoleErrorLogger } from './infrastructure/logging/console-error-logger';

export function startServer(config: AppConfig = loadEnv()): Server {
  const logger = new ConsoleErrorLogger('orders-api');
  // createApp recibe una única opción con la configuración y el logger de errores.
  const app = createApp({ config, errorLogger: logger, logger });

  // El arranque solo abre el puerto HTTP. DynamoDB se contacta bajo demanda,
  // por lo que /health puede verificarse aunque la tabla no esté disponible.
  const server = app.listen(config.port, () => {
    logger.info('HTTP server listening', {
      port: config.port,
      environment: config.nodeEnv,
      healthPath: '/health',
      ordersPath: '/orders',
    });
  });

  server.on('error', (error: Error) => {
    logger.error(error, {
      event: 'http_server_error',
      port: config.port,
    });
    process.exitCode = 1;
  });

  return server;
}

function registerShutdownHandlers(
  server: Server,
  logger: ConsoleErrorLogger,
): void {
  let shutdownStarted = false;

  const shutdown = (signal: NodeJS.Signals): void => {
    if (shutdownStarted) {
      return;
    }

    shutdownStarted = true;
    logger.info('Stopping HTTP server', { signal });

    // Cierra el listener y deja terminar las peticiones que ya están en curso.
    server.close((error?: Error) => {
      if (error) {
        logger.error(error, {
          event: 'http_server_shutdown_failed',
          signal,
        });
        process.exitCode = 1;
        return;
      }

      logger.info('HTTP server stopped', { signal });
    });
  };

  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));
}

if (require.main === module) {
  const logger = new ConsoleErrorLogger('orders-bootstrap');

  try {
    const server = startServer();
    registerShutdownHandlers(server, logger);
  } catch (error) {
    logger.error(error, { event: 'application_start_failed' });
    process.exitCode = 1;
  }
}

// === ARCHIVO: infra/versions.tf ===
terraform {
  required_version = ">= 1.9.0, < 2.0.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "= 5.100.0"
    }
  }
}

// === ARCHIVO: infra/providers.tf ===
provider "aws" {
  region = "us-east-1"
}

// === ARCHIVO: infra/variables.tf ===
variable "project_name" {
  description = "Nombre corto del proyecto. Se usa como prefijo del nombre de la tabla de ordenes y en las etiquetas por defecto."
  type        = string

  validation {
    condition     = length(trimspace(var.project_name)) > 0
    error_message = "project_name no puede estar vacio."
  }
}

variable "environment" {
  description = "Entorno de despliegue. Se propaga al nombre de la tabla y a las etiquetas para separar dev, staging y prod."
  type        = string

  validation {
    condition     = contains(["dev", "qa", "staging", "prod"], var.environment)
    error_message = "environment debe ser uno de: dev, qa, staging, prod."
  }
}

variable "table_name" {
  description = "Nombre explicito de la tabla. Si es null, el modulo la nombra como <project_name>-<environment>-orders."
  type        = string
  default     = null
}

variable "billing_mode" {
  description = "Modo de facturacion de la tabla. PAY_PER_REQUEST por defecto para no aprovisionar capacidad durante el reto."
  type        = string
  default     = "PAY_PER_REQUEST"

  validation {
    condition     = contains(["PAY_PER_REQUEST", "PROVISIONED"], var.billing_mode)
    error_message = "billing_mode debe ser PAY_PER_REQUEST o PROVISIONED."
  }
}

variable "read_capacity" {
  description = "Unidades de lectura aprovisionadas. Solo se aplican cuando billing_mode es PROVISIONED."
  type        = number
  default     = 5
}

variable "write_capacity" {
  description = "Unidades de escritura aprovisionadas. Solo se aplican cuando billing_mode es PROVISIONED."
  type        = number
  default     = 5
}

variable "point_in_time_recovery_enabled" {
  description = "Habilita la recuperacion a un punto en el tiempo para restaurar la tabla ante escrituras defectuosas del CRUD."
  type        = bool
  default     = true
}

variable "deletion_protection_enabled" {
  description = "Protege la tabla contra borrados accidentales. Se recomienda activarlo en prod y dejarlo en false en entornos efimeros."
  type        = bool
  default     = false
}

variable "kms_key_arn" {
  description = "ARN de la clave KMS para el cifrado en reposo. Si es null se usa la clave administrada por AWS para DynamoDB."
  type        = string
  default     = null
}

variable "tags" {
  description = "Etiquetas adicionales del entorno que se fusionan con las etiquetas por defecto del modulo."
  type        = map(string)
  default     = {}
}

// === ARCHIVO: infra/modules/orders-dynamodb/main.tf ===
locals {
  table_name = coalesce(var.table_name, "${var.project_name}-${var.environment}-orders")

  module_tags = {
    Project     = var.project_name
    Environment = var.environment
    Domain      = "orders"
    ManagedBy   = "terraform"
    Module      = "orders-dynamodb"
  }

  tags = merge(local.module_tags, var.tags)
}

resource "aws_dynamodb_table" "orders" {
  name         = local.table_name
  billing_mode = var.billing_mode
  hash_key     = "id"

  read_capacity  = var.billing_mode == "PROVISIONED" ? var.read_capacity : null
  write_capacity = var.billing_mode == "PROVISIONED" ? var.write_capacity : null

  # El patron de acceso del reto es siempre por el identificador unico de la
  # orden. Los atributos de negocio (status, createdAt y products con sus
  # cantidades) viajan dentro del item como documento, asi que no se declaran
  # como atributos de tabla ni requieren indices secundarios.
  attribute {
    name = "id"
    type = "S"
  }

  point_in_time_recovery {
    enabled = var.point_in_time_recovery_enabled
  }

  server_side_encryption {
    enabled     = true
    kms_key_arn = var.kms_key_arn
  }

  deletion_protection_enabled = var.deletion_protection_enabled

  tags = local.tags
}

// === ARCHIVO: infra/modules/orders-dynamodb/variables.tf ===
variable "project_name" {
  description = "Nombre corto del proyecto. Se usa como prefijo del nombre de la tabla y en las etiquetas por defecto."
  type        = string

  validation {
    condition     = length(trimspace(var.project_name)) > 0
    error_message = "project_name no puede estar vacio."
  }
}

variable "environment" {
  description = "Entorno de despliegue (dev, qa, staging o prod). Se propaga a las etiquetas y al nombre de la tabla."
  type        = string

  validation {
    condition     = contains(["dev", "qa", "staging", "prod"], var.environment)
    error_message = "environment debe ser uno de: dev, qa, staging, prod."
  }
}

variable "table_name" {
  description = "Nombre explicito de la tabla. Si es null se compone como <project_name>-<environment>-orders."
  type        = string
  default     = null
}

variable "billing_mode" {
  description = "Modo de facturacion de la tabla. PAY_PER_REQUEST por defecto para no aprovisionar capacidad en el reto."
  type        = string
  default     = "PAY_PER_REQUEST"

  validation {
    condition     = contains(["PAY_PER_REQUEST", "PROVISIONED"], var.billing_mode)
    error_message = "billing_mode debe ser PAY_PER_REQUEST o PROVISIONED."
  }
}

variable "read_capacity" {
  description = "Unidades de lectura aprovisionadas. Solo se aplican cuando billing_mode es PROVISIONED."
  type        = number
  default     = 5
}

variable "write_capacity" {
  description = "Unidades de escritura aprovisionadas. Solo se aplican cuando billing_mode es PROVISIONED."
  type        = number
  default     = 5
}

variable "point_in_time_recovery_enabled" {
  description = "Habilita la recuperacion a un punto en el tiempo para revertir escrituras defectuosas del CRUD de ordenes."
  type        = bool
  default     = true
}

variable "deletion_protection_enabled" {
  description = "Impide borrar la tabla por accidente desde consola o API. Desactivalo unicamente en entornos efimeros."
  type        = bool
  default     = false
}

variable "kms_key_arn" {
  description = "ARN de la clave KMS para el cifrado en reposo. Si es null se usa la clave administrada por AWS para DynamoDB."
  type        = string
  default     = null
}

variable "tags" {
  description = "Etiquetas adicionales que se fusionan con las etiquetas por defecto del modulo."
  type        = map(string)
  default     = {}
}

// === ARCHIVO: infra/modules/orders-dynamodb/outputs.tf ===
output "table_name" {
  description = "Nombre fisico de la tabla de ordenes creada por el modulo."
  value       = aws_dynamodb_table.orders.name
}

output "table_arn" {
  description = "ARN de la tabla. Es el recurso exacto sobre el que se otorgan las acciones CRUD de IAM."
  value       = aws_dynamodb_table.orders.arn
}

output "table_id" {
  description = "Identificador interno que AWS asigna a la tabla (normalmente coincide con el nombre)."
  value       = aws_dynamodb_table.orders.id
}

output "table_hash_key" {
  description = "Nombre del atributo de particion. El CRUD opera siempre sobre una orden a la vez usando esta clave."
  value       = aws_dynamodb_table.orders.hash_key
}

output "billing_mode" {
  description = "Modo de facturacion efectivo de la tabla tras aplicar las variables del entorno."
  value       = aws_dynamodb_table.orders.billing_mode
}

output "tags" {
  description = "Etiquetas efectivas aplicadas a la tabla, incluyendo las que agrega el provider por defecto."
  value       = aws_dynamodb_table.orders.tags_all
}

# Cuando se habilite la politica de iam.tf, este output publica su ARN para
# que quien despliegue el computo la adjunte al rol de ejecucion:
#
# output "iam_policy_arn" {
#   description = "ARN de la politica IAM con las acciones CRUD sobre la tabla de ordenes."
#   value       = aws_iam_policy.orders_crud.arn
# }

// === ARCHIVO: infra/modules/orders-dynamodb/iam.tf ===
# -----------------------------------------------------------------------------
# Acceso IAM de la aplicacion a la tabla de ordenes
# -----------------------------------------------------------------------------
# Este modulo crea la tabla, pero NO crea el rol que ejecuta el CRUD. Ese rol
# (de una funcion Lambda, una tarea ECS o una instancia EC2) lo define quien
# despliega el computo, y mientras no exista no hay a que adjuntar la politica.
#
# Por esa razon la politica queda COMENTADA: declararla ahora generaria una
# politica huerfana en cada entorno y obligaria a permisos que nadie usa.
# Cuando exista el rol de ejecucion, descomenta el bloque y pasa su nombre
# como variable del modulo para adjuntarla.
#
# Las acciones habilitadas son exactamente las cuatro operaciones del CRUD:
#   - dynamodb:PutItem    -> crear una orden nueva
#   - dynamodb:GetItem    -> leer una orden existente por su id
#   - dynamodb:UpdateItem -> actualizar el estado o los productos de una orden
#   - dynamodb:DeleteItem -> eliminar una orden por su id
# No se concede Scan, Query ni acceso a otras tablas: el patron de acceso del
# dominio es siempre por la clave de particion "id" de la tabla de ordenes.
#
# data "aws_iam_policy_document" "orders_crud" {
#   statement {
#     sid    = "OrdersTableCrud"
#     effect = "Allow"
#
#     actions = [
#       "dynamodb:PutItem",
#       "dynamodb:GetItem",
#       "dynamodb:UpdateItem",
#       "dynamodb:DeleteItem",
#     ]
#
#     resources = [aws_dynamodb_table.orders.arn]
#   }
# }
#
# resource "aws_iam_policy" "orders_crud" {
#   name        = "${local.table_name}-crud"
#   description = "Permite ejecutar el CRUD de ordenes sobre la tabla ${local.table_name}."
#   policy      = data.aws_iam_policy_document.orders_crud.json
#
#   tags = local.tags
# }

// === ARCHIVO: infra/environments/dev/terraform.tfvars ===
# Valores del entorno de desarrollo para la infraestructura de ordenes.
# Este archivo se ejecuta desde la raiz del proyecto:
# terraform plan -var-file="environments/dev/terraform.tfvars"

project_name = "orders"
environment  = "dev"

# Nombre explicito para facilitar la identificacion de la tabla en AWS.
# Si se omite o se asigna null, el modulo compone el nombre con el proyecto,
# el entorno y el sufijo orders.
table_name = "orders-dev-orders"

# Modalidad bajo demanda: no requiere estimar ni mantener capacidad reservada.
# Las capacidades siguientes se conservan como valores de referencia, pero
# DynamoDB las ignora mientras billing_mode sea PAY_PER_REQUEST.
billing_mode   = "PAY_PER_REQUEST"
read_capacity  = 5
write_capacity = 5

# Permite restaurar la tabla ante escrituras o eliminaciones defectuosas
# durante las pruebas del CRUD.
point_in_time_recovery_enabled = true

# En desarrollo se permite destruir el entorno sin pasos manuales previos.
# Los entornos persistentes deben cambiar este valor a true.
deletion_protection_enabled = false

# null utiliza la clave administrada por AWS para el cifrado en reposo.
# No se almacenan credenciales ni secretos en este archivo.
kms_key_arn = null

tags = {
  Owner              = "platform-team"
  CostCenter         = "engineering"
  DataClassification = "internal"
  Purpose            = "orders-crud-development"
}

// === ARCHIVO: infra/README.md ===
# Infraestructura de órdenes con DynamoDB

Esta configuración aprovisiona la tabla DynamoDB utilizada por el CRUD de órdenes. La infraestructura está separada en una raíz de composición y un módulo reutilizable; no incluye credenciales, aplicaciones de cómputo, endpoints privados ni recursos de red.

## Arquitectura

```text
.
├── versions.tf                  # Terraform y AWS Provider 5.100.0
├── providers.tf                 # Región AWS fija: us-east-1
├── variables.tf                 # Contrato de configuración de la raíz
├── main.tf                      # Composición del módulo
├── outputs.tf                   # Salidas públicas de la raíz
├── environments/
│   └── dev/terraform.tfvars     # Valores de desarrollo
└── modules/orders-dynamodb/
    ├── main.tf                  # Tabla DynamoDB y etiquetas
    ├── variables.tf             # Contrato del módulo
    ├── outputs.tf               # Nombre, ARN y metadatos de la tabla
    └── iam.tf                   # Política CRUD documental, comentada
```

La raíz únicamente compone el módulo y publica sus salidas. El módulo no declara un `provider` ni un `backend`, por lo que puede reutilizarse sin imponer una sesión o un mecanismo de estado.

## Recursos y decisiones

- La tabla utiliza `id` como clave de partición de tipo string (`S`). Cada operación del CRUD identifica una orden mediante esa clave.
- No se crean sort keys, índices secundarios ni streams porque no forman parte del alcance del reto.
- El modo de facturación predeterminado es `PAY_PER_REQUEST`, adecuado para cargas variables y entornos de práctica.
- La recuperación a un punto en el tiempo está habilitada en desarrollo para revertir escrituras o eliminaciones accidentales.
- El cifrado en reposo permanece activo. Con `kms_key_arn = null` se utiliza la clave administrada por AWS para DynamoDB.
- Las etiquetas combinan proyecto, entorno y las etiquetas adicionales suministradas por el invocador.
- La protección contra eliminación está desactivada únicamente en desarrollo para permitir destruir el entorno. Debe activarse en entornos persistentes.

Los atributos de negocio de una orden —estado, fecha de creación y productos con cantidades— no forman parte del esquema de la tabla. DynamoDB solo exige la clave `id`; la aplicación debe validar la estructura del resto del documento antes de ejecutar `PutItem` o `UpdateItem`.

## Requisitos

1. Terraform `>= 1.9.0` y `< 2.0.0`; se recomienda Terraform 1.10.
2. Acceso a una cuenta AWS con permisos para administrar la tabla y consultar sus metadatos.
3. Credenciales resueltas por el AWS Provider mediante variables de entorno, AWS IAM Identity Center, un perfil compartido o un rol de ejecución. No se deben escribir access keys ni secret keys en archivos `.tf` o `.tfvars`.
4. Conectividad para descargar el provider `hashicorp/aws`, fijado en la versión `5.100.0`.

La región se configura actualmente en `providers.tf` como `us-east-1`; no es una variable de los archivos `.tfvars`.

## Uso en desarrollo

Todos los comandos se ejecutan desde la raíz del proyecto:

```bash
terraform fmt -recursive
terraform init
terraform validate
terraform plan \
  -var-file="environments/dev/terraform.tfvars" \
  -out="tfplan"
terraform apply "tfplan"
```

Después del despliegue pueden consultarse las salidas con:

```bash
terraform output
```

Las salidas del módulo incluyen el nombre físico de la tabla, su ARN, el identificador interno, la clave de partición, el modo de facturación y las etiquetas efectivas. El ARN permite configurar posteriormente los permisos mínimos del proceso que ejecute el CRUD.

Para retirar el entorno de desarrollo:

```bash
terraform destroy -var-file="environments/dev/terraform.tfvars"
```

El comando anterior elimina los datos. Debe ejecutarse únicamente cuando la tabla sea realmente desechable.

## Crear otra instancia de configuración

Copie el ejemplo y ajuste sus valores sin reutilizar nombres de tablas que ya existan en la misma cuenta y región:

```bash
cp terraform.tfvars.example terraform.tfvars
terraform plan -var-file="terraform.tfvars"
```

`table_name = null` delega la composición del nombre al módulo. Si se asigna un valor, este debe ser único dentro de la cuenta y región de AWS. Los parámetros `read_capacity` y `write_capacity` solo tienen efecto cuando `billing_mode` es `PROVISIONED`.

## Permisos y operación

Las acciones necesarias para el CRUD son `dynamodb:PutItem`, `dynamodb:GetItem`, `dynamodb:UpdateItem` y `dynamodb:DeleteItem`, limitadas al ARN de la tabla. El archivo `iam.tf` conserva esa política como referencia comentada porque todavía no existe un rol de ejecución al cual asociarla. No debe adjuntarse una política administrativa ni habilitarse acceso público para completar el ejercicio.

La configuración no define un backend remoto. Terraform utilizará el comportamiento de estado predeterminado hasta que el equipo configure uno. Para trabajo compartido se recomienda un backend con cifrado, bloqueo de estado y control de acceso; el archivo de estado no debe versionarse porque puede contener metadatos sensibles de la infraestructura.

Antes de cada cambio deben ejecutarse `terraform fmt -recursive`, `terraform init`, `terraform validate` y un `plan` revisado. Un plan válido no sustituye la revisión de reemplazos, cambios de capacidad o eliminación de datos.

// === ARCHIVO: infra/terraform.tfvars.example ===
# Ejemplo de configuracion para una instancia independiente de la tabla.
# Copie este archivo como terraform.tfvars o dentro de environments/<entorno>/
# y ajuste los valores antes de ejecutar terraform plan.
#
# No agregue access keys, secret keys, tokens ni credenciales temporales.

project_name = "orders-platform"
environment  = "qa"

# null permite que el modulo componga el nombre a partir del proyecto y el
# entorno. Para fijarlo manualmente, use un nombre unico en la cuenta y region,
# por ejemplo: "orders-platform-qa-orders".
table_name = null

# PAY_PER_REQUEST evita aprovisionar capacidad para cargas variables.
# Si se selecciona PROVISIONED, read_capacity y write_capacity pasan a ser
# las unidades aprovisionadas de lectura y escritura, respectivamente.
billing_mode   = "PAY_PER_REQUEST"
read_capacity  = 5
write_capacity = 5

# Mantiene disponible la restauracion ante operaciones defectuosas del CRUD.
# El periodo y los costos de retencion se rigen por la configuracion de AWS.
point_in_time_recovery_enabled = true

# false facilita el ciclo de vida de entornos temporales. En produccion o en
# cualquier entorno con datos persistentes, cambie este valor a true.
deletion_protection_enabled = false

# null utiliza la clave administrada por AWS para DynamoDB. Para usar una
# clave administrada por el cliente, asigne el ARN completo de una clave KMS
# habilitada en la misma region y conceda a los consumidores los permisos
# necesarios. El ARN no es una credencial, pero tampoco debe inventarse.
kms_key_arn = null

tags = {
  Owner              = "platform-team"
  CostCenter         = "engineering"
  DataClassification = "internal"
  Purpose            = "orders-crud"
}

# Ejemplos de ajustes por entorno, sin aplicarlos automaticamente:
#
# Desarrollo efimero:
#   environment                 = "dev"
#   deletion_protection_enabled = false
#
# Produccion:
#   environment                    = "prod"
#   deletion_protection_enabled    = true
#   point_in_time_recovery_enabled = true
#
# Capacidad aprovisionada, solo si el patron de carga la justifica:
#   billing_mode   = "PROVISIONED"
#   read_capacity  = 10
#   write_capacity = 10

// === ARCHIVO: infra/main.tf ===
# Composicion raiz del almacenamiento de ordenes. La definicion concreta de la
# tabla permanece encapsulada en el modulo para que pueda reutilizarse en otros
# entornos sin duplicar recursos ni configuracion.

locals {
  default_tags = {
    Project     = var.project_name
    Environment = var.environment
    Component   = "orders-dynamodb"
    ManagedBy   = "Terraform"
  }
}

module "orders_dynamodb" {
  source = "./modules/orders-dynamodb"

  project_name = var.project_name
  environment  = var.environment

  # Un valor null permite que el modulo derive el nombre a partir del proyecto
  # y del entorno. Tambien puede fijarse desde un archivo tfvars del entorno.
  table_name = var.table_name

  billing_mode   = var.billing_mode
  read_capacity  = var.read_capacity
  write_capacity = var.write_capacity

  point_in_time_recovery_enabled = var.point_in_time_recovery_enabled
  deletion_protection_enabled    = var.deletion_protection_enabled
  kms_key_arn                    = var.kms_key_arn

  # Las etiquetas del entorno tienen prioridad sobre las etiquetas base.
  tags = merge(local.default_tags, var.tags)
}

// === ARCHIVO: infra/outputs.tf ===
# Salidas de la composicion raiz. Estos valores permiten que una capa de
# aplicacion o un modulo de computo reciban la identidad de la tabla sin
# reconstruir su nombre ni su ARN.

output "orders_table_name" {
  description = "Nombre fisico de la tabla DynamoDB donde se almacenan las ordenes."
  value       = module.orders_dynamodb.table_name
}

output "orders_table_arn" {
  description = "ARN de la tabla de ordenes. Es el recurso sobre el que debe otorgarse el acceso CRUD de IAM."
  value       = module.orders_dynamodb.table_arn
}

output "orders_table_id" {
  description = "Identificador asignado por AWS a la tabla de ordenes."
  value       = module.orders_dynamodb.table_id
}

output "orders_table_hash_key" {
  description = "Atributo de particion de la tabla. Las operaciones del CRUD localizan cada orden mediante esta clave."
  value       = module.orders_dynamodb.table_hash_key
}

output "orders_table_billing_mode" {
  description = "Modo de facturacion efectivo de la tabla de ordenes."
  value       = module.orders_dynamodb.billing_mode
}

output "orders_table_tags" {
  description = "Etiquetas efectivas aplicadas a la tabla, incluidas las etiquetas por defecto del provider."
  value       = module.orders_dynamodb.tags
}

# La politica IAM CRUD permanece deshabilitada hasta que exista un rol de
# ejecucion al que asociarla. Cuando ese rol forme parte del despliegue, el
# modulo podra publicar el ARN de la politica y esta raiz lo expondra como una
# salida adicional, sin conceder permisos administrativos sobre la tabla.

// === ARCHIVO: docker-compose.yml ===
# Infraestructura local del reto. SOLO desarrollo: credenciales de ejemplo (local-dev-only), puertos en loopback.
# Levantar: docker compose up -d --wait
name: infra-local
services:
  dynamodb-local:
    image: "amazon/dynamodb-local:2.5.2"
    command: ["-jar","DynamoDBLocal.jar","-sharedDb","-inMemory"]
    ports:
      - "127.0.0.1:8000:8000"
    healthcheck:
      test: ["CMD-SHELL","bash -c ':> /dev/tcp/127.0.0.1/8000' || exit 1"]
      interval: 10s
      timeout: 5s
      retries: 10
      start_period: 5s


// === ARCHIVO: infra-local/README.md ===
# Infraestructura local

Servicios de soporte para el reto, definidos en `docker-compose.yml` (raiz del repo).

```bash
docker compose up -d --wait
```

| Servicio | Imagen | Puertos (host) |
|---|---|---|
| DynamoDB Local | `amazon/dynamodb-local:2.5.2` | 8000 |

Credenciales: solo de desarrollo local (`local-dev-only`, `local`). No son secretos ni deben reutilizarse.
Los scripts de `infra-local/` (tablas, topics) se ejecutan con el compose en estado healthy.

Tablas de DynamoDB: `orders-test` (pk `id`).


// === ARCHIVO: infra-local/dynamodb/create-tables.sh ===
#!/usr/bin/env bash
# Crea las tablas en DynamoDB Local (idempotente). Credenciales dummy: DynamoDB Local no valida firmas.
set -euo pipefail

export AWS_ACCESS_KEY_ID=local
export AWS_SECRET_ACCESS_KEY=local
export AWS_REGION=us-east-1
ENDPOINT="${DYNAMODB_ENDPOINT:-http://localhost:8000}"

create_table() {
  local name="$1" pk="$2" sk="${3:-}"
  if aws dynamodb describe-table --table-name "$name" --endpoint-url "$ENDPOINT" >/dev/null 2>&1; then
    echo "Tabla $name ya existe"
    return
  fi
  local attrs="AttributeName=$pk,AttributeType=S"
  local keys="AttributeName=$pk,KeyType=HASH"
  if [ -n "$sk" ]; then
    attrs="$attrs AttributeName=$sk,AttributeType=S"
    keys="$keys AttributeName=$sk,KeyType=RANGE"
  fi
  # shellcheck disable=SC2086
  aws dynamodb create-table --table-name "$name" --attribute-definitions $attrs --key-schema $keys \
    --billing-mode PAY_PER_REQUEST --endpoint-url "$ENDPOINT" >/dev/null
  echo "Tabla $name creada"
}

create_table "orders-test" "id"

```
