# Implementación de CRUD de ordenes en DynamoDB

El sistema debe permitir la creación, lectura, actualización y eliminación de ordenes en una tabla DynamoDB. Cada orden tiene un identificador único, un estado, una fecha de creación y una lista de productos con sus cantidades. El sistema debe garantizar la consistencia de los datos y manejar adecuadamente los errores y casos borde del dominio.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | CRUD de ordenes sobre DynamoDB |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 12 horas |

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y ejecutar el comando de verificación antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm · Terraform 1.5+.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y ejecuta `(cd app && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-dynamodb init -backend=false && terraform validate && terraform -chdir=modules/orders-dynamodb validate) && docker compose config -q` en la raíz del repositorio.
- Si el comando falla, revisa el mensaje: puede deberse a bloques de práctica (`TODO(reto)`) todavía vacíos; el resto del repositorio no debería romperlo.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** Ejecuta `(cd app && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-dynamodb init -backend=false && terraform validate && terraform -chdir=modules/orders-dynamodb validate) && docker compose config -q`; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar código.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Configuración inicial y creación de ordenes

**Objetivo:** Configurar el entorno y permitir la creación de nuevas ordenes.

**Tiempo estimado:** 4 horas

**Instrucciones:**

- Configura el entorno de desarrollo con las herramientas necesarias.
- Crea una tabla DynamoDB para almacenar las ordenes.
- Implementa la funcionalidad para crear nuevas ordenes, asegurando que cada orden tenga un identificador único y que los productos y sus cantidades sean válidos.

**Entregable:** Entorno de desarrollo configurado y funcionalidad para crear nuevas ordenes.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza Terraform para configurar la infraestructura como código.
- Asegúrate de que la tabla DynamoDB tenga los atributos necesarios para almacenar las ordenes.

</details>

### Fase 2: Lectura y actualización de ordenes

**Objetivo:** Implementar la funcionalidad para leer y actualizar ordenes existentes.

**Tiempo estimado:** 4 horas

**Instrucciones:**

- Implementa la funcionalidad para leer una orden por su identificador.
- Implementa la funcionalidad para actualizar una orden existente, asegurando que los cambios sean válidos y que la orden siga siendo consistente.

**Entregable:** Funcionalidad para leer y actualizar ordenes existentes.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza Express para crear las rutas y controladores necesarios.
- Asegúrate de manejar adecuadamente los errores y casos borde del dominio.

</details>

### Fase 3: Eliminación de ordenes y manejo de errores

**Objetivo:** Implementar la funcionalidad para eliminar ordenes y manejar adecuadamente los errores del dominio.

**Tiempo estimado:** 4 horas

**Instrucciones:**

- Implementa la funcionalidad para eliminar una orden por su identificador.
- Asegúrate de que el sistema maneje adecuadamente los errores y casos borde del dominio, como ordenes no encontradas o intentos de eliminar ordenes inválidas.

**Entregable:** Funcionalidad para eliminar ordenes y manejo adecuado de errores del dominio.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza Express para crear las rutas y controladores necesarios.
- Asegúrate de que el sistema devuelva los códigos de estado HTTP adecuados en caso de error.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué es una orden y cuáles son sus atributos?
- **paraQueSirve**: ¿Para qué sirve la funcionalidad de CRUD de ordenes en el sistema?
- **comoSeUsa**: ¿Cómo se usa la API REST para interactuar con las ordenes?
- **erroresComunes**: ¿Cuáles son los errores comunes al interactuar con las ordenes y cómo se manejan?
- **queDecisionesImplica**: ¿Qué decisiones implica la implementación de la funcionalidad de CRUD de ordenes?

## Criterios de Evaluacion

- Configuración del entorno de desarrollo y creación de la tabla DynamoDB.
- Implementación de la funcionalidad para crear nuevas ordenes.
- Implementación de la funcionalidad para leer ordenes existentes.
- Implementación de la funcionalidad para actualizar ordenes existentes.
- Implementación de la funcionalidad para eliminar ordenes.
- Manejo adecuado de los errores y casos borde del dominio.
- Uso correcto de Express para crear las rutas y controladores necesarios.
- Decisión de cómo implementar la funcionalidad de CRUD de ordenes y justificación de las elecciones tomadas.

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Configuración inicial y creación de ordenes | validación y construcción de una orden antes de persistirla | `app/src/application/orders/create-order-service.ts:CreateOrderService` | POST /orders con datos válidos responde 201 y persiste la orden con el identificador generado.; Una entrada inválida se rechaza sin invocar la persistencia y una colisión de identificador se traduce a un conflicto de dominio.; El repositorio envía a DynamoDB una escritura condicional y no filtra errores crudos del cliente. | `app/src/acceptance/f1.test.ts` | `cd app && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Configuración inicial y creación de ordenes | adaptación de casos de uso a endpoints REST con Express | — | POST /orders con datos válidos responde 201 y persiste la orden con el identificador generado.; Una entrada inválida se rechaza sin invocar la persistencia y una colisión de identificador se traduce a un conflicto de dominio.; El repositorio envía a DynamoDB una escritura condicional y no filtra errores crudos del cliente. | `app/src/acceptance/f1.test.ts` | `cd app && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Configuración inicial y creación de ordenes | persistencia DynamoDB y traducción de condiciones y fallos de infraestructura | `app/src/infrastructure/persistence/dynamo-order-repository.ts:DynamoOrderRepository` | POST /orders con datos válidos responde 201 y persiste la orden con el identificador generado.; Una entrada inválida se rechaza sin invocar la persistencia y una colisión de identificador se traduce a un conflicto de dominio.; El repositorio envía a DynamoDB una escritura condicional y no filtra errores crudos del cliente. | `app/src/acceptance/f1.test.ts` | `cd app && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Lectura y actualización de ordenes | consulta por identidad y tratamiento de ausencia | `app/src/application/orders/get-order-service.ts:GetOrderService` | GET /orders/{id} devuelve la orden existente y responde 404 cuando el repositorio no la encuentra.; PATCH /orders/{id} actualiza únicamente campos permitidos, conserva la identidad de la orden y persiste el resultado.; Un identificador inválido, una actualización vacía o una transición de estado no permitida se rechazan sin escrituras. | `app/src/acceptance/f2.test.ts` | `cd app && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Lectura y actualización de ordenes | actualización parcial con invariantes y control de transiciones | `app/src/application/orders/update-order-service.ts:UpdateOrderService` | GET /orders/{id} devuelve la orden existente y responde 404 cuando el repositorio no la encuentra.; PATCH /orders/{id} actualiza únicamente campos permitidos, conserva la identidad de la orden y persiste el resultado.; Un identificador inválido, una actualización vacía o una transición de estado no permitida se rechazan sin escrituras. | `app/src/acceptance/f2.test.ts` | `cd app && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f3 — Eliminación de ordenes y manejo de errores | eliminación segura y propagación de ausencia | `app/src/application/orders/delete-order-service.ts:DeleteOrderService` | DELETE /orders/{id} elimina una orden existente y una eliminación posterior responde 404.; El middleware de Express traduce errores de validación a 400, orden inexistente a 404, conflictos a 409 y errores desconocidos a 500.; Las respuestas de error no exponen stack traces, mensajes internos ni detalles del cliente DynamoDB. | `app/src/acceptance/f3.test.ts` | `cd app && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |
| f3 — Eliminación de ordenes y manejo de errores | mapeo centralizado de errores de dominio a respuestas HTTP seguras | — | DELETE /orders/{id} elimina una orden existente y una eliminación posterior responde 404.; El middleware de Express traduce errores de validación a 400, orden inexistente a 404, conflictos a 409 y errores desconocidos a 500.; Las respuestas de error no exponen stack traces, mensajes internos ni detalles del cliente DynamoDB. | `app/src/acceptance/f3.test.ts` | `cd app && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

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

## Verificacion

Ejecuta este comando; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar codigo:

```bash
(cd app && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-dynamodb init -backend=false && terraform validate && terraform -chdir=modules/orders-dynamodb validate) && docker compose config -q
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
