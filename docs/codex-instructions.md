# Instrucciones para Codex

## Contexto del producto

Estamos construyendo una aplicación web de finanzas personales para usuarios que desean gestionar gastos, ingresos, presupuestos, metas financieras y planificación futura. La aplicación debe permitir importar movimientos bancarios desde archivos Excel y PDF descargados desde bancos. En una fase posterior podrá integrarse con APIs bancarias u Open Banking.

## Principios de desarrollo

- Priorizar un MVP funcional y extensible.
- Usar TypeScript estricto.
- Mantener separación entre UI, dominio, datos e infraestructura.
- No almacenar datos sensibles sin cifrado.
- Todo cambio debe incluir pruebas cuando corresponda.
- No implementar pagos reales, transferencias bancarias ni inversiones transaccionales.
- No usar datos reales de usuarios en tests.
- Documentar decisiones relevantes en `/docs`.

## Stack objetivo

- Next.js
- TypeScript
- PostgreSQL
- Prisma
- Tailwind CSS
- Vitest o Jest
- Playwright

## Entidades principales

- User
- Account
- Transaction
- Category
- Budget
- Goal
- ImportBatch
- NotificationRule

## Criterios generales de calidad

- Código simple, mantenible y testeable.
- Componentes desacoplados.
- Validaciones en frontend y backend.
- Manejo explícito de errores.
- Logs sin datos sensibles.
- El cambio queda acotado al alcance solicitado.