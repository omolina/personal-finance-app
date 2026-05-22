# Personal Finance App

Este repositorio contiene el código fuente y la documentación de una aplicación web para la gestión integral de finanzas personales. El objetivo es proporcionar a los usuarios herramientas para importar datos bancarios, gestionar presupuestos y metas, obtener análisis financieros y planificar su futuro económico.

## Estructura del repositorio

- `docs/`: documentación de requisitos, arquitectura, modelo de datos y backlog técnico.
- `apps/web/`: aplicación web (Next.js) y sus configuraciones.
- `packages/`: paquetes reutilizables (UI, dominio, base de datos).
- `prisma/`: definiciones de esquema de base de datos.
- `tests/`: pruebas unitarias y end-to-end.

## Instrucciones para comenzar

1. Instalar dependencias desde la raiz:

   ```bash
   npm install
   ```

2. Levantar `postgres-local` y configurar `DATABASE_URL` en `.env`. El compose local compartido usa:

   ```env
   DATABASE_URL="postgres://appuser:apppassword@localhost:5432/appdb"
   ```

3. Generar Prisma, aplicar el esquema y cargar datos demo:

   ```bash
   npm run prisma:generate
   npm run prisma:push
   npm run seed
   ```

4. Iniciar la aplicación:

   ```bash
   npm run dev
   ```

   La app queda disponible en `http://localhost:3000`.

## Funcionalidad implementada

- Registro, inicio de sesión y cierre de sesión con cookie HTTP-only.
- Modelo Prisma para usuarios, cuentas, categorías, transacciones, presupuestos, metas e importaciones.
- Dashboard privado con saldo, ingresos, gastos, movimientos recientes, presupuestos con alerta al 80% y metas.
- Creación manual de movimientos y presupuestos.
- Importación MVP de extractos pegados como CSV con vista previa editable en texto.
- Seed demo con usuario `demo@example.com` y contraseña `password123`.
