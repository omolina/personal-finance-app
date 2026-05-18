# Arquitectura Inicial

## Decisiones

La aplicación se construirá como un monorepo con los siguientes componentes:

- **Frontend (apps/web)**: Aplicación Next.js con TypeScript, Tailwind CSS y React Server Components para páginas principales. Utilizará Auth.js para autenticación y comunicación con el backend.
- **Backend/API**: Utilización de las API Routes de Next.js o NestJS (dependiendo de la preferencia) para manejar solicitudes de importación, procesamiento de datos y notificaciones. Se expondrán endpoints REST y, en el futuro, GraphQL.
- **Base de datos**: PostgreSQL gestionada mediante Prisma. Incluye migraciones versionadas en la carpeta `prisma/migrations`.
- **Almacenamiento de archivos**: Utilización de un servicio de almacenamiento (S3 compatible) para almacenar extractos de Excel y PDF y los lotes de importación.
- **Paquetes comunes**: En `packages/` se alojarán módulos reutilizables como componentes UI, lógica de dominio y acceso a datos.

## Patrón de Arquitectura

Se seguirá el patrón hexagonal (arquitectura limpia) para separar dominio, infraestructura y presentación. Los casos de uso estarán implementados en paquetes de dominio e invocados desde controladores en la API.

## Seguridad

Se aplicarán las mejores prácticas de seguridad: autenticación basada en tokens (JWT), cifrado de datos, protección CSRF y control de acceso por roles. El diseño debe cumplir GDPR y la Ley de Protección de Datos Personales chilena.