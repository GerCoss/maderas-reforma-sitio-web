# Maderas Reforma — sitio web

Sitio comercial: página estática en español de México, sin dependencias, sin compilación y con JavaScript local para cotizar y medir contactos. Diseño original en tonos nogal, arena y verde, con el logotipo proporcionado por el propietario. Repositorio privado; el despliegue público es independiente de la privacidad del código.

## Contenido y funciones

- Catálogo confirmado por el propietario: únicamente tablas de pino; hojas de MDF melamina, MDF natural, triplay meranti y triplay cimbra.
- Cimbra con tabla, tarima o triplay. Servicio de escuadradora: cortes limpios orientados a evitar despostillado, precisión milimétrica y ahorro de tiempo.
- Guía de tres pasos para consultar una renta, sin inventar tarifas, garantías, requisitos o plazos.
- Botones de WhatsApp con mensaje inicial editable, llamada, dirección y enlace de indicaciones en Google Maps.
- Preguntas frecuentes, navegación por secciones y diseño adaptable a móviles.
- Fotografías de stock locales en portada, catálogo y cortes, identificadas como ilustrativas; no representan inventario, personal ni maquinaria propios.
- Logo original `logo-maderas-reforma.jpg`, entregado por el propietario; se conserva sin alterar.
- Sección de proceso en la página de cortes: cómo el cliente elige su madera, comparte su proyecto, recibe cortes con escuadradora, consulta fracciones de hoja y puede traer su propio material.
- Fracciones de hoja: ½, ¼, ⅛, ¹⁄₁₆ y ¹⁄₃₂ según material; no se manejan fracciones de melamina de color.
- Corte de material externo disponible; costo variable sujeto a cotización.

## Datos incorporados y fuentes

Verificados el 31 de octubre de 2026 en la ficha de Google Maps **Maderas Reforma Renta de cimbra**:

- Teléfono: **+52 55 5694 6892**.
- Dirección: **10 de Agosto de 1860 708, Leyes de Reforma 3ra Sección, Iztapalapa, 09310 Ciudad de México, CDMX, México**.
- Coordenadas: **19.3732687, -99.0716784**.
- Categoría: establecimiento de venta de madera; el nombre de la ficha confirma renta de cimbra.
- Ficha: https://www.google.com/maps/search/?api=1&query=Maderas+Reforma+10+de+Agosto+de+1860+708+Iztapalapa
- Fuente complementaria para molduras: https://www.allbiz.mx/maderas-reforma_40-55-5694-6892 ; fotos visibles en Maps muestran molduras.

**WhatsApp confirmado directamente por el propietario:** +52 55 7867 3991. Se utiliza `https://wa.me/525578673991` con mensaje inicial y como canal principal de cotización. Los enlaces abren WhatsApp; no envían mensajes automáticamente ni almacenan datos en este sitio. El teléfono fijo de Maps se conserva para llamadas.

**Pendiente del propietario:** confirmar horarios (los directorios difieren), medidas/espesores disponibles, condiciones de renta y entrega. El sitio invita a consultarlos en vez de prometerlos. No publica existencias en tiempo real.

Referencia de estructura: https://maderasytablerosnortemex.com/renta-de-cimbra/ . No se copian textos, fotos, teléfonos, precios o condiciones del negocio de referencia.

## SEO e indexación

- HTML estático legible sin JavaScript, `lang=es-MX`, un H1 y jerarquía semántica.
- Título y descripción locales, canonical, Open Graph y metadatos de imagen.
- JSON-LD `HardwareStore` con nombre, teléfono, dirección y coordenadas coherentes con el contenido visible.
- `robots.txt` permite rastreo e indica `sitemap.xml`; sitemap con la página canónica.
- Logo con dimensiones explícitas, CSS local, sin fuentes remotas, librerías ni animaciones pesadas; el mapa embebido carga contenido de Google.
- Enlaces descriptivos, acceso al contenido por teclado, foco visible, FAQ nativo con `details` y respeto por movimiento reducido.
- FAQPage con 7 preguntas en la página de inicio, incluyendo clases de pino, fracciones de hoja y corte de material externo.

URL canónica de producción: **https://www.maderasreforma.com.mx/**, confirmada por el propietario y comprobada mediante respuesta HTTP 200. Canonical, Open Graph, JSON-LD, robots y sitemap utilizan este dominio. Mantener un único dominio canónico y configurar las redirecciones en Vercel.

Después del despliegue: verificar propiedad en Google Search Console, enviar sitemap, inspeccionar URL y solicitar indexación; vincular el sitio desde Google Business Profile y mantener dirección/teléfono/horarios consistentes. Validar datos estructurados con Rich Results Test y medir rendimiento con PageSpeed Insights. No se afirma haber hecho estas operaciones: requieren acceso a esas cuentas.

Las buenas prácticas favorecen el rastreo y la comprensión; **no garantizan indexación, posiciones ni aparición en respuestas de IA**. No hay un archivo especial obligatorio para aparecer en las funciones de IA de Google. Referencia oficial: https://developers.google.com/search/docs/appearance/ai-features?hl=es-419 . No se incluye un `llms.txt` como promesa de posicionamiento.

## Desarrollo y despliegue

Abrir `index.html` o servir esta carpeta: `python3 -m http.server 8000`. No requiere instalar paquetes. En Vercel: preset Other, sin comando de build, directorio de salida raíz del repositorio. La integración existente puede desplegar los commits de `main` automáticamente.

Archivos: `index.html`, `styles.css`, `logo-maderas-reforma.jpg`, `robots.txt`, `sitemap.xml`, `README.md`.

Comprobaciones de esta versión: sintaxis JSON-LD y XML; existencia de recursos locales y destinos de anclas; un único H1; metadatos y datos de contacto. La validación de indexación real se hace después de publicar en Search Console.


## Actualización: catálogo, escuadradora, mapa y reseñas

Datos de productos y servicio proporcionados directamente por el propietario el 31/10/2026. Se reemplaza el bloque genérico de molduras por el catálogo específico de hojas. La redacción de escuadradora destaca acabados limpios y evita una garantía absoluta de cero despostillado para cualquier material.

Mapa obtenido mediante Compartir → Incorporar un mapa en la ficha exacta de Google Maps. Incluye título accesible, carga diferida y enlace alternativo para indicaciones. El mapa transmite solicitudes a Google al cargarse.

Calificación verificada en Google Maps el 31/10/2026: **4.7/5, 107 opiniones**. Selección de tres reseñas de 5 estrellas: Eduardo Galicia, Ux y Jonathan Ramírez; se muestran únicamente fragmentos breves, atribuidos, con fecha de consulta y enlace a la ficha para consultar todas las opiniones. La cifra es una instantánea manual, no una conexión en tiempo real; revisar periódicamente. No se añade `AggregateRating` ni `Review` al JSON-LD del negocio para evitar marcado de reseñas autorreferenciales.

### Fotografías y licencias

Archivos descargados y alojados en el propio repositorio, con tamaño de descarga limitado. No se usan URLs aleatorias ni enlaces remotos de imágenes en producción.

| Archivo | Fuente | Uso |
| --- | --- | --- |
| tablas-stock.jpg | https://www.pexels.com/photo/close-up-shot-of-stack-of-wooden-planks-8817831/ | Portada y tablas de pino; imagen ilustrativa de tablas |
| hojas-stock.jpg | LUCIA LU — https://unsplash.com/photos/a-stack-of-wooden-boards-in-a-warehouse-BimFx6m5XqU | Catálogo de hojas; imagen ilustrativa de tableros |
| cimbra-stock.jpg | Ron Lach — https://www.pexels.com/photo/wood-planks-beside-the-circular-saw-8832016/ | Materiales de madera en obra; imagen ilustrativa |
| cortes-stock.jpg | Mario Spencer — https://www.pexels.com/photo/carpenter-processing-wood-with-a-table-saw-28518830/ | Proceso de corte ilustrativo, no foto de nuestra escuadradora |

Licencias: https://www.pexels.com/license/ y https://unsplash.com/license . Los fotógrafos y personas de stock no respaldan este negocio. Se preserva el logo original.

Validación de la actualización: archivos fotográficos decodificables; enlaces internos, imágenes y WhatsApp existentes; JSON-LD válido; mapa con ubicación exacta; catálogo y reseñas coherentes con sus fuentes. No se envían mensajes de prueba a clientes.


## Pruebas visuales con Playwright

El sitio incluye un flujo automatizado de pruebas visuales para comprobar que los cambios en HTML, CSS o JS no rompan el diseño en distintos tamaños de pantalla.

### Estructura

```
tests/visual/
├── pages.spec.ts          # Tests de Playwright
└── screenshots/           # Capturas temporales (ignoradas)
```

### Viewports

| Nombre | Resolución | Uso |
|--------|-----------|-----|
| desktop | 1440×900 | Escritorio |
| tablet | 768×1024 | Tablet vertical |
| mobile | 375×812 | Móvil |

### Páginas probadas

- Inicio: `/`
- Cortes: `/cortes-de-melamina-y-mdf.html`
- Cimbra: `/renta-de-cimbra-en-iztapalapa.html`

### Ejecución local

```bash
# Instalar dependencias
npm install

# Levantar servidor local
python3 -m http.server 8000

# Ejecutar tests
npm test
```

Los tests generan baseline automáticamente en la primera ejecución. Las capturas se guardan localmente en `tests/visual/screenshots/` y se comparan en ejecuciones posteriores.

### GitHub Actions

El workflow `.github/workflows/visual.yml` se ejecuta automáticamente en:
- Cada push a `main`
- Cada PR que modifique archivos HTML, CSS, JS o tests
- Ejecución manual (`workflow_dispatch`)

El workflow:
1. Instala dependencias y Playwright browsers
2. Levanta un servidor local
3. Ejecuta los tests de Playwright
4. Compara screenshots con baseline
5. Sube screenshots como artifacts (30 días de retención)

Para validar visualmente los cambios, ejecutar los tests localmente y revisar las capturas generadas.

## Proceso de cotización de cimbra

La renta incluye tabla, tarima y triplay. La tabla de renta se ofrece sin clase, en anchos de 15, 20, 25 y 30 cm y largos de 60 a 250 cm en incrementos de 10 cm. Se aceptan preferencias de tamaño. El croquis es la referencia para medidas, distribución y cantidades. Renta mínima de 20 días y entrega de un día para otro sujeta a disponibilidad, con fecha por confirmar.

Desde inicio se accede a `renta-de-cimbra-en-iztapalapa.html#cotizar`. El formulario requiere superficie aproximada, colonia o ubicación y material. Preferencias de tamaño, altura del puntal, fecha y duración son opcionales. Si se indica duración, debe ser entera y de al menos 20 días. WhatsApp abre un borrador editable y el cliente adjunta el croquis y envía el mensaje manualmente. El sitio no guarda los campos. Para esta acción PostHog recibe un solo `contacto_clic` con canal `whatsapp` y servicio `cimbra`, sin valores del formulario.

## SEO y verificación de Search Console — 31/10/2026

Se aplicó la fase actual del plan SEO entregado por el propietario: dominio canónico `https://www.maderasreforma.com.mx/` en canonical, Open Graph, JSON-LD, robots y sitemap; lastmod real; títulos y encabezados de maderería local; catálogo ampliado; WhatsApp específico por producto; footer con contacto; limpieza de CSS de ilustraciones retiradas.

Se incorpora grafo HardwareStore con catálogo y FAQPage. Las cinco preguntas y respuestas coinciden con el HTML visible. No se promete un resultado enriquecido de FAQ ni posicionamiento. No se añaden precios ni reseñas autorreferenciales al schema. Los alt describen la imagen real y no afirman que las fotos sean del inventario del negocio; permanecen los avisos de stock.

En la versión inicial, el proceso de cimbra prevalecía sobre el texto anterior del plan: m² aproximados, altura del puntal, croquis y material solicitado. Se refleja en pasos, FAQ visible, JSON-LD y plantilla de WhatsApp. No se publican medidas, espesores, disponibilidad ni tarifas no confirmados, ni una garantía absoluta de cero despostillado. La fase 2 multipágina queda como propuesta futura, tal como establece el documento.

Archivo de verificación: `googled90efbc206648840.html`, copiado literalmente del archivo proporcionado (sin el sufijo de descarga “(1)”). URL esperada: https://www.maderasreforma.com.mx/googled90efbc206648840.html . Mantenerlo después de verificar. El archivo prueba propiedad, no solicita indexación por sí solo: completar “Verificar” en Search Console, enviar https://www.maderasreforma.com.mx/sitemap.xml e inspeccionar la página principal.

El cambio de canonical no configura redirecciones: comprobar dominio preferido y redirecciones en Vercel. Las acciones de ICANN, Google Business Profile y Search Console requieren sus respectivas cuentas; no se declaran completadas desde este repositorio.

La página de cortes incluye una sección de proceso con 5 pasos: elegir tablas, compartir proyecto, cortes con escuadradora, fracciones de hoja y corte de material externo. Se actualizó el título a «Cortes de melamina, MDF y triplay con escuadradora». Las FAQ de inicio ahora incluyen clases de pino, fracciones y corte externo. El catálogo JSON-LD conserva los tres servicios principales.


## Dominio y redirecciones SEO

La dirección pública preferida es `https://www.maderasreforma.com.mx/`. El dominio sin www redirige a www. `vercel.json` redirige de forma permanente (308) el alias de producción `maderas-reforma-sitio-web.vercel.app` a www conservando ruta y parámetros. Los despliegues de vista previa no se redirigen. Mantener canonical, enlaces internos y sitemap en www.

Tras publicar, comprobar una ruta profunda del alias con `curl -I` y confirmar el destino en www. En Search Console inspeccionar la URL canónica y solicitar indexación; Google puede tardar en actualizar sus resultados. No bloquear el rastreo del alias antes de que Google vea la redirección.
