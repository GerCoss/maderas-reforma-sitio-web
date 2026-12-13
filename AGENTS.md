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
- En triplay el corte puede ir en cualquier dirección. En tablas de pino, el corte a lo largo no tiene costo adicional; solo el corte transversal se cobra aparte.
- Según el material, se manejan fracciones de ½, ¼, ⅛, ¹⁄₁₆ y ¹⁄₃₂ de hoja. La disponibilidad depende del material y la existencia; no se manejan fracciones de melamina de color.
- Se puede cortar material externo (hojas o tablas nuevas que el cliente trae). El costo de corte para material externo varía según el material y está sujeto a cambios; preguntar al cotizar.
- La renta incluye tabla, tarima y triplay. La tabla de renta se ofrece sin clase, en anchos de 15, 20, 25 y 30 cm y largos de 60 a 250 cm en incrementos de 10 cm. Se aceptan preferencias de tamaño. El croquis es la referencia para medidas, distribución y cantidades. Renta mínima de 20 días y entrega de un día para otro sujeta a disponibilidad, con fecha por confirmar.
- Desde inicio se accede a `renta-de-cimbra-en-iztapalapa.html#cotizar`. El formulario requiere superficie aproximada, colonia o ubicación y material. Preferencias de tamaño, altura del puntal, fecha y duración son opcionales. Si se indica duración, debe ser entera y de al menos 20 días. WhatsApp abre un borrador editable y el cliente adjunta el croquis y envía el mensaje manualmente. El sitio no guarda los campos. Para esta acción PostHog recibe un solo `contacto_clic` con canal `whatsapp` y servicio `cimbra`, sin valores del formulario.

## Comunicación local

Escribe en español de México, de tú y con vocabulario de mostrador. Asigna una intención a cada página: «Maderería en Iztapalapa» para inicio, «Renta de cimbra en Iztapalapa» para cimbra y «Cortes de melamina, MDF y triplay con escuadradora» para cortes. Describe materiales donde ayuden a elegir. Conserva el título de inicio acordado, «Maderería en Iztapalapa | Maderas Reforma».

Mantén nombre, domicilio, teléfonos y horarios confirmados consistentes en el sitio, el mapa y los datos estructurados. Usa los campos de contacto de Maps para el teléfono y la web. En reseñas, agradece con naturalidad y responde a lo que la persona comentó. Invita a compartir opiniones sinceras mediante el QR, sin condicionar cortes gratis, días de renta u otros beneficios a una reseña. El WiFi para clientes se llama MaderasReforma y está disponible sin contraseña.

## Tecnología y medición

- Repositorio privado GerCoss/maderas-reforma-sitio-web. Sitio estático HTML en español de México, CSS local y JavaScript de medición en contactos.js. Vercel sirve el sitio desde la raíz. Conserva las rutas de servicios, los archivos de verificación, robots.txt y sitemap.xml.
- PostHog, proyecto 710940. El embudo web parte de `$pageview` y llega a `contacto_clic`. Distingue los canales `whatsapp`, `llamada` y `como_llegar` y los servicios `general`, `tablas`, `hojas`, `cortes` y `cimbra`. Conserva la página de origen. Separa pruebas de actividad comercial.
- El registro comercial comienza cuando el negocio recibe una solicitud. Después puede registrar cotización y venta o renta. Un toque en un enlace solo acredita intención de contacto. Evita enviar nombres de clientes, teléfonos, croquis o conversaciones a PostHog.
- En Search Console prioriza indexación de las tres URL canónicas, clics, impresiones, CTR y posición media por consulta y página. Compara periodos equivalentes.

## Flujo local para Hermes y OpenCode

Trabaja directamente en `main` para los cambios solicitados en este repositorio. Con un árbol de trabajo limpio, ejecuta `git switch main` y `git pull --ff-only origin main`. Revisa el diff, aplica las comprobaciones pertinentes, crea el commit y súbelo con `git push origin main`. Si el remoto avanza, incorpora sus cambios antes de reintentar el push. Las ramas y los pull requests son opcionales. Para publicar en Google Maps, presenta primero el texto o los campos exactos y espera la confirmación expresa del responsable.

### Fuentes y acceso local

| Fuente | Conector previsto | Comprobación de acceso de solo lectura |
| --- | --- | --- |
| GitHub | MCP de GitHub | Leer este archivo en la rama solicitada del repositorio privado. |
| Google Search Console | MCP con acceso a Search Console | Listar la propiedad de maderasreforma.com.mx y consultar clics e impresiones de un periodo cerrado. |
| PostHog | MCP de PostHog | Consultar eventos existentes del proyecto 710940 y sus propiedades. |
| Maps | MCP con acceso al Perfil de Negocio de Google | Leer la ficha administrada y contrastar dirección y teléfono. Una búsqueda pública solo comprueba lo que ve el cliente. |

La instalación, alias y permisos de estos conectores en Hermes y en OpenCode están [PENDIENTE DE CONFIRMAR] para cada agente. Registra agente, alias, fuente, alcance y fecha tras una lectura exitosa. Si falta acceso, usa una exportación fechada del responsable e identifica su procedencia. Guarda las credenciales en el entorno local, fuera de Git.

### Build y prueba local

El sitio se sirve directamente desde la raíz, sin compilación. Inicia `python3 -m http.server 8000` desde el repositorio. En otra terminal ejecuta:

```sh
for ruta in / /cortes-de-melamina-y-mdf.html /renta-de-cimbra-en-iztapalapa.html /sitemap.xml /robots.txt; do
  curl -fsS -o /dev/null "http://localhost:8000$ruta" || exit 1
done
git diff --check
```

En cada página comprueba que WhatsApp abre el destinatario y el texto correctos, llamada abre el marcador con el fijo y las indicaciones llevan al negocio. En cimbra contrasta el mensaje con los datos ingresados. Antes de integrar cambios de SEO o medición, aplica también las comprobaciones siguientes.

## Antes de publicar

1. Confirma con el negocio cualquier cambio de identidad, NAP, cobertura, precios, horarios, garantías o condiciones de renta. Mantén privado el repositorio. Conserva fuera del sitio la documentación interna, las credenciales y los registros de clientes.
2. Conserva la paleta madera, arena y verde, el logotipo y las fotos reales. Identifica las imágenes ilustrativas. Usa textos alternativos descriptivos, dimensiones de imagen y foco visible.
3. Sirve el sitio localmente con `python3 -m http.server 8000`. Revisa inicio y ambas páginas de servicio en móvil, navegación por teclado, un H1 por página, fotos, enlaces al mapa, llamada y mensaje prellenado.
4. Comprueba títulos, canonical, JSON-LD, sitemap y enlaces internos. El marcado debe corresponder al contenido visible. Evita inventar productos individuales, precios, valoraciones o existencias para obtener resultados enriquecidos.
5. Si cambia la medición, verifica un único evento por acción y sus propiedades. Documenta los cambios funcionales en README y el estado en SPEC. Haz commits delimitados con un resumen y las comprobaciones realizadas.
