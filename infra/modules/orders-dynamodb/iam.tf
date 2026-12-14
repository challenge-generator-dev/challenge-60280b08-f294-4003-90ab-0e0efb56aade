# -----------------------------------------------------------------------------
# Acceso IAM de la aplicacion a la tabla de ordenes
# -----------------------------------------------------------------------------
# Este modulo crea la tabla, pero NO crea el rol que ejecuta el CRUD. Ese rol
# (de una funcion Lambda, una tarea ECS o una instancia EC2) lo define quien
# despliega el computo, y mientras no exista no hay a que adjuntar la politica.
#
# Por esa razon la politica queda COMENTADA: declararla ahora generaria una
# politica huerfana en cada entorno y obligaria a permisos que nadie usa.
# Cuando exista el rol de ejecucion, descomenta el bloque y pasa su nombre
# como variable del modulo para adjuntarla.
#
# Las acciones habilitadas son exactamente las cuatro operaciones del CRUD:
#   - dynamodb:PutItem    -> crear una orden nueva
#   - dynamodb:GetItem    -> leer una orden existente por su id
#   - dynamodb:UpdateItem -> actualizar el estado o los productos de una orden
#   - dynamodb:DeleteItem -> eliminar una orden por su id
# No se concede Scan, Query ni acceso a otras tablas: el patron de acceso del
# dominio es siempre por la clave de particion "id" de la tabla de ordenes.
#
# data "aws_iam_policy_document" "orders_crud" {
#   statement {
#     sid    = "OrdersTableCrud"
#     effect = "Allow"
#
#     actions = [
#       "dynamodb:PutItem",
#       "dynamodb:GetItem",
#       "dynamodb:UpdateItem",
#       "dynamodb:DeleteItem",
#     ]
#
#     resources = [aws_dynamodb_table.orders.arn]
#   }
# }
#
# resource "aws_iam_policy" "orders_crud" {
#   name        = "${local.table_name}-crud"
#   description = "Permite ejecutar el CRUD de ordenes sobre la tabla ${local.table_name}."
#   policy      = data.aws_iam_policy_document.orders_crud.json
#
#   tags = local.tags
# }