# Maderas Reforma — sitio web

Primera versión comercial: página estática en español de México, sin dependencias, sin compilación y sin JavaScript de interacción. Diseño original en tonos nogal, arena y verde, con el logotipo proporcionado por el propietario. Repositorio privado; el despliegue público es independiente de la privacidad del código.

## Contenido y funciones

- Presentación de madera para carpintería, renta de cimbra y molduras.
- Guía de tres pasos para consultar una renta, sin inventar tarifas, garantías, requisitos o plazos.
- Botones de WhatsApp con mensaje inicial editable, llamada, dirección y enlace de indicaciones en Google Maps.
- Preguntas frecuentes, navegación por secciones y diseño adaptable a móviles.
- Ilustraciones decorativas de madera hechas con CSS; no son fotografías de inventario. No se reutilizan fotos de clientes de Maps.
- Logo original `logo-maderas-reforma.jpg`, entregado por el propietario; se conserva sin alterar.

## Datos incorporados y fuentes

Verificados el 31 de octubre de 2026 en la ficha de Google Maps **Maderas Reforma Renta de cimbra**:

- Teléfono: **+52 55 5694 6892**.
- Dirección: **10 de Agosto de 1860 708, Leyes de Reforma 3ra Sección, Iztapalapa, 09310 Ciudad de México, CDMX, México**.
- Coordenadas: **19.3732687, -99.0716784**.
- Categoría: establecimiento de venta de madera; el nombre de la ficha confirma renta de cimbra.
- Ficha: https://www.google.com/maps/search/?api=1&query=Maderas+Reforma+10+de+Agosto+de+1860+708+Iztapalapa
- Fuente complementaria para molduras: https://www.allbiz.mx/maderas-reforma_40-55-5694-6892 ; fotos visibles en Maps muestran molduras.

**WhatsApp confirmado directamente por el propietario:** +52 55 7867 3991. Se utiliza `https://wa.me/525578673991` con mensaje inicial y como canal principal de cotización. Los enlaces abren WhatsApp; no envían mensajes automáticamente ni almacenan datos en este sitio. El teléfono fijo de Maps se conserva para llamadas.

**Pendiente del propietario:** confirmar horarios (los directorios difieren), catálogo preciso, cortes, condiciones de renta y entrega. El sitio invita a consultarlos en vez de prometerlos. No publica reseñas, puntuaciones ni existencias.

Referencia de estructura: https://maderasytablerosnortemex.com/renta-de-cimbra/ . No se copian textos, fotos, teléfonos, precios o condiciones del negocio de referencia.

## SEO e indexación

- HTML estático legible sin JavaScript, `lang=es-MX`, un H1 y jerarquía semántica.
- Título y descripción locales, canonical, Open Graph y metadatos de imagen.
- JSON-LD `HardwareStore` con nombre, teléfono, dirección y coordenadas coherentes con el contenido visible.
- `robots.txt` permite rastreo e indica `sitemap.xml`; sitemap con la página canónica.
- Logo con dimensiones explícitas, CSS local, sin fuentes remotas, librerías, rastreadores ni animaciones pesadas.
- Enlaces descriptivos, acceso al contenido por teclado, foco visible, FAQ nativo con `details` y respeto por movimiento reducido.

URL configurada: **https://maderas-reforma-sitio-web.vercel.app/**, tomada del enlace About del repositorio. Antes de indexar, comprobar que el despliegue de producción sea público y devuelva HTTP 200.

Al comprar un dominio, sustituir la URL de Vercel en `index.html` (canonical, Open Graph, JSON-LD), `robots.txt` y `sitemap.xml`; configurar el dominio en Vercel y redirección permanente desde el anterior. No usar dos dominios canónicos simultáneos.

Después del despliegue: verificar propiedad en Google Search Console, enviar sitemap, inspeccionar URL y solicitar indexación; vincular el sitio desde Google Business Profile y mantener dirección/teléfono/horarios consistentes. Validar datos estructurados con Rich Results Test y medir rendimiento con PageSpeed Insights. No se afirma haber hecho estas operaciones: requieren acceso a esas cuentas.

Las buenas prácticas favorecen el rastreo y la comprensión; **no garantizan indexación, posiciones ni aparición en respuestas de IA**. No hay un archivo especial obligatorio para aparecer en las funciones de IA de Google. Referencia oficial: https://developers.google.com/search/docs/appearance/ai-features?hl=es-419 . No se incluye un `llms.txt` como promesa de posicionamiento.

## Desarrollo y despliegue

Abrir `index.html` o servir esta carpeta: `python3 -m http.server 8000`. No requiere instalar paquetes. En Vercel: preset Other, sin comando de build, directorio de salida raíz del repositorio. La integración existente puede desplegar los commits de `main` automáticamente.

Archivos: `index.html`, `styles.css`, `logo-maderas-reforma.jpg`, `robots.txt`, `sitemap.xml`, `README.md`.

Comprobaciones de esta versión: sintaxis JSON-LD y XML; existencia de recursos locales y destinos de anclas; un único H1; metadatos y datos de contacto. La validación de indexación real se hace después de publicar en Search Console.
