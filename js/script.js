document.addEventListener("DOMContentLoaded", () => {
  ejecutarSeguro(configurarTema);
  ejecutarSeguro(configurarPestanasYBuscadorInicio);
  ejecutarSeguro(configurarFiltroDepartamentos);
  ejecutarSeguro(configurarModalDepartamentos);
  ejecutarSeguro(configurarGuiaPorDepartamento);
  ejecutarSeguro(configurarChecklistEquipaje);
  ejecutarSeguro(configurarFormularioContacto);
});

function ejecutarSeguro(fn) {
  try {
    fn();
  } catch (error) {
    console.error("Error en módulo:", fn.name, error);
  }
}

function configurarTema() {
  const botonTema = document.getElementById("btnTema");
  const temaGuardado = localStorage.getItem("temaBolivIARutas");

  if (temaGuardado === "oscuro") {
    document.body.classList.add("tema-oscuro");
  } else {
    document.body.classList.remove("tema-oscuro");
  }

  if (botonTema) {
    botonTema.textContent = document.body.classList.contains("tema-oscuro")
      ? "Modo claro"
      : "Modo oscuro";

    botonTema.addEventListener("click", () => {
      document.body.classList.toggle("tema-oscuro");
      const esOscuro = document.body.classList.contains("tema-oscuro");
      localStorage.setItem("temaBolivIARutas", esOscuro ? "oscuro" : "claro");
      botonTema.textContent = esOscuro ? "Modo claro" : "Modo oscuro";
    });
  }
}

function configurarPestanasYBuscadorInicio() {
  const pestanas = document.querySelectorAll(".pestana-modo");
  const panelFicha = document.getElementById("panelFichaDepto");
  const panelTraslado = document.getElementById("panelCompararTraslado");
  const formFicha = document.getElementById("formFichaDepto");
  const formTraslado = document.getElementById("formCompararTraslado");
  const resultadoFicha = document.getElementById("resultadoFichaDepto");
  const resultadoTraslado = document.getElementById("resultadoTraslado");

  if (!panelFicha || !panelTraslado) return;

  const infoDepartamentos = {
    "La Paz": {
      altitud: "3.640 m s. n. m. (ciudad) · hasta 4.000+ m en altiplano y 1.200 m en Yungas",
      clima: "Frío y seco en altura (6 °C a 17 °C); templado-húmedo en los Yungas",
      zona: "Altiplano, Cordillera Real y Yungas",
      mejorEpoca: "Mayo a octubre (estación seca y cielos despejados)"
    },
    "Cochabamba": {
      altitud: "2.558 m s. n. m. (valle central)",
      clima: "Templado agradable gran parte del año (12 °C a 26 °C)",
      zona: "Valles interandinos y Trópico",
      mejorEpoca: "Todo el año, especialmente abril a noviembre"
    },
    "Santa Cruz": {
      altitud: "416 m s. n. m. (llanos orientales)",
      clima: "Cálido tropical (21 °C a 33 °C), con surazos frescos ocasionales",
      zona: "Llanos orientales, Chiquitanía y Pantanal",
      mejorEpoca: "Mayo a octubre (menos lluvias para rutas naturales)"
    },
    "Oruro": {
      altitud: "3.735 m s. n. m.",
      clima: "Frío y seco de alta montaña (2 °C a 16 °C)",
      zona: "Altiplano central",
      mejorEpoca: "Febrero (Carnaval) y mayo a octubre"
    },
    "Potosí": {
      altitud: "4.090 m s. n. m. (ciudad) · 3.656 m en el Salar de Uyuni",
      clima: "Frío seco con fuerte amplitud térmica (-2 °C a 15 °C)",
      zona: "Altiplano sur y salares",
      mejorEpoca: "Abril a noviembre (seco) o enero-marzo (efecto espejo en Uyuni)"
    },
    "Chuquisaca": {
      altitud: "2.790 m s. n. m. (Sucre)",
      clima: "Templado seco y soleado (10 °C a 23 °C)",
      zona: "Valles y transición al Chaco",
      mejorEpoca: "Abril a octubre"
    },
    "Tarija": {
      altitud: "1.854 m s. n. m.",
      clima: "Templado cálido (14 °C a 27 °C)",
      zona: "Valles del sur y Chaco tarijeño",
      mejorEpoca: "Septiembre a abril"
    },
    "Beni": {
      altitud: "155 m s. n. m. (Trinidad)",
      clima: "Cálido húmedo tropical (23 °C a 34 °C)",
      zona: "Sabanas y Amazonía",
      mejorEpoca: "Junio a octubre (época seca)"
    },
    "Pando": {
      altitud: "280 m s. n. m. (Cobija)",
      clima: "Tropical húmedo amazónico (24 °C a 33 °C)",
      zona: "Amazonía norte",
      mejorEpoca: "Junio a septiembre"
    }
  };

  const coordenadasDepto = {
    "La Paz": { lat: -16.5, lon: -68.15, aeropuertoRegular: true },
    "Cochabamba": { lat: -17.39, lon: -66.16, aeropuertoRegular: true },
    "Santa Cruz": { lat: -17.78, lon: -63.18, aeropuertoRegular: true },
    "Oruro": { lat: -17.98, lon: -67.15, aeropuertoRegular: false },
    "Potosí": { lat: -19.58, lon: -65.75, aeropuertoRegular: false },
    "Chuquisaca": { lat: -19.04, lon: -65.26, aeropuertoRegular: true },
    "Tarija": { lat: -21.53, lon: -64.73, aeropuertoRegular: true },
    "Beni": { lat: -14.83, lon: -64.9, aeropuertoRegular: true },
    "Pando": { lat: -11.02, lon: -68.76, aeropuertoRegular: true }
  };

  const rutasVerificadas = {
    "La Paz|Potosí": {
      bus: "~8 a 9 horas en bus/flota (según tráfico y paradas)",
      avion: "Sin vuelo comercial regular directo a Potosí capital; se suele evaluar traslado terrestre o aeropuertos cercanos."
    },
    "Potosí|Cochabamba": {
      bus: "~11 horas en bus/flota (según ruta y condiciones del camino)",
      avion: "Sin vuelo comercial regular directo desde Potosí capital; traslado habitual por carretera."
    },
    "La Paz|Oruro": {
      bus: "~3 a 3.5 horas por carretera",
      avion: "Sin vuelo comercial regular directo; se realiza habitualmente por vía terrestre."
    },
    "La Paz|Cochabamba": {
      bus: "~7 a 8 horas por carretera",
      avion: "~45 a 55 min de vuelo (sujeto a itinerario de aerolínea)"
    },
    "La Paz|Santa Cruz": {
      bus: "~18 a 20 horas por carretera",
      avion: "~1 hora a 1 hora 15 min de vuelo"
    },
    "La Paz|Chuquisaca": {
      bus: "~12 a 14 horas por carretera",
      avion: "~55 a 65 min de vuelo hacia Sucre"
    },
    "La Paz|Tarija": {
      bus: "~18 a 20 horas por carretera",
      avion: "~1 hora 15 min a 1 hora 30 min de vuelo"
    },
    "La Paz|Beni": {
      bus: "~12 a 15 horas (según ruta y temporada)",
      avion: "~55 a 65 min de vuelo hacia Trinidad"
    },
    "La Paz|Pando": {
      bus: "Trayecto largo por carretera/tramos regionales (sujeto a estado de vías)",
      avion: "~1 hora 30 min a 1 hora 45 min de vuelo hacia Cobija"
    },
    "Cochabamba|Santa Cruz": {
      bus: "~9 a 11 horas por carretera",
      avion: "~50 a 60 min de vuelo"
    },
    "Oruro|Potosí": {
      bus: "~5 a 6 horas por carretera",
      avion: "Sin ruta aérea comercial regular entre ambos departamentos; traslado por carretera."
    }
  };

  function mostrarFichaDepartamento(nombre) {
    const dato = infoDepartamentos[nombre];
    if (!dato || !resultadoFicha) return;

    resultadoFicha.innerHTML = `
      <div class="tarjeta-portal p-3">
        <div class="d-flex flex-wrap justify-content-between align-items-center mb-2 gap-2">
          <h3 class="h5 fw-bold mb-0">${nombre}</h3>
          <span class="badge-oferta">${dato.zona}</span>
        </div>
        <ul class="list-unstyled small mb-0">
          <li class="mb-1"><strong>Altitud de referencia:</strong> ${dato.altitud}</li>
          <li class="mb-1"><strong>Clima habitual:</strong> ${dato.clima}</li>
          <li><strong>Temporada sugerida:</strong> ${dato.mejorEpoca}</li>
        </ul>
      </div>
    `;
  }

  function calcularDistanciaKm(a, b) {
    const R = 6371;
    const dLat = ((b.lat - a.lat) * Math.PI) / 180;
    const dLon = ((b.lon - a.lon) * Math.PI) / 180;
    const lat1 = (a.lat * Math.PI) / 180;
    const lat2 = (b.lat * Math.PI) / 180;
    const h =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return Math.round(2 * R * Math.asin(Math.sqrt(h)));
  }

  function obtenerInfoRuta(origen, destino) {
    const claveDirecta = `${origen}|${destino}`;
    const claveInversa = `${destino}|${origen}`;

    if (rutasVerificadas[claveDirecta]) {
      return { ...rutasVerificadas[claveDirecta], estimada: false };
    }
    if (rutasVerificadas[claveInversa]) {
      return { ...rutasVerificadas[claveInversa], estimada: false };
    }

    const p1 = coordenadasDepto[origen];
    const p2 = coordenadasDepto[destino];
    const kmDirecto = calcularDistanciaKm(p1, p2);
    const kmVial = Math.round(kmDirecto * 1.35);
    const horasBus = Math.max(2, Math.round(kmVial / 52));
    const minVuelo = Math.max(45, Math.round((kmDirecto / 650) * 60 + 25));

    const textoAvion =
      p1.aeropuertoRegular && p2.aeropuertoRegular
        ? `~${minVuelo} min (directo) o ~2–3 h con conexión según itinerario de aerolínea`
        : "Sin vuelo comercial regular directo en uno o ambos extremos; se evalúa vía terrestre o conexión cercana.";

    return {
      bus: `~${horasBus} horas estimadas por carretera (${kmVial} km aprox.)`,
      avion: textoAvion,
      estimada: true
    };
  }

  function mostrarComparacionTraslado(origen, destino) {
    if (!resultadoTraslado) return;

    if (origen === destino) {
      resultadoTraslado.innerHTML = `
        <div class="alert alert-warning mb-0 small">
          Selecciona dos departamentos distintos para comparar tiempos de traslado.
        </div>
      `;
      return;
    }

    const ruta = obtenerInfoRuta(origen, destino);
    const involucraSinAeropuerto =
      !coordenadasDepto[origen].aeropuertoRegular || !coordenadasDepto[destino].aeropuertoRegular;

    const notaAeropuerto = involucraSinAeropuerto
      ? `<p class="small texto-suave mt-2 mb-0"><strong>Aclaración:</strong> Ni Potosí (ciudad) ni Oruro operan con vuelos comerciales regulares; el traslado habitual entre esos puntos es terrestre.</p>`
      : `<p class="small texto-suave mt-2 mb-0"><strong>Nota:</strong> ${ruta.estimada ? "Estimación orientativa por distancia y relieve." : "Referencia de ruta conocida."} Los tiempos reales varían por clima, estado vial y horarios.</p>`;

    resultadoTraslado.innerHTML = `
      <div class="tarjeta-portal p-3">
        <div class="d-flex flex-wrap justify-content-between align-items-center mb-2 gap-2">
          <h3 class="h6 fw-bold mb-0">Traslado: ${origen} → ${destino}</h3>
          <span class="badge-oferta">${ruta.estimada ? "Estimación orientativa" : "Ruta de referencia"}</span>
        </div>
        <div class="row g-2 small">
          <div class="col-md-6">
            <div class="p-2 rounded border">
              <strong>En avión:</strong><br>
              <span class="texto-suave">${ruta.avion}</span>
            </div>
          </div>
          <div class="col-md-6">
            <div class="p-2 rounded border">
              <strong>Por carretera (bus / flota):</strong><br>
              <span class="texto-suave">${ruta.bus}</span>
            </div>
          </div>
        </div>
        ${notaAeropuerto}
      </div>
    `;
  }

  pestanas.forEach((pestana) => {
    pestana.addEventListener("click", () => {
      pestanas.forEach((p) => p.classList.remove("active"));
      pestana.classList.add("active");

      const objetivo = pestana.dataset.panel;
      panelFicha.classList.toggle("d-none", objetivo !== "panelFichaDepto");
      panelTraslado.classList.toggle("d-none", objetivo !== "panelCompararTraslado");
    });
  });

  if (formFicha) {
    formFicha.addEventListener("submit", (e) => {
      e.preventDefault();
      mostrarFichaDepartamento(document.getElementById("selectDeptoInfo").value);
    });
    mostrarFichaDepartamento(document.getElementById("selectDeptoInfo").value);
  }

  if (formTraslado) {
    formTraslado.addEventListener("submit", (e) => {
      e.preventDefault();
      mostrarComparacionTraslado(
        document.getElementById("origenTraslado").value,
        document.getElementById("destinoTraslado").value
      );
    });
    mostrarComparacionTraslado(
      document.getElementById("origenTraslado").value,
      document.getElementById("destinoTraslado").value
    );
  }
}

function configurarFiltroDepartamentos() {
  const botonesZona = document.querySelectorAll(".btn-filtro-zona");
  const buscador = document.getElementById("buscadorCatalogo");
  const tarjetas = document.querySelectorAll(".tarjeta-depto-item");
  const mensajeVacio = document.getElementById("mensajeSinResultados");

  if (!tarjetas.length) return;

  let zonaActiva = "todos";

  function normalizarTexto(texto) {
    return (texto || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  function aplicarFiltros() {
    const termino = normalizarTexto(buscador ? buscador.value : "");
    let visibles = 0;

    tarjetas.forEach((tarjeta) => {
      const zonaTarjeta = tarjeta.dataset.zona || "";
      const textoTarjeta = normalizarTexto(
        `${tarjeta.dataset.nombre || ""} ${tarjeta.textContent || ""}`
      );

      const coincideZona = zonaActiva === "todos" || zonaTarjeta === zonaActiva;
      const coincideTexto = !termino || textoTarjeta.includes(termino);

      if (coincideZona && coincideTexto) {
        tarjeta.classList.remove("d-none");
        visibles++;
      } else {
        tarjeta.classList.add("d-none");
      }
    });

    if (mensajeVacio) {
      mensajeVacio.classList.toggle("d-none", visibles > 0);
    }
  }

  botonesZona.forEach((boton) => {
    boton.addEventListener("click", () => {
      zonaActiva = boton.dataset.zona || "todos";

      botonesZona.forEach((b) => {
        b.classList.remove("active", "btn-accion-viaje");
        b.classList.add("btn-outline-secondary");
      });

      boton.classList.add("active", "btn-accion-viaje");
      boton.classList.remove("btn-outline-secondary");

      aplicarFiltros();
    });
  });

  if (buscador) {
    buscador.addEventListener("input", aplicarFiltros);
  }
}

function configurarModalDepartamentos() {
  const modalElemento = document.getElementById("modalDepartamento");
  if (!modalElemento) return;

  function crearHTMLCarrusel(idCarrusel, diapositivas) {
    if (!diapositivas || diapositivas.length === 0) return "";

    const indicadores = diapositivas
      .map(
        (_, i) => `
        <button type="button" data-bs-target="#${idCarrusel}" data-bs-slide-to="${i}"
          class="${i === 0 ? "active" : ""}" ${i === 0 ? 'aria-current="true"' : ""}
          aria-label="Diapositiva ${i + 1}"></button>
      `
      )
      .join("");

    const items = diapositivas
      .map(
        (slide, i) => `
        <div class="carousel-item ${i === 0 ? "active" : ""}">
          <img src="${slide.img}"
               onerror="this.onerror=null;this.src='${slide.fallback || "img/galeria-1.jpg"}';"
               class="d-block w-100 rounded-3"
               style="height: 230px; object-fit: cover;"
               alt="${slide.titulo}">
          <div class="carousel-caption d-block rounded-3 px-3 py-2" style="background: rgba(11, 18, 32, 0.72); bottom: 0.75rem; left: 0.75rem; right: 0.75rem;">
            <h4 class="h6 fw-bold text-white mb-0">${slide.titulo}</h4>
            <p class="small text-white-50 mb-0">${slide.subtitulo}</p>
          </div>
        </div>
      `
      )
      .join("");

    return `
      <div id="${idCarrusel}" class="carousel slide rounded-3 overflow-hidden border" data-bs-ride="carousel">
        <div class="carousel-indicators mb-1">${indicadores}</div>
        <div class="carousel-inner">${items}</div>
        <button class="carousel-control-prev" type="button" data-bs-target="#${idCarrusel}" data-bs-slide="prev">
          <span class="carousel-control-prev-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Anterior</span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#${idCarrusel}" data-bs-slide="next">
          <span class="carousel-control-next-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Siguiente</span>
        </button>
      </div>
    `;
  }

  const guiaDetallada = {
    "La Paz": {
      zona: "Altiplano, Cordillera Real y Yungas",
      resumen: "Departamento de marcado contraste altitudinal: desde los 3.640 m de la hoyada paceña y el Lago Titicaca hasta los valles subtropicales de los Yungas.",
      fotosLugares: [
        { img: "img/titicaca1.jpg", fallback: "img/galeria-1.jpg", titulo: "Lago Titicaca e Isla del Sol", subtitulo: "Navegación en altura y senderos prehispánicos" },
        { img: "img/valleluna.webp", fallback: "img/galeria-1.jpg", titulo: "Valle de la Luna y Teleféricos", subtitulo: "Formaciones arcillosas y miradores urbanos" },
        { img: "img/losyungas.jpg", fallback: "img/galeria-2.jpg", titulo: "Coroico y los Yungas", subtitulo: "Vegetación subtropical, cascadas y cafetales" }
      ],
      fotosFestividades: [
        { img: "img/granpoder.jpg", fallback: "img/galeria-4.jpg", titulo: "Fiesta del Señor Jesús del Gran Poder", subtitulo: "Entrada folclórica con fraternidades y bandas" },
        { img: "img/alasitas2.avif", fallback: "img/galeria-4.jpg", titulo: "Feria de la Alasita (24 de enero)", subtitulo: "Tradición del Ekeko y miniaturas artesanales" }
      ],
      lugares: [
        {
          nombre: "Lago Titicaca e Isla del Sol",
          detalle: "El lago navegable más alto del mundo. Desde Copacabana se accede en lancha a la Isla del Sol para recorrer senderos prehispánicos, miradores y terrazas agrícolas."
        },
        {
          nombre: "Valle de la Luna y Miradores Urbanos",
          detalle: "Formaciones arcillosas erosionadas al sur de la ciudad, ideales para combinar con recorridos panorámicos en la red de teleféricos."
        },
        {
          nombre: "Coroico y los Yungas",
          detalle: "Zona de vegetación húmeda, cafetales, cascadas y clima templado-cálido a pocas horas de descenso desde la cordillera."
        }
      ],
      festividades: [
        {
          nombre: "Fiesta del Señor Jesús del Gran Poder (mayo/junio)",
          detalle: "Entrada folclórica urbana con decenas de fraternidades de morenada, caporales, kullawada y bandas que recorren el centro de La Paz."
        },
        {
          nombre: "Feria de la Alasita (24 de enero)",
          detalle: "Tradición dedicada al Ekeko y a las miniaturas artesanales que simbolizan deseos y proyectos para el año."
        }
      ]
    },
    "Cochabamba": {
      zona: "Valles Interandinos y Trópico",
      resumen: "Ubicado en el centro del país, combina valles de clima templado con zonas húmedas hacia el Chapare y riqueza gastronómica.",
      fotosLugares: [
        { img: "img/cristo2.webp", fallback: "img/galeria-2.jpg", titulo: "Cristo de la Concordia", subtitulo: "Mirador panorámico sobre el valle cochabambino" },
        { img: "img/incallajta.jpg", fallback: "img/galeria-2.jpg", titulo: "Ciudadela de Incallajta", subtitulo: "Sitio arqueológico incaico en Pocona" },
        { img: "img/tropico.jpg", fallback: "img/galeria-3.jpg", titulo: "Parque Tunari y Trópico", subtitulo: "Desde lagunas de montaña hasta ríos tropicales" }
      ],
      fotosFestividades: [
        { img: "img/urkupiña2.jpg", fallback: "img/galeria-4.jpg", titulo: "Festividad de la Virgen de Urkupiña", subtitulo: "Celebración folclórica y peregrinación en Quillacollo" },
        { img: "img/carnavalCBBA.jpg", fallback: "img/galeria-4.jpg", titulo: "Feria del Puchero y Carnaval Valluno", subtitulo: "Gastronomía, coplas y tradiciones regionales" }
      ],
      lugares: [
        {
          nombre: "Cristo de la Concordia y Cerro San Pedro",
          detalle: "Mirador emblemático de la ciudad con vista panorámica de todo el valle cochabambino, accesible por teleférico o gradas."
        },
        {
          nombre: "Ciudadela Arqueológica de Incallajta",
          detalle: "Importante complejo arquitectónico incaico en Pocona, rodeado de quebradas, cascadas y senderos."
        },
        {
          nombre: "Parque Nacional Tunari y Villa Tunari",
          detalle: "Desde lagunas de montaña en la cordillera del Tunari hasta ríos y parques ecoturísticos en el Trópico."
        }
      ],
      festividades: [
        {
          nombre: "Festividad de la Virgen de Urkupiña (agosto, Quillacollo)",
          detalle: "Una de las celebraciones religiosas y folclóricas más convocantes del país, con entrada autóctona, folclórica y peregrinación al Calvario."
        },
        {
          nombre: "Feria del Puchero y Tradiciones de Carnaval",
          detalle: "Encuentro gastronómico y cultural que acompaña el carnaval valluno con coplas y platos tradicionales."
        }
      ]
    },
    "Santa Cruz": {
      zona: "Llanos Orientales, Chiquitanía y Pantanal",
      resumen: "El departamento más extenso de Bolivia, destacado por su clima cálido, biodiversidad y patrimonio misional vivo.",
      fotosLugares: [
        { img: "img/chiquitania1.jpg", fallback: "img/galeria-4.jpg", titulo: "Misiones Jesuíticas de la Chiquitanía", subtitulo: "Templos barrocos mestizos Patrimonio de la Humanidad" },
        { img: "img/samaipata1.avif", fallback: "img/galeria-2.jpg", titulo: "Fuerte de Samaipata", subtitulo: "Roca tallada ceremonial y bosques nublados" },
        { img: "img/amboro.jpg", fallback: "img/galeria-3.jpg", titulo: "Parque Nacional Amboró", subtitulo: "Biodiversidad, senderos y observación de aves" }
      ],
      fotosFestividades: [
        { img: "img/carnavalSC.jpg", fallback: "img/galeria-4.jpg", titulo: "Carnaval Cruceño", subtitulo: "Corso de comparsas, carros alegóricos y música" },
        { img: "img/festival1.webp", fallback: "img/galeria-4.jpg", titulo: "Festival de Música Barroca", subtitulo: "Conciertos en los templos históricos chiquitanos" }
      ],
      lugares: [
        {
          nombre: "Misiones Jesuíticas de la Chiquitanía",
          detalle: "Conjunto de templos barrocos mestizos declarados Patrimonio de la Humanidad en localidades como San Javier, Concepción y San José de Chiquitos."
        },
        {
          nombre: "Fuerte de Samaipata",
          detalle: "Sitio arqueológico ceremonial tallado en roca en las estribaciones andinas, rodeado de bosques nublados y cascadas."
        },
        {
          nombre: "Parque Nacional Amboró",
          detalle: "Área protegida donde confluyen ecosistemas amazónicos, chaqueños y andinos con gran variedad de aves y senderos."
        }
      ],
      festividades: [
        {
          nombre: "Carnaval Cruceño (febrero/marzo)",
          detalle: "Celebración con el Corso de comparsas, carros alegóricos, música regional y fiestas en las calles del centro."
        },
        {
          nombre: "Festival Internacional de Música Renacentista y Barroca Americana",
          detalle: "Evento bienal en los templos chiquitanos con conciertos de archivos musicales misionales."
        }
      ]
    },
    "Oruro": {
      zona: "Altiplano Central",
      resumen: "Tierra minera y folclórica del altiplano, con paisajes volcánicos de gran altitud y tradiciones ancestrales.",
      fotosLugares: [
        { img: "img/sajama2.jpg", fallback: "img/galeria-1.jpg", titulo: "Parque Nacional Sajama", subtitulo: "Nevado Sajama, géiseres y bosques de queñua" },
        { img: "img/santuario2.webp", fallback: "img/galeria-4.jpg", titulo: "Santuario del Socavón", subtitulo: "Templo histórico y Museo Minero" }
      ],
      fotosFestividades: [
        { img: "img/carnavalOR1.jpg", fallback: "img/galeria-4.jpg", titulo: "Carnaval de Oruro", subtitulo: "Patrimonio de la Humanidad · Diablada, Morenada y Tinkus" },
        { img: "img/anata1.jpg", fallback: "img/galeria-1.jpg", titulo: "Anata Andino", subtitulo: "Música y danzas originarias de comunidades rurales" }
      ],
      lugares: [
        {
          nombre: "Parque Nacional Sajama",
          detalle: "Alberga el nevado más alto de Bolivia (6.542 m), bosques de queñua de altura, géiseres y aguas termales."
        },
        {
          nombre: "Santuario de la Virgen del Socavón",
          detalle: "Templo histórico y punto culminante de la peregrinación folclórica, junto al Museo Minero interior."
        },
        {
          nombre: "Aguas Termales de Obrajes y Capachos",
          detalle: "Balnearios naturales muy visitados para descansar frente al frío del altiplano."
        }
      ],
      festividades: [
        {
          nombre: "Carnaval de Oruro (febrero/marzo)",
          detalle: "Obra Maestra del Patrimonio Oral e Intangible de la Humanidad (UNESCO), famoso por la Diablada, Morenada, Tinkus y Tobas."
        },
        {
          nombre: "Anata Andino",
          detalle: "Celebración de agradecimiento agrícola previa al carnaval, con música y danzas originarias de comunidades rurales."
        }
      ]
    },
    "Potosí": {
      zona: "Altiplano Sur y Salares",
      resumen: "Combina arquitectura colonial vinculada a la historia de la plata con algunos de los paisajes naturales más sorprendentes de Sudamérica.",
      fotosLugares: [
        { img: "img/uyni1.jpg", fallback: "img/galeria-1.jpg", titulo: "Salar de Uyuni e Isla Incahuasi", subtitulo: "El desierto de sal continuo más grande del mundo" },
        { img: "img/casamoneda1.webp", fallback: "img/galeria-4.jpg", titulo: "Casa Nacional de la Moneda", subtitulo: "Patrimonio colonial junto al Cerro Rico" },
        { img: "img/eduardo1.jpg", fallback: "img/galeria-1.jpg", titulo: "Reserva Eduardo Avaroa", subtitulo: "Laguna Colorada, géiseres y flamencos altoandinos" }
      ],
      fotosFestividades: [
        { img: "img/chutillos1.webp", fallback: "img/galeria-4.jpg", titulo: "Festividad de Ch'utillos", subtitulo: "Entradas autóctonas y folclóricas en agosto" },
        { img: "img/macha1.avif", fallback: "img/galeria-4.jpg", titulo: "Tinku de Macha", subtitulo: "Encuentro ritual tradicional del norte potosino" }
      ],
      lugares: [
        {
          nombre: "Salar de Uyuni e Isla Incahuasi",
          detalle: "El desierto de sal continuo más grande del mundo, con cactus gigantes en Incahuasi y reflejos tipo espejo en época de lluvias."
        },
        {
          nombre: "Casa Nacional de la Moneda y Centro Histórico",
          detalle: "Museo fundamental de la época virreinal donde se acuñaron monedas para el mundo, junto a templos barrocos y el Cerro Rico."
        },
        {
          nombre: "Reserva Nacional Eduardo Avaroa",
          detalle: "Laguna Colorada, Laguna Verde, géiseres Sol de Mañana y desiertos de altura habitados por flamencos."
        }
      ],
      festividades: [
        {
          nombre: "Festividad de Ch'utillos (agosto)",
          detalle: "Celebración en honor a San Bartolomé con entradas autóctonas y folclóricas que reflejan la identidad potosina."
        },
        {
          nombre: "Tinku de Macha (mayo)",
          detalle: "Encuentro ritual tradicional en el norte de Potosí vinculado a las festividades de la Cruz."
        }
      ]
    },
    "Chuquisaca": {
      zona: "Valles y Transición al Chaco",
      resumen: "Cuna histórica de Bolivia con arquitectura republicana y colonial bien conservada en Sucre y culturas vivas en sus municipios.",
      fotosLugares: [
        { img: "img/sucre1.jpg", fallback: "img/galeria-4.jpg", titulo: "Centro Histórico de Sucre", subtitulo: "Ciudad Blanca y Casa de la Libertad" },
        { img: "img/sucre5.jpg", fallback: "img/galeria-2.jpg", titulo: "Parque Cretácico Cal Orck'o", subtitulo: "Farallón con miles de huellas de dinosaurios" }
      ],
      fotosFestividades: [
        { img: "img/sucre3.jpg", fallback: "img/galeria-4.jpg", titulo: "Pujllay y Ayarichi de Tarabuco", subtitulo: "Patrimonio Inmaterial de la Humanidad (UNESCO)" },
        { img: "img/sucre4.jpg", fallback: "img/galeria-4.jpg", titulo: "Festividad de la Virgen de Guadalupe", subtitulo: "Celebración patronal y entrada en Sucre" }
      ],
      lugares: [
        {
          nombre: "Centro Histórico de Sucre y Casa de la Libertad",
          detalle: "Ciudad Patrimonio Cultural de la Humanidad, con fachadas blancas, plazas, museos y el recinto donde se firmó el Acta de Independencia."
        },
        {
          nombre: "Parque Cretácico Cal Orck'o",
          detalle: "Farallón con miles de huellas fosilizadas de dinosaurios y museo paleontológico a pocos minutos de Sucre."
        },
        {
          nombre: "Tarabuco",
          detalle: "Localidad famosa por su mercado dominical y el arte textil de la cultura Yampara."
        }
      ],
      festividades: [
        {
          nombre: "Pujllay y Ayarichi de Tarabuco (marzo)",
          detalle: "Expresión cultural declarada Patrimonio Inmaterial por la UNESCO, con vestimenta tradicional, monteras y música ritual."
        },
        {
          nombre: "Festividad de la Virgen de Guadalupe (septiembre)",
          detalle: "Celebración patronal de Sucre con entrada folclórica y actividades culturales en toda la ciudad."
        }
      ]
    },
    "Tarija": {
      zona: "Valles del Sur y Chaco",
      resumen: "Departamento de clima templado, conocido por su hospitalidad, vitivinicultura de altura y tradiciones musicales.",
      fotosLugares: [
        { img: "img/tarija5.jpg", fallback: "img/galeria-2.jpg", titulo: "Ruta del Vino y el Singani", subtitulo: "Bodegas y viñedos en el Valle de la Concepción" },
        { img: "img/tarija2.jpg", fallback: "img/galeria-2.jpg", titulo: "Represa San Jacinto y Coimata", subtitulo: "Paisajes de valle, cascadas y gastronomía" }
      ],
      fotosFestividades: [
        { img: "img/tarija3.jpg", fallback: "img/galeria-4.jpg", titulo: "Fiesta Grande de San Roque", subtitulo: "Los promesantes Chunchos · Patrimonio UNESCO" },
        { img: "img/tarija6.jpg", fallback: "img/galeria-2.jpg", titulo: "Vendimia Chapaca", subtitulo: "Cosecha de la uva, cueca tarijeña y coplas" }
      ],
      lugares: [
        {
          nombre: "Ruta del Vino y el Singani (Valle de la Concepción)",
          detalle: "Recorridos por bodegas artesanales e industriales donde se producen vinos y singanis de altura."
        },
        {
          nombre: "Represa de San Jacinto y Cascadas de Coimata",
          detalle: "Espacios naturales cercanos a la capital ideales para paseos de día, gastronomía y contacto con el río."
        },
        {
          nombre: "Reserva Biológica Cordillera de Sama",
          detalle: "Lagunas altoandinas, caminos prehispánicos y dunas en la zona de Tajzara."
        }
      ],
      festividades: [
        {
          nombre: "Fiesta Grande de San Roque (agosto/septiembre)",
          detalle: "Patrimonio Cultural Inmaterial de la Humanidad (UNESCO), protagonizada por los promesantes 'Chunchos' con sus turbantes de plumas y cañas."
        },
        {
          nombre: "Vendimia Chapaca (marzo)",
          detalle: "Fiesta de la cosecha de la uva con muestras vitivinícolas, cueca tarijeña y coplas."
        }
      ]
    },
    "Beni": {
      zona: "Sabanas y Amazonía",
      resumen: "Territorio de grandes ríos, llanuras tropicales, biodiversidad amazónica y herencia cultural de las misiones de Moxos.",
      fotosLugares: [
        { img: "img/beni1.jpg", fallback: "img/galeria-3.jpg", titulo: "Rurrenabaque y Pampas del Yacuma", subtitulo: "Recorridos fluviales y fauna amazónica" },
        { img: "img/beni2.jpg", fallback: "img/galeria-3.jpg", titulo: "Laguna Suárez y Moxos", subtitulo: "Sabanas tropicales y herencia misional" }
      ],
      fotosFestividades: [
        { img: "img/beni3.webp", fallback: "img/galeria-4.jpg", titulo: "Ichapekene Piesta (San Ignacio de Moxos)", subtitulo: "Macheteros y patrimonio cultural beniano" },
        { img: "img/beni4.jpg", fallback: "img/galeria-4.jpg", titulo: "Chope Piesta Santísima Trinidad", subtitulo: "Danzas típicas, música y tradición llanera" }
      ],
      lugares: [
        {
          nombre: "Rurrenabaque y Pampas del Yacuma",
          detalle: "Puerta de entrada al ecoturismo amazónico para avistar delfines rosados, caimanes, capibaras y aves en recorridos fluviales."
        },
        {
          nombre: "Laguna Suárez (Trinidad)",
          detalle: "Laguna artificial prehispánica rodeada de vegetación, ideal para paseos en bote y observación de aves."
        },
        {
          nombre: "San Ignacio de Moxos",
          detalle: "Capital folclórica del Beni, reconocida por preservar música barroca misional y danzas ancestrales."
        }
      ],
      festividades: [
        {
          nombre: "Ichapekene Piesta (julio/agosto)",
          detalle: "Fiesta mayor de San Ignacio de Moxos declarada Patrimonio Inmaterial por la UNESCO, con los célebres Macheteros."
        },
        {
          nombre: "Chope Piesta Santísima Trinidad (mayo/junio)",
          detalle: "Celebración patronal de la capital beniana con danzas típicas, música y tradiciones llaneras."
        }
      ]
    },
    "Pando": {
      zona: "Amazonía Norte",
      resumen: "El departamento más joven de Bolivia, cubierto por bosque húmedo amazónico, ríos navegables y economía vinculada a la castaña.",
      fotosLugares: [
        { img: "img/pando1.webp", fallback: "img/galeria-3.jpg", titulo: "Reserva Amazónica Manuripi", subtitulo: "Selva tropical, castañales y fauna silvestre" },
        { img: "img/pando2.webp", fallback: "img/galeria-3.jpg", titulo: "Cobija y el Río Acre", subtitulo: "Paseos ribereños y paisajes amazónicos" }
      ],
      fotosFestividades: [
        { img: "img/pando3.webp", fallback: "img/galeria-4.jpg", titulo: "Aniversario de Pando (24 de septiembre)", subtitulo: "Actividades culturales y gastronomía amazónica" },
        { img: "img/pando4.webp", fallback: "img/galeria-3.jpg", titulo: "Feria de la Castaña", subtitulo: "Encuentro productivo y cultural de la Amazonía" }
      ],
      lugares: [
        {
          nombre: "Reserva Nacional de Vida Silvestre Amazónica Manuripi",
          detalle: "Extensa área protegida de selva tropical donde habitan nutrias gigantes, monos y árboles centenarios de castaña."
        },
        {
          nombre: "Cobija y el Río Acre",
          detalle: "Capital departamental fronteriza con comercio activo, paseos ribereños y conexión hacia comunidades amazónicas."
        },
        {
          nombre: "Lago Bay",
          detalle: "Cuerpo de agua amazónico dentro de la reserva Manuripi, destacado por su tranquilidad y fauna silvestre."
        }
      ],
      festividades: [
        {
          nombre: "Aniversario de Creación de Pando (24 de septiembre)",
          detalle: "Desfiles cívicos, actividades culturales y muestras gastronómicas amazónicas en Cobija."
        },
        {
          nombre: "Feria de la Castaña y Productos Amazónicos",
          detalle: "Encuentro productivo y cultural que celebra el fruto emblemático de los bosques pandinos."
        }
      ]
    }
  };

  modalElemento.addEventListener("show.bs.modal", (event) => {
    const boton = event.relatedTarget;
    if (!boton) return;

    const nombreDepto = boton.dataset.depto;
    const info = guiaDetallada[nombreDepto];

    document.getElementById("tituloModalDepto").textContent = nombreDepto || "Departamento";
    document.getElementById("modalZonaBadge").textContent = info ? info.zona : "Bolivia";
    document.getElementById("modalResumenGeneral").textContent = info ? info.resumen : "";

    const carruselLugares = document.getElementById("carruselLugaresContainer");
    const carruselFestividades = document.getElementById("carruselFestividadesContainer");
    const contenedorLugares = document.getElementById("listaLugaresModal");
    const contenedorFestividades = document.getElementById("listaFestividadesModal");

    if (carruselLugares) {
      carruselLugares.innerHTML = info ? crearHTMLCarrusel("carruselDeptoLugares", info.fotosLugares) : "";
    }

    if (carruselFestividades) {
      carruselFestividades.innerHTML = info ? crearHTMLCarrusel("carruselDeptoFestividades", info.fotosFestividades) : "";
    }

    if (info && contenedorLugares) {
      contenedorLugares.innerHTML = info.lugares
        .map(
          (lugar) => `
          <div class="p-3 rounded border">
            <h3 class="h6 fw-bold mb-1">${lugar.nombre}</h3>
            <p class="small texto-suave mb-0">${lugar.detalle}</p>
          </div>
        `
        )
        .join("");
    }

    if (info && contenedorFestividades) {
      contenedorFestividades.innerHTML = info.festividades
        .map(
          (fest) => `
          <div class="p-3 rounded border">
            <h3 class="h6 fw-bold mb-1">${fest.nombre}</h3>
            <p class="small texto-suave mb-0">${fest.detalle}</p>
          </div>
        `
        )
        .join("");
    }

    const primerTab = document.getElementById("tab-lugares");
    if (primerTab && window.bootstrap) {
      bootstrap.Tab.getOrCreateInstance(primerTab).show();
    }
  });
}

function configurarGuiaPorDepartamento() {
  const botones = document.querySelectorAll(".btn-guia-depto");
  const contenedor = document.getElementById("contenidoGuiaDepto");

  if (botones.length === 0 || !contenedor) return;

  const guiasPorDepto = {
    "La Paz": {
      region: "Altiplano, Cordillera Real y Yungas",
      recorridos: [
        "Dedica el primer día a recorridos urbanos moderados (miradores, teleféricos y casco histórico) antes de subir a zonas de mayor altitud o emprender caminatas largas, y organiza el Lago Titicaca o los Yungas según el tiempo disponible.",
        "Si tu viaje coincide con fechas festivas, vale la pena incluir celebraciones como la Fiesta del Gran Poder o la Alasita (revisando con antelación cortes de vías, horarios y puntos de observación)."
      ],
      llevar: [
        "Si vienes de un lugar de muy poca altura, lleva o consulta oxígeno portátil o de apoyo preventivo, además de mantener buena hidratación y evitar esfuerzos bruscos al llegar.",
        "Ropa en capas (abrigo cortaviento para la altura y ropa ligera si bajas a los Yungas), protector solar, lentes UV y calzado cómodo con buen agarre."
      ]
    },
    "Cochabamba": {
      region: "Valles Interandinos y Trópico",
      recorridos: [
        "Combina recorridos en la ciudad y el valle (Cristo de la Concordia, plazas y rutas gastronómicas) con paseos hacia Quillacollo, Tarata o Incallajta, o reserva un día aparte si bajas al Trópico.",
        "Considera vivir festividades emblemáticas del valle como la Virgen de Urkupiña o las ferias y tradiciones de carnaval según la época del año."
      ],
      llevar: [
        "Ropa cómoda para clima templado durante el día y una chaqueta ligera para la noche o mañanas frescas.",
        "Sombrero o gorra, protector solar, agua y ropa fresca adicional si visitas zonas del Trópico."
      ]
    },
    "Santa Cruz": {
      region: "Llanos Orientales, Chiquitanía y Valles Cruceños",
      recorridos: [
        "Organiza el itinerario según tu enfoque: circuitos por las Misiones Jesuíticas de la Chiquitanía, rutas históricas y naturales hacia Samaipata o espacios de naturaleza y parques protegidos.",
        "Si viajas en temporada de fiestas, ten en cuenta eventos como el Carnaval Cruceño o los encuentros culturales en localidades chiquitanas."
      ],
      llevar: [
        "Ropa ligera, fresca y transpirable (de algodón o secado rápido) y calzado cómodo, evitando caminatas largas en las horas de más calor.",
        "Repelente de insectos, protector solar, gorra, botella de agua e impermeable liviano en época de lluvias."
      ]
    },
    "Oruro": {
      region: "Altiplano Central",
      recorridos: [
        "Planifica con anticipación los traslados terrestres y el alojamiento, especialmente si visitas la ciudad durante el Carnaval de Oruro o el Anata Andino.",
        "Si combinas con rutas de alta montaña como el Parque Nacional Sajama o aguas termales, organiza las salidas temprano y revisa el estado de los caminos."
      ],
      llevar: [
        "Si vienes desde zonas bajas o de poca altura, evalúa llevar oxígeno de apoyo, hidratarte bien y aclimatarte con calma.",
        "Abrigo grueso, guantes, gorro, ropa térmica para el frío seco, protector solar, gafas UV y calzado resistente."
      ]
    },
    "Potosí": {
      region: "Altiplano Sur y Salares",
      recorridos: [
        "Combina el casco histórico y museos de Potosí capital con circuitos hacia el Salar de Uyuni o lagunas altoandinas, ajustando expectativas según la temporada seca o de lluvias.",
        "Si coincide con celebraciones locales como la Festividad de Ch'utillos o encuentros tradicionales de la región, consulta horarios y rutas de traslado con anticipación."
      ],
      llevar: [
        "Si vienes de un lugar de muy poca altura, es muy recomendable llevar o prever oxígeno portátil o de apoyo, además de hidratarte constantemente y avanzar de forma gradual por la altitud.",
        "Abrigo de alta montaña en capas, gorro, guantes y calcetines térmicos para madrugadas y zonas frías, junto con lentes UV, protector solar y botiquín básico."
      ]
    },
    "Chuquisaca": {
      region: "Valles y Transición al Chaco",
      recorridos: [
        "Recorre a pie el centro histórico de Sucre y sitios cercanos como el Parque Cretácico, destinando otro día a localidades como Tarabuco o valles cercanos.",
        "Si tu visita coincide con festividades como el Pujllay de Tarabuco o la Fiesta de la Virgen de Guadalupe, revisa agendas culturales y transporte local."
      ],
      llevar: [
        "Calzado cómodo para calles empedradas y recorridos a pie en las primeras horas del día.",
        "Sombrero, protector solar, lentes de sol y un abrigo ligero para las noches frescas."
      ]
    },
    "Tarija": {
      region: "Valles del Sur y Chaco",
      recorridos: [
        "Arma recorridos por los valles y bodegas (como el Valle de la Concepción) junto con paseos hacia represas, miradores o quebradas cercanas.",
        "Aprovecha las fechas festivas tradicionales como la Fiesta Grande de San Roque o la Vendimia Chapaca para conocer la música y cultura local."
      ],
      llevar: [
        "Ropa fresca y cómoda para el día y una chaqueta o suéter para la noche.",
        "Protector solar, sombrero o gorra, agua y calzado adecuado para caminatas suaves."
      ]
    },
    "Beni": {
      region: "Sabanas y Amazonía",
      recorridos: [
        "Coordina recorridos fluviales y de fauna (como zonas de pampas o reservas) con guías locales y ten en cuenta si el viaje es en época seca o de crecidas.",
        "Si viajas en fechas festivas, considera celebraciones como la Ichapekene Piesta en San Ignacio de Moxos o la Chope Piesta en Trinidad."
      ],
      llevar: [
        "Camisas de manga larga ligeras, pantalones cómodos, sombrero y calzado adecuado para humedad.",
        "Repelente eficaz, protector solar, agua e impermeable o poncho liviano."
      ]
    },
    "Pando": {
      region: "Amazonía Norte",
      recorridos: [
        "Planifica con anticipación los desplazamientos hacia reservas y comunidades amazónicas considerando distancias, horarios y condiciones fluviales o viales.",
        "Ten en cuenta las fechas de aniversario departamental o ferias vinculadas a la castaña y productos amazónicos para complementar el recorrido."
      ],
      llevar: [
        "Ropa ligera de manga larga y secado rápido, además de impermeable liviano.",
        "Repelente, protector solar, linterna, agua y medicamentos o insumos personales básicos."
      ]
    }
  };

  function renderizarGuia(nombre) {
    const data = guiasPorDepto[nombre];
    if (!data) return;

    contenedor.innerHTML = `
      <div class="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
        <h3 class="h4 fw-bold mb-0">${nombre}</h3>
        <span class="badge-oferta">${data.region}</span>
      </div>

      <div class="row g-4">
        <div class="col-md-6">
          <div class="p-3 rounded border h-100">
            <h4 class="h6 fw-bold mb-2">Recorridos turísticos y festividades</h4>
            <ul class="small texto-suave mb-0 ps-3">
              ${data.recorridos.map((item) => `<li class="mb-2">${item}</li>`).join("")}
            </ul>
          </div>
        </div>

        <div class="col-md-6">
          <div class="p-3 rounded border h-100">
            <h4 class="h6 fw-bold mb-2">Cosas importantes que debes llevar</h4>
            <ul class="small texto-suave mb-0 ps-3">
              ${data.llevar.map((item) => `<li class="mb-2">${item}</li>`).join("")}
            </ul>
          </div>
        </div>
      </div>
    `;
  }

  botones.forEach((btn) => {
    btn.addEventListener("click", () => {
      botones.forEach((b) => {
        b.classList.remove("active", "btn-accion-viaje");
        b.classList.add("btn-outline-secondary");
      });

      btn.classList.add("active", "btn-accion-viaje");
      btn.classList.remove("btn-outline-secondary");

      renderizarGuia(btn.dataset.depto);
    });
  });

  renderizarGuia("La Paz");
}

function configurarFormularioContacto() {
  const formulario = document.getElementById("formularioContacto");
  const contenedorAlerta = document.getElementById("alertaFormulario");

  if (!formulario || !contenedorAlerta) return;

  formulario.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombre = document.getElementById("nombreCompleto").value.trim();
    const correo = document.getElementById("correoElectronico").value.trim();
    const departamento = document.getElementById("departamentoInteres").value.trim();
    const mensaje = document.getElementById("mensajeConsulta").value.trim();

    const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);

    if (!nombre || !correoValido || !departamento || mensaje.length < 10) {
      contenedorAlerta.innerHTML = `
        <div class="alert alert-danger alert-dismissible fade show" role="alert">
          Revisa los campos del formulario: ingresa tu nombre, un correo válido, un departamento y un mensaje de al menos 10 caracteres.
          <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button>
        </div>
      `;
      return;
    }

    contenedorAlerta.innerHTML = `
      <div class="alert alert-success alert-dismissible fade show" role="alert">
        ¡Gracias, <strong>${nombre}</strong>! Tu consulta sobre <strong>${departamento}</strong> se registró correctamente en esta vista de demostración.
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button>
      </div>
    `;

    formulario.reset();
  });
}

function configurarChecklistEquipaje() {
  const casillas = document.querySelectorAll(".check-equipaje");
  const barra = document.getElementById("barraProgresoChecklist");
  const textoProgreso = document.getElementById("textoProgresoChecklist");
  const btnReiniciar = document.getElementById("btnReiniciarChecklist");

  if (!casillas.length) return;

  const CLAVE_STORAGE = "boliviaRutasChecklist";

  function cargarEstado() {
    try {
      const guardado = JSON.parse(localStorage.getItem(CLAVE_STORAGE)) || {};
      casillas.forEach((cb) => {
        cb.checked = Boolean(guardado[cb.id]);
      });
    } catch (e) {
      // Continúa aunque localStorage no esté disponible
    }
  }

  function actualizarInterfaz(guardarEnStorage = true) {
    const estado = {};
    let marcados = 0;

    casillas.forEach((cb) => {
      estado[cb.id] = cb.checked;
      const etiqueta = document.querySelector(`label[for="${cb.id}"]`);
      if (etiqueta) {
        etiqueta.classList.toggle("text-decoration-line-through", cb.checked);
        etiqueta.classList.toggle("texto-suave", cb.checked);
      }
      if (cb.checked) marcados++;
    });

    const total = casillas.length;
    const porcentaje = total > 0 ? Math.round((marcados / total) * 100) : 0;

    if (barra) {
      barra.style.setProperty("width", `${porcentaje}%`, "important");
      barra.textContent = porcentaje >= 15 ? `${porcentaje}%` : "";
      if (barra.parentElement) {
        barra.parentElement.setAttribute("aria-valuenow", String(porcentaje));
      }
    }

    if (textoProgreso) {
      textoProgreso.textContent = `${marcados} de ${total} listos (${porcentaje}%)`;
    }

    if (guardarEnStorage) {
      try {
        localStorage.setItem(CLAVE_STORAGE, JSON.stringify(estado));
      } catch (e) {
        // Ignora errores de almacenamiento
      }
    }
  }

  casillas.forEach((cb) => {
    cb.addEventListener("change", () => actualizarInterfaz(true));
  });

  if (btnReiniciar) {
    btnReiniciar.addEventListener("click", () => {
      casillas.forEach((cb) => {
        cb.checked = false;
      });
      actualizarInterfaz(true);
    });
  }

  cargarEstado();
  actualizarInterfaz(false);
}

