# Modelo de Datos Inicial

El modelo de datos se implementará en Prisma y se describe de forma resumida a continuación:

- **User**: representa a los usuarios del sistema. Campos: `id` (UUID), `name`, `email` (único), `passwordHash`, `role` (ENUM: user, admin), `createdAt`, `updatedAt`.
- **Account**: cuentas bancarias del usuario. Campos: `id`, `userId` (FK), `name`, `bankName`, `accountNumber` o IBAN, `currency`, `createdAt`, `updatedAt`.
- **Transaction**: movimientos financieros importados o registrados manualmente. Campos: `id`, `accountId` (FK), `date`, `description`, `amount`, `currency`, `type` (ENUM: income, expense), `categoryId` (FK opcional), `importBatchId` (FK opcional), `createdAt`, `updatedAt`.
- **Category**: categorías de clasificación de transacciones. Campos: `id`, `userId` (FK), `name`, `parentId` (FK opcional), `createdAt`, `updatedAt`.
- **Budget**: presupuestos asignados por categoría y periodo. Campos: `id`, `userId` (FK), `categoryId` (FK), `periodStart`, `periodEnd`, `limit`, `createdAt`, `updatedAt`.
- **Goal**: metas financieras. Campos: `id`, `userId` (FK), `name`, `targetAmount`, `targetDate`, `currentAmount`, `createdAt`, `updatedAt`.
- **ImportBatch**: registros de importación de archivos. Campos: `id`, `userId` (FK), `fileName`, `fileType`, `importedAt`, `status`, `createdAt`.
- **NotificationRule**: reglas definidas por el usuario para generar alertas. Campos: `id`, `userId` (FK), `type` (ENUM: threshold, unusual, recurring), `parameters` (JSON), `channel` (ENUM: email, sms, push), `createdAt`, `updatedAt`.

Este esquema es extensible y podrá adaptarse a futuras necesidades (por ejemplo, inversión o productos de crédito).