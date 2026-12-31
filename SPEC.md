# Estado del sitio y pendientes

Base de esta migración: conversación de Maderas Reforma e historial de main hasta el commit 795ad75. Las cifras históricas sirven como referencia, sin atribuirles vigencia actual.

## Cambios realizados y alcance

| Área | Evidencia y estado |
| --- | --- |
| GitHub y sitio | El commit 5dd0ad6 incorporó las páginas de cimbra y cortes, sus enlaces y entradas de sitemap, cuatro fotografías reales y el título local simplificado. Retiró tres marcas Product que correspondían a categorías. El commit 795ad75 actualizó la presentación de la trayectoria desde 1979 y los encabezados de servicios. |
| Google Maps | Se incorporaron al sitio el mapa, las indicaciones y reseñas. La ficha mostraba 4.7/5 con 107 opiniones el 31/10/2026 y después se documentaron 113 con la misma nota. El negocio reportó que responde opiniones. Google mostró la descripción propuesta «Sin aprobación» y desactivó la opción de publicación. Texto público y vigencia de la restricción [PENDIENTE DE CONFIRMAR]. |
| PostHog | El commit a49ce5e incorporó visitas y clics por canal, servicio y página. En la prueba de cimbra se observaron tres contactos de prueba, uno por canal, con servicio cimbra. El alta de solicitudes comerciales reales queda [PENDIENTE DE CONFIRMAR]. |
| Search Console | Se incorporó el archivo de verificación HTML, se preparó la verificación de dominio por TXT y se documentó el aviso «Página con redirección» para HTTP y HTTPS sin www. El sitemap incluye tres URL canónicas. Estado de envío, procesamiento e indexación de cada destino [PENDIENTE DE CONFIRMAR]. |

## Solicitud de renta de cimbra

La renta incluye tabla, tarima y triplay. La tabla de renta se ofrece sin clase, en anchos de 15, 20, 25 y 30 cm y largos de 60 a 250 cm en incrementos de 10 cm. Se aceptan preferencias de tamaño. El croquis es la referencia para medidas, distribución y cantidades. Renta mínima de 20 días y entrega de un día para otro sujeta a disponibilidad, con fecha por confirmar.

Desde inicio se accede a `renta-de-cimbra-en-iztapalapa.html#cotizar`. El formulario requiere superficie aproximada, colonia o ubicación y material. Preferencias de tamaño, altura del puntal, fecha y duración son opcionales. Si se indica duración, debe ser entera y de al menos 20 días. WhatsApp abre un borrador editable y el cliente adjunta el croquis y envía el mensaje manualmente. El sitio no guarda los campos. Para esta acción PostHog recibe un solo `contacto_clic` con canal `whatsapp` y servicio `cimbra`, sin valores del formulario.

## Diagnóstico

- **Rastreo.** Se observó una redirección 308 del dominio sin www al dominio con www y respuesta 200 del destino. La exclusión del origen es esperable. El estado de la URL final se comprueba en Inspección de URLs.
- **Rendimiento orgánico.** No hay una exportación por periodo que permita establecer un CTR bajo. Clics, impresiones, CTR y posición de referencia [PENDIENTE DE CONFIRMAR].
- **Conversión.** La prueba acredita que llegan eventos. La tasa de abandono por servicio y el porcentaje de clics que generan solicitudes reales están [PENDIENTE DE CONFIRMAR]. Abrir WhatsApp, el marcador o Maps no confirma mensaje, conversación ni visita física.
- **Ficha local.** Sigue pendiente conciliar la descripción pública con el posicionamiento actual y confirmar horarios. El motivo específico del rechazo de la descripción está [PENDIENTE DE CONFIRMAR].

## Objetivos y línea base

| Objetivo | Indicador y fuente | Línea base | Periodo medido | Última revisión de datos |
| --- | --- | --- | --- | --- |
| Atraer búsquedas locales relevantes | Clics e impresiones orgánicos en Search Console por página y consulta local. Usar CTR y posición para interpretar cambios. | [PENDIENTE DE CONFIRMAR] | [PENDIENTE DE CONFIRMAR] | [PENDIENTE DE CONFIRMAR] |
| Convertir visitas en intención de contacto | En PostHog, porcentaje de sesiones con visita al servicio y al menos un contacto_clic posterior del mismo servicio en esa sesión. Desglosar por canal y excluir pruebas. | [PENDIENTE DE CONFIRMAR] | [PENDIENTE DE CONFIRMAR] | [PENDIENTE DE CONFIRMAR] |
| Convertir solicitudes en ventas o rentas | En el registro del negocio, contar folios recibidos, cotizados y cerrados por servicio y origen. Para la tasa de cierre, seguir los folios recibidos en el periodo y anotar la fecha de corte. | [PENDIENTE DE CONFIRMAR] | [PENDIENTE DE CONFIRMAR] | [PENDIENTE DE CONFIRMAR] |

Para la primera medición compara 28 días completos con los 28 anteriores y anota las fechas exactas. En PostHog verifica cómo se identifican las sesiones antes de calcular la tasa. Cuenta una sola conversión por sesión y servicio aunque haya varios clics. Conserva por separado el recuento de clics por canal. Fija metas numéricas con el responsable después de registrar la línea base. Actualiza esta tabla al revisar resultados.

## Backlog

### Sitio web (GitHub)

1. **Alta.** Comprobar en producción inicio, cortes y cimbra: respuesta 200, canonical propio, enlace desde inicio y entrada en sitemap. Verificar que la presentación pública omita referencias familiares también en metadatos y datos estructurados.
2. **Media.** Actualizar las secciones históricas del README que aún describen una sola página, imágenes de stock como protagonistas y el mensaje largo de WhatsApp. Mantener las atribuciones de fotos que sigan en uso.
3. **Baja.** Revisar periódicamente fotos y reseñas destacadas. Anotar fecha y fuente al actualizar cifras.
4. **Media.** Página de cortes: la sección de proceso con 5 pasos, las FAQs ampliadas (clases de pino, fracciones, corte externo) y el catálogo JSON-LD con 7 preguntas están implementados. Confirmar que el título actualizado «Cortes de melamina, MDF y triplay con escuadradora» es correcto.
5. **Media.** Pruebas visuales con Playwright implementadas. Workflow en `.github/workflows/visual.yml` ejecuta tests en cada push a `main`. Baseline local en `tests/visual/screenshots/` (no se commita). 3 viewports: desktop (1440×900), tablet (768×1024), móvil (375×812). Compara con baseline local y sube artifacts.

### Google Maps (Google Business Profile)

1. **Alta.** Revisar el aviso con la cuenta administradora y comprobar qué descripción ve el público. Si la restricción continúa, seguir la vía de revisión indicada por Google. Registrar el resultado.
2. **Media.** Verificar nombre oficial, dirección, teléfono, horario habitual y enlace canónico. Cuando la edición esté disponible, usar una descripción factual. Borrador: «Maderas Reforma es una maderería en Iztapalapa que atiende desde 1979. Vendemos madera seca y tablas de pino de clase que puedes escoger en el patio. También manejamos hojas de MDF con melamina, MDF natural, triplay meranti y triplay para cimbra. Hacemos cortes a medida con escuadradora y rentamos cimbra con tabla, tarima o triplay».
3. **Baja.** Revisar las fotos públicas del patio, la escuadradora y la cimbra. Mantener el QR legible y responder a las reseñas con detalles pertinentes.

### Analítica y medición (PostHog y Search Console)

1. **Alta.** Inspeccionar las tres URL canónicas en Search Console y registrar fecha, canónica elegida por Google, estado de indexación y estado del sitemap. Investigar cada discrepancia en la URL afectada.
2. **Alta.** Exportar los últimos 28 días completos y los 28 anteriores por página y consulta. Registrar impresiones, clics, CTR y posición. Priorizar consultas locales con impresiones suficientes y relevancia para el servicio.
3. **Alta.** Iniciar un registro interno mínimo de solicitudes recibidas: folio, fecha, servicio, canal, origen declarado y etapa (solicitud, cotización, venta o renta). Marcar origen desconocido cuando corresponda. Evitar duplicar una conversación y mantener los datos de clientes fuera de Git y PostHog.
4. **Media.** Revisar el embudo visita → clic por página, servicio y canal. Probar los botones de las tres páginas, separar las pruebas y documentar el periodo y el denominador de cada tasa.
5. **Baja.** Contrastar mensualmente las tendencias web con solicitudes, cotizaciones y cierres. Atribuir una solicitud al sitio únicamente cuando haya evidencia del origen.

### Infraestructura y despliegue

| Elemento | Detalle |
|----------|---------|
| Hosting | Vercel, preset estático, sin framework |
| Build | Ninguno (`buildCommand: null`) |
| Directorio de salida | `.` (raíz del repositorio) |
| Redirecciones | Passthrough a archivos estáticos |
| `.vercelignore` | Ignora `tests/`, `package.json`, `package-lock.json`, `playwright.config.ts`, `.github/`, `test-results/`, `AGENTS.md`, `SPEC.md` |
| `vercel.json` | Configuración explícita de sitio estático |

El repositorio contiene archivos de pruebas visuales (Playwright) que no forman parte del sitio. Se ignoran en Vercel para mantener el deploy ligero. Los tests se ejecutan localmente o en GitHub Actions, no en el pipeline de despliegue.


## Dominio de producción y SEO

El dominio canónico es `https://www.maderasreforma.com.mx/`. El alias de producción `maderas-reforma-sitio-web.vercel.app` responde con una redirección permanente 308 hacia la misma ruta en www. La regla de `vercel.json` coincide solo con ese host; las vistas previas conservan su comportamiento. Canonical, sitemap y enlaces internos deben usar www.

Validación: consultar una ruta profunda del alias y revisar el código 308 y el encabezado Location; comprobar también que el destino responde 200. La selección de canonical en Google y la actualización del índice dependen del rastreo. Inspeccionar la URL canónica en Search Console y seguir el informe de páginas después del despliegue.
