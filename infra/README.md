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