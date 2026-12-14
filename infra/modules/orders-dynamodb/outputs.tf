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