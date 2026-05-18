# Documento de Requerimientos – Aplicación de Gestión de Finanzas Personales

## Visión y Objetivos

**Visión general:** Crear una aplicación web integral que facilite la gestión de finanzas personales mediante la importación de datos bancarios, el registro de gastos e ingresos y la planificación de metas futuras. La solución deberá proporcionar una experiencia intuitiva y personalizable que promueva la disciplina financiera, fomente el ahorro y ofrezca información clara para la toma de decisiones.

**Objetivos estratégicos:**

- Posicionar la aplicación como herramienta confiable y segura para el control financiero personal.
- Lograr una rápida adopción a través de una interfaz intuitiva y funcionalidades competitivas.
- Evolucionar hacia un ecosistema digital que integre servicios de valor agregado (por ejemplo, planes de ahorro, seguros e inversiones) de forma transparente.

## Análisis de Mercado y Referencias

Se estudiaron diversas aplicaciones líderes en gestión de finanzas personales. La tabla siguiente resume sus funcionalidades clave:

| Aplicación | Principales funcionalidades |
|------------|----------------------------|
| Fintonic | Conecta cuentas bancarias en tiempo real; ofrece servicios adicionales como seguros y comparador de préstamos |
| Wallet (BudgetBakers) | Sincroniza cuentas bancarias; crea presupuestos; monitoriza ingresos y gastos; proporciona datos avanzados y gráficos detallados; versiones premium con funciones extra |
| Money Manager | Registro sencillo de transacciones; genera informes detallados con gráficos; permite presupuestos y recordatorios |
| Goodbudget | Aplica el método de sobres para organizar gastos mensuales; ideal para principiantes; interfaz simple |
| Mint | Rastrea presupuestos, facturas y reembolsos; permite fijar metas de ahorro, programar pagos y consultar puntaje crediticio |
| Spendee | Sincroniza cuentas bancarias y automatiza el ahorro; seguimiento de ingresos y gastos; presupuestos e informes detallados; carteras compartidas |
| Bluecoins | Ofrece numerosas funciones; permite exportar estadísticas a Excel; alto nivel de personalización; orientado a usuarios avanzados |
| Digit | Se conecta a tu cuenta para calcular cuánto puedes ahorrar; transfiere automáticamente dinero a tus metas; bonificaciones de ahorro |
| You Need a Budget (YNAB) | Asigna un propósito a cada unidad monetaria; reglas claras; ayuda a priorizar gastos y planificar a futuro; ideal para una gestión disciplinada |

## Épicas y Historias de Usuario

**Épicas:**

1. Importación y consolidación de datos: conectar cuentas bancarias, importar archivos Excel o PDF y permitir entrada manual de transacciones.
2. Gestión y análisis: clasificar transacciones automáticamente, definir presupuestos y categorías, y ofrecer informes y dashboards personalizados.
3. Planificación y metas: establecer objetivos financieros (ahorro, inversiones, compras), pronosticar flujos de caja y realizar simulaciones de escenarios.
4. Notificaciones y alertas: configurar avisos personalizados (límites de gasto, vencimientos de facturas, anomalías en movimientos).
5. Personalización y colaboración: permitir carteras compartidas, multicuenta, distintas monedas e interfaces personalizables.

**Historias de usuario:**

- Como usuario quiero importar mis movimientos bancarios en formatos Excel o PDF para no introducirlos manualmente.
- Como usuario deseo clasificar mis gastos por categorías y crear mis propias reglas para tener visibilidad de en qué gasto el dinero.
- Como usuario quiero definir un presupuesto mensual por categoría y recibir alertas cuando me acerque al límite.
- Como usuario deseo establecer metas de ahorro (por ejemplo, un viaje o un fondo de emergencia) y ver mi progreso en tiempo real.
- Como usuario quiero poder compartir una cartera con mi pareja o familia para gestionar gastos comunes.
- Como usuario deseo recibir recomendaciones personalizadas sobre cómo optimizar mis finanzas, basadas en mis hábitos de gasto.

## Requerimientos Funcionales

### Importación y Consolidación de Datos

- Conexión con múltiples entidades bancarias mediante APIs abiertas u Open Banking, con autenticación segura.
- Importación de archivos Excel o PDF descargados de los bancos; el sistema debe reconocer el formato, extraer las transacciones y permitir la validación por parte del usuario.
- Soporte para importación manual mediante una interfaz amigable, con sugerencias de autocompletado para categorías y descripciones.
- Consolidación de transacciones de distintas cuentas en un historial único, identificando duplicados y generando saldos por cuenta.

### Clasificación Automática y Presupuestos

- Algoritmo de categorización inteligente (basado en reglas y aprendizaje) que asigne cada transacción a una categoría; el usuario debe poder modificar y crear reglas.
- Gestión de presupuestos mensuales y por categoría con seguimiento en tiempo real; el método de sobres podrá utilizarse para asignar límites a cada partida.
- Visualización de gastos e ingresos mediante dashboards interactivos, gráficos y comparativas históricas.
- Herramientas para planificar y simular escenarios (por ejemplo, pronósticos de flujo de caja o impacto de un gasto extraordinario).

### Planificación de Metas y Proyecciones

- Creación de metas de ahorro o inversión con montos, fechas objetivo y parámetros recurrentes.
- Cálculo automático del progreso y proyecciones basadas en aportes periódicos y rendimiento esperado.
- Integración opcional con servicios de inversión y seguros para ofrecer productos financieros complementarios.
- Motor de recomendaciones personalizadas que sugiera ajustes de gasto y ahorro según el comportamiento del usuario.

### Notificaciones y Alertas Inteligentes

- Configuración de alertas por umbrales de gasto, movimientos inusuales, saldos bajos y vencimientos de facturas.
- Canales multiformato: correo electrónico, notificaciones push, SMS o mensajería (WhatsApp, Telegram, Slack).
- Sistema de recordatorios para pagos recurrentes (alquiler, suscripciones, servicios) y confirmación de pago desde la aplicación.
- Alertas sobre oportunidades de ahorro y promociones personalizadas basadas en datos de consumo.

### Personalización, Colaboración y Accesibilidad

- Creación de múltiples carteras y perfiles de usuario dentro de la misma cuenta para familias o parejas, con permisos diferenciados.
- Soporte multi‑moneda y conversión automática de divisas en tiempo real.
- Temas e interfaces personalizables (modo claro/oscuro, dashboards configurables) para adaptarse a las preferencias de cada usuario.
- Posibilidad de compartir informes o exportarlos a formatos como Excel, PDF o CSV.

### Análisis Avanzado y Reportes

- Generación de informes periódicos con métricas clave: flujo de caja, distribución de gastos, evolución de patrimonio.
- Herramientas de inteligencia artificial para detectar patrones de gasto, identificar anomalías y sugerir optimizaciones.
- Pronósticos y simulaciones basados en modelos estadísticos o de aprendizaje automático.
- Visualizaciones exportables en formatos de alta calidad (PNG, PDF) para presentaciones profesionales.

### Seguridad y Cumplimiento

- Encriptación de datos en tránsito y en reposo según estándares internacionales (TLS, AES).
- Autenticación multifactor (MFA) y gestión segura de sesiones.
- Cumplimiento de normativas de protección de datos (GDPR, Ley de Protección de Datos Personales en Chile) y medidas anti‑fraude.
- Registro de auditoría para rastrear acciones sensibles y configurar roles y permisos de usuarios.

## Requerimientos No Funcionales

- Rendimiento: respuesta en menos de 2 segundos en las operaciones críticas y capacidad para soportar miles de usuarios concurrentes.
- Escalabilidad: arquitectura basada en microservicios y componentes desacoplados que permitan crecer según demanda.
- Disponibilidad: alta disponibilidad (> 99,9 %) con respaldos automáticos y planes de contingencia.
- Usabilidad: diseño responsive y mobile‑first accesible desde cualquier dispositivo; interfaz intuitiva y coherente con principios de UX.
- Internacionalización: soporte inicial en español con capacidad de traducir a otros idiomas y adaptarse a normativas locales.
- Mantenibilidad: código limpio, documentado y modular; utilización de frameworks modernos y patrones de diseño.
- Accesibilidad: cumplir con estándares WCAG 2.1 para garantizar el acceso a personas con discapacidad.

## Datos y Modelo de Información

- Entidades principales: usuarios, cuentas, transacciones, categorías, presupuestos, metas, notificaciones.
- Persistencia segura mediante bases de datos cifradas; almacenamiento de documentos originales (Excel/PDF) en repositorios protegidos.
- API interna para comunicarse con servicios externos (bancos, plataformas de inversión, proveedores de SMS).
- Mecanismo de anonimización o seudonimización para análisis estadístico sin comprometer la privacidad.

## Roles de Usuario

- **Usuario final:** persona que gestiona sus finanzas; cuenta con permisos para importar datos, crear presupuestos, definir metas y configurar alertas.
- **Administrador del sistema:** responsable de la configuración global, soporte a usuarios, gestión de roles y mantenimiento de integraciones bancarias.
- **Soporte técnico:** rol encargado de resolver incidencias, gestionar peticiones y monitorizar el rendimiento.
- **Socios o entidades externas:** proveedores de datos (bancos, fintech) y socios comerciales que puedan ofrecer servicios complementarios.

## Restricciones y Consideraciones Regulatorias

- La aplicación no gestionará directamente transferencias ni inversiones; se enfocará en análisis y planeación.
- Cumplimiento con los marcos regulatorios de Open Banking y las directivas correspondientes en cada jurisdicción.
- Implementación de cláusulas de consentimiento informado y manejo de datos sensibles.
- Validación de proveedores externos (bancos y servicios) que cumplan con estándares de seguridad y calidad.

## Criterios de Aceptación

- Importar un extracto bancario en formato Excel o PDF y visualizar correctamente las transacciones categorizadas.
- Crear un presupuesto mensual por categoría y que la aplicación registre alertas al alcanzar el 80 % del límite definido.
- Registrar una meta de ahorro y mostrar un gráfico de progreso que se actualice automáticamente.
- Compartir una cartera con otro usuario y visualizar sus contribuciones en tiempo real.
- Probar la configuración de MFA y verificar que no se puede acceder sin el segundo factor.
- Verificar que el sistema continúa funcionando correctamente ante caídas parciales de servicios externos.

## Definición de MVP

El MVP se enfocará en las funcionalidades esenciales que permitan validar la propuesta de valor en el mercado:

- Registro e inicio de sesión de usuarios con autenticación básica.
- Importación de transacciones desde Excel o PDF y clasificación manual.
- Creación y seguimiento de presupuestos básicos por categoría.
- Visualización de gastos e ingresos en un dashboard sencillo con gráficos básicos.
- Generación de alertas por límites de gasto y presentación de un resumen mensual.
- Seguridad mínima con cifrado de datos y medidas de privacidad.

## Roadmap y Evolución

- **Versión 1.0:** Integración completa con APIs de bancos locales mediante Open Banking, categorización automática y modo de sobres.
- **Versión 2.0:** Lanzamiento de aplicaciones móviles nativas, sistema de notificaciones push y carteras compartidas con roles.
- **Versión 3.0:** Incorporación de análisis predictivo con IA, integración con plataformas de inversión y seguros, y sistema de recomendaciones personalizadas.
- **Versión 4.0:** Soporte multi‑moneda, módulos fiscales para declaración de impuestos y marketplace de servicios financieros.