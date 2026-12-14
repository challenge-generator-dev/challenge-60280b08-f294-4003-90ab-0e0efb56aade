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