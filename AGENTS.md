# Maderas Reforma · guía para agentes

Lee este archivo antes de editar la web. Consulta [SPEC.md](SPEC.md) para conocer el estado del proyecto. Marca los datos sin respaldo con `[PENDIENTE DE CONFIRMAR]` en la documentación interna y omítelos en la web pública.

## Identidad y contacto

| Dato | Valor |
| --- | --- |
| Marca | Maderas Reforma |
| Nombre documentado en Maps | Maderas Reforma Renta de cimbra |
| Dirección | 10 de Agosto de 1860 708, Leyes de Reforma 3ra Sección, Iztapalapa, 09310 Ciudad de México, CDMX, México |
| Ubicación | 19.3732687, -99.0716784 |
| Llamadas | +52 55 5694 6892 |
| WhatsApp para cotizar | +52 55 7867 3991 · https://wa.me/525578673991 |
| Web canónica | https://www.maderasreforma.com.mx/ |
| Mercado | Atención local en Iztapalapa, CDMX. Radio de entrega y colonias atendidas [PENDIENTE DE CONFIRMAR]. |
| Horarios | [PENDIENTE DE CONFIRMAR] |

La maderería atiende desde 1979. Destaca la atención personal, la madera seca y las tablas de pino de clase que cada cliente puede escoger. Por seguridad, omite referencias a parentescos, propietarios e integrantes del negocio. Evita afirmar que fue la primera de una colonia sin precisar y corroborar el alcance.

## Oferta y cotización

- En tablas se maneja únicamente pino. En hojas se vende MDF con melamina, MDF natural, triplay meranti y triplay para cimbra.
- Los cortes de hojas con escuadradora ayudan a obtener piezas a medida, con precisión milimétrica y acabados limpios. Evita garantizar cero despostillado en cualquier material.
- Para cotizar renta de cimbra y revisar disponibilidad se piden los m² aproximados, la altura del puntal, el croquis de lo que se quiere cimbrar y el material elegido entre tabla, tarima o triplay. Explica los cuatro datos en la página. Mantén breve el mensaje inicial de WhatsApp:

  > Hola, quiero cotizar cimbra.  
  > ¿Me pueden apoyar con la cotización y disponibilidad?

## Comunicación local

Escribe en español de México, de tú y con vocabulario de mostrador. Asigna una intención a cada página: «Maderería en Iztapalapa» para inicio, «Renta de cimbra en Iztapalapa» para cimbra y «Cortes de melamina y MDF con escuadradora» para cortes. Describe materiales donde ayuden a elegir. Conserva el título de inicio acordado, «Maderería en Iztapalapa | Maderas Reforma».

Mantén nombre, domicilio, teléfonos y horarios confirmados consistentes en el sitio, el mapa y los datos estructurados. Usa los campos de contacto de Maps para el teléfono y la web. En reseñas, agradece con naturalidad y responde a lo que la persona comentó. Invita a compartir opiniones sinceras mediante el QR, sin condicionar cortes gratis, días de renta u otros beneficios a una reseña. El WiFi para clientes se llama MaderasReforma y está disponible sin contraseña.

## Tecnología y medición

- Repositorio privado GerCoss/maderas-reforma-sitio-web. Sitio estático HTML en español de México, CSS local y JavaScript de medición en contactos.js. Vercel sirve el sitio desde la raíz. Conserva las rutas de servicios, los archivos de verificación, robots.txt y sitemap.xml.
- PostHog, proyecto 710940. El embudo web parte de `$pageview` y llega a `contacto_clic`. Distingue los canales `whatsapp`, `llamada` y `como_llegar` y los servicios `general`, `tablas`, `hojas`, `cortes` y `cimbra`. Conserva la página de origen. Separa pruebas de actividad comercial.
- El registro comercial comienza cuando el negocio recibe una solicitud. Después puede registrar cotización y venta o renta. Un toque en un enlace solo acredita intención de contacto. Evita enviar nombres de clientes, teléfonos, croquis o conversaciones a PostHog.
- En Search Console prioriza indexación de las tres URL canónicas, clics, impresiones, CTR y posición media por consulta y página. Compara periodos equivalentes.

## Antes de publicar

1. Confirma con el negocio cualquier cambio de identidad, NAP, cobertura, precios, horarios, garantías o condiciones de renta. Mantén privado el repositorio. Conserva fuera del sitio la documentación interna, las credenciales y los registros de clientes.
2. Conserva la paleta madera, arena y verde, el logotipo y las fotos reales. Identifica las imágenes ilustrativas. Usa textos alternativos descriptivos, dimensiones de imagen y foco visible.
3. Sirve el sitio localmente con `python3 -m http.server 8000`. Revisa inicio y ambas páginas de servicio en móvil, navegación por teclado, un H1 por página, fotos, enlaces al mapa, llamada y mensaje prellenado.
4. Comprueba títulos, canonical, JSON-LD, sitemap y enlaces internos. El marcado debe corresponder al contenido visible. Evita inventar productos individuales, precios, valoraciones o existencias para obtener resultados enriquecidos.
5. Si cambia la medición, verifica un único evento por acción y sus propiedades. Documenta los cambios funcionales en README y el estado en SPEC. Haz commits delimitados con un resumen y las comprobaciones realizadas.
