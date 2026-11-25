// Medición anónima del sitio público de Maderas Reforma.
(() => {
  if (location.hostname !== 'www.maderasreforma.com.mx') return;

  const pagina = document.body.dataset.pagina;
  let visitante = crypto.randomUUID();
  try {
    visitante = sessionStorage.getItem('mr-visita') || visitante;
    sessionStorage.setItem('mr-visita', visitante);
  } catch {
    // Si el navegador restringe el almacenamiento, el identificador dura una página.
  }

  function registrar(evento, propiedades) {
    const datos = {
      api_key: 'phc_rYjQbBLmJxQdS35Dx3KtCueYiSAnTegEqzosCQESQVh2',
      event: evento,
      distinct_id: visitante,
      properties: {
        $process_person_profile: false,
        $ip: null,
        $current_url: location.origin + location.pathname,
        $pathname: location.pathname,
        $host: location.hostname,
        pagina,
        ...propiedades
      }
    };
    fetch('https://us.i.posthog.com/i/v0/e/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos),
      keepalive: true,
      credentials: 'omit',
      referrerPolicy: 'no-referrer'
    }).catch(() => {});
  }

  registrar('$pageview', {});
  document.addEventListener('click', (evento) => {
    const enlace = evento.target.closest('a[data-contacto]');
    if (enlace) {
      registrar('contacto_clic', {
        canal: enlace.dataset.contacto,
        servicio: enlace.dataset.servicio
      });
    }
  });
})();
