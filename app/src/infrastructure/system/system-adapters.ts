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