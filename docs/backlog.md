# Backlog Técnico Inicial

Este backlog se organiza en épicas y tareas que pueden ser asignadas al agente Codex.

## Épica 1: Configuración del proyecto

- Crear el monorepo con la estructura propuesta (`apps`, `packages`, `prisma`, `tests`).
- Configurar herramientas de desarrollo: ESLint, Prettier, TypeScript, Vitest.
- Inicializar Prisma y la base de datos PostgreSQL.

## Épica 2: Modelo de datos

- Definir el esquema de Prisma para las entidades **User**, **Account**, **Transaction**, **Category**, **Budget**, **Goal**, **ImportBatch** y **NotificationRule**.
- Generar migraciones iniciales y aplicar a la base de datos.

## Épica 3: Autenticación

- Implementar registro, inicio de sesión y cierre de sesión.
- Proteger rutas privadas en la aplicación web.
- Añadir autenticación multifactor opcional.

## Épica 4: Importación de datos

- Implementar importación de archivos Excel: análisis de columnas, mapeo y persistencia.
- Implementar importación de archivos PDF: extracción de texto, reconocimiento de patrones y vista previa editable.
- Guardar archivos importados en almacenamiento seguro.

## Épica 5: Dashboard y visualización

- Crear vistas para saldos, ingresos, gastos y distribución por categorías.
- Utilizar componentes de UI reutilizables.

## Épica 6: Presupuestos

- Permitir crear, editar y eliminar presupuestos.
- Calcular avances y emitir alertas al alcanzar umbrales.

## Épica 7: Metas financieras

- Permitir crear metas con importe y fecha objetivo.
- Calcular progreso y mostrar aportes sugeridos.

## Épica 8: Alertas y notificaciones

- Permitir al usuario definir reglas de notificación (umbral, eventos recurrentes, anomalías).
- Implementar envío de notificaciones por correo y generar interfaces para añadir canales futuros.