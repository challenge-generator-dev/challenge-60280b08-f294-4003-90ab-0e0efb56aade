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