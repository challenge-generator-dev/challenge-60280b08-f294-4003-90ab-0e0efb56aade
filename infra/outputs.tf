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