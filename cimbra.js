(() => {
  const form = document.querySelector('#solicitud-cimbra');
  const enlace = document.querySelector('#whatsapp-cimbra');
  const destino = enlace.href;
  const ubicacion = form.elements.ubicacion;

  ubicacion.addEventListener('input', () => ubicacion.setCustomValidity(''));
  form.addEventListener('submit', (evento) => {
    evento.preventDefault();
    if (!ubicacion.value.trim()) {
      ubicacion.setCustomValidity('Escribe la colonia o ubicación de la obra.');
      ubicacion.reportValidity();
      return;
    }

    const campos = form.elements;
    const mensaje = [
      'Hola, quiero cotizar la renta de cimbra.',
      'Superficie aproximada: ' + campos.superficie.value + ' m²',
      'Ubicación de la obra: ' + ubicacion.value.trim(),
      'Material: ' + campos.material.value
    ];
    if (campos.medidas.value.trim()) mensaje.push('Preferencias de tamaño: ' + campos.medidas.value.trim());
    if (campos.altura.value) mensaje.push('Altura del puntal: ' + campos.altura.value + ' m');
    if (campos.fecha.value) mensaje.push('Fecha solicitada: ' + campos.fecha.value);
    if (campos.duracion.value) mensaje.push('Duración estimada: ' + campos.duracion.value + ' días');
    mensaje.push('Adjuntaré el croquis en este chat. ¿Me pueden confirmar la cotización y disponibilidad?');

    const url = new URL(destino);
    url.searchParams.set('text', mensaje.join('\n'));
    enlace.href = url.href;
    enlace.click();
    enlace.href = destino;
  });

  enlace.hidden = true;
  form.hidden = false;
})();
