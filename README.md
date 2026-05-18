[![CI](https://github.com/omolina/personal-finance-app/actions/workflows/ci.yml/badge.svg)](https://github.com/omolina/personal-finance-app/actions/workflows/ci.yml)

# Personal Finance App

Este repositorio contiene el código fuente y la documentación de una aplicación web para la gestión integral de finanzas personales. El objetivo es proporcionar a los usuarios herramientas para importar datos bancarios, gestionar presupuestos y metas, obtener análisis financieros y planificar su futuro económico.

## Estructura del repositorio

- `docs/`: documentación de requisitos, arquitectura, modelo de datos y backlog técnico.
- `apps/web/`: aplicación web (Next.js) y sus configuraciones.
- `packages/`: paquetes reutilizables (UI, dominio, base de datos).
- `prisma/`: definiciones de esquema de base de datos.
- `tests/`: pruebas unitarias y end-to-end.

## Instrucciones para comenzar

1. Instalar dependencias (se requiere Node.js y PostgreSQL).
2. Configurar las variables de entorno.
3. Ejecutar `npm run dev` en el directorio `apps/web` para iniciar la aplicación.