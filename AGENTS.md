# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Implementación de CRUD de ordenes en DynamoDB**.

| | |
|---|---|
| Tema | CRUD de ordenes sobre DynamoDB |
| Nivel | advanced-l2 |
| Chapter | Backend |
| Especialidad | Node |
| Stack | TypeScript / Express 4 |
| Patron arquitectonico | Arquitectura hexagonal por capas: dominio sin dependencias externas, casos de uso en aplicación, adaptadores HTTP y DynamoDB en infraestructura e interfaces, con composición en la raíz. |
| Tiempo estimado | 12 horas |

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

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`
- `Express como framework (vinculante: no mezcles otro framework del mismo ecosistema)`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- @aws-sdk/client-dynamodb 3.1190.0
- @aws-sdk/lib-dynamodb 3.1190.0
- dotenv 18.0.10
- express 4.22.3
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Segui el orden de arranque del mapa de componentes (infraestructura local primero) y corre `(cd app && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-dynamodb init -backend=false && terraform validate && terraform -chdir=modules/orders-dynamodb validate) && docker compose config -q` desde la raiz: mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `(cd app && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-dynamodb init -backend=false && terraform validate && terraform -chdir=modules/orders-dynamodb validate) && docker compose config -q` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Configuración inicial y creación de ordenes**: Entorno de desarrollo configurado y funcionalidad para crear nuevas ordenes.
- **Fase 2 — Lectura y actualización de ordenes**: Funcionalidad para leer y actualizar ordenes existentes.
- **Fase 3 — Eliminación de ordenes y manejo de errores**: Funcionalidad para eliminar ordenes y manejo adecuado de errores del dominio.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `app/src/application/orders/create-order-service.ts` — La pieza p1 (fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `app/src/infrastructure/persistence/dynamo-order-repository.ts` — La pieza p3 (fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `app/src/application/orders/get-order-service.ts` — La pieza p4 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `app/src/application/orders/update-order-service.ts` — La pieza p5 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `app/src/application/orders/delete-order-service.ts` — La pieza p6 (fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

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

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Lo que falta y tenes que completar

### 1. Referencias colgando (3)

Salieron de un analisis estatico del codigo que SI esta en el repo. Cada una rompe la compilacion:

- [ ] `app/src/interfaces/http/orders-controller.ts` — `Response.json`
      Se invoca `json` sobre `Response`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.
- [ ] `app/src/interfaces/http/orders-controller.ts` — `Response.location`
      Se invoca `location` sobre `Response`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.
- [ ] `app/src/app.ts` — `CreateAppOptions.trim`
      Se invoca `trim` sobre `CreateAppOptions`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.

### Presentes (41)

- `app/package.json`
- `app/tsconfig.json`
- `app/src/domain/orders/order.ts`
- `app/src/domain/orders/order-repository.ts`
- `app/src/domain/orders/errors.ts`
- `app/src/domain/shared/ports.ts`
- `app/src/application/orders/order-use-cases.ts`
- `app/src/interfaces/http/order-http-models.ts`
- `app/src/application/orders/create-order-service.ts`
- `app/src/infrastructure/persistence/dynamo-order-repository.ts`
- `app/src/application/orders/get-order-service.ts`
- `app/src/application/orders/update-order-service.ts`
- `app/src/application/orders/delete-order-service.ts`
- `app/src/acceptance/f1.test.ts`
- `app/src/acceptance/f2.test.ts`
- `app/src/acceptance/f3.test.ts`
- `app/src/interfaces/http/orders-controller.ts`
- `app/src/interfaces/http/orders-error-handler.ts`
- `app/src/interfaces/http/orders-routes.ts`
- `app/src/infrastructure/persistence/order-record.ts`
- `app/src/infrastructure/persistence/dynamo-client.ts`
- `app/src/infrastructure/system/system-adapters.ts`
- `app/src/infrastructure/logging/console-error-logger.ts`
- `app/src/config/env.ts`
- `app/src/app.ts`
- `app/src/main.ts`
- `infra/versions.tf`
- `infra/providers.tf`
- `infra/variables.tf`
- `infra/modules/orders-dynamodb/main.tf`
- `infra/modules/orders-dynamodb/variables.tf`
- `infra/modules/orders-dynamodb/outputs.tf`
- `infra/modules/orders-dynamodb/iam.tf`
- `infra/environments/dev/terraform.tfvars`
- `infra/README.md`
- `infra/terraform.tfvars.example`
- `infra/main.tf`
- `infra/outputs.tf`
- `docker-compose.yml`
- `infra-local/README.md`
- `infra-local/dynamodb/create-tables.sh`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `app` (presente)
- `app/src` (presente)
- `app/src/config` (presente)
- `app/src/domain/orders` (presente)
- `app/src/domain/shared` (presente)
- `app/src/application/orders` (presente)
- `app/src/infrastructure/persistence` (presente)
- `app/src/infrastructure/system` (presente)
- `app/src/infrastructure/logging` (presente)
- `app/src/interfaces/http` (presente)
- `infra` (presente)
- `infra/.` (ausente)
- `infra/modules/orders-dynamodb` (presente)

## Verificacion

```bash
(cd app && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-dynamodb init -backend=false && terraform validate && terraform -chdir=modules/orders-dynamodb validate) && docker compose config -q
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- Cada componente vive en su carpeta: instala y compila dentro de ella, y no muevas archivos entre componentes.
- Respeta los contratos entre componentes (endpoints, topics) tal como estan declarados en el mapa de componentes.
- El patron es **Arquitectura hexagonal por capas: dominio sin dependencias externas, casos de uso en aplicación, adaptadores HTTP y DynamoDB en infraestructura e interfaces, con composición en la raíz.**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2
- Brecha que el reto ataca: CRUD de ordenes en DynamoDB expuesto por una API REST (corrida e2e c2-2)
- Mision: Persistir y consultar ordenes

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*
