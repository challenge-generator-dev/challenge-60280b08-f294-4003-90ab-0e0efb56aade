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