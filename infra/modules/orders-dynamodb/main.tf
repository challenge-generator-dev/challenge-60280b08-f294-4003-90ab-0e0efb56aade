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