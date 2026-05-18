# Seguridad

Las siguientes prácticas de seguridad serán obligatorias durante el desarrollo:

- **Cifrado de datos:** uso de TLS para conexiones externas y cifrado AES‑256 para datos sensibles en reposo.
- **Autenticación y autorización:** implementación de autenticación multifactor opcional y controles de acceso basados en roles (RBAC).
- **Gestión de secretos:** almacenamiento de credenciales y claves en sistemas de gestión de secretos, no en el código fuente.
- **Registro y auditoría:** mantener logs de acceso y cambios críticos, asegurándose de no registrar datos sensibles.
- **Pruebas y auditorías:** realizar análisis de vulnerabilidades, pruebas de penetración y revisión de código periódicamente.
- **Cumplimiento regulatorio:** adherencia a GDPR, Open Banking, normativa local de protección de datos y consideraciones de PSD2 en caso de integraciones bancarias.