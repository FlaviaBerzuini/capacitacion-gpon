/**
 * Registro centralizado de recursos locales (o URLs de SharePoint / CDN).
 *
 * IMPORTANTE: Las URLs públicas en Vite siempre empiezan con `/recursos/...`
 * (nunca `/public/recursos/...`).
 *
 * Archivos locales:
 *   public/recursos/{videos|presentaciones|asignaciones|imagenes}/
 */

export const BASE_URLS = {
  videos: '/recursos/videos',
  presentaciones: '/recursos/presentaciones',
  asignaciones: '/recursos/asignaciones',
  imagenes: '/recursos/imagenes',
};

function buildUrl(base, filename) {
  return encodeURI(`${base}/${filename}`);
}

function crearRecurso(base, carpetaRelativa, filename, etiqueta) {
  const ext = filename.split('.').pop()?.toLowerCase() || '';
  return {
    filename,
    etiqueta: etiqueta || filename,
    tipo: ext,
    rutaLocal: `public/recursos/${carpetaRelativa}/${filename}`,
    url: buildUrl(base, filename),
  };
}

export const VIDEOS_GPON = {
  bloque1: crearRecurso(
    BASE_URLS.videos,
    'videos',
    'Bloque1_origen_router_borde_OLT.mp4',
    'Bloque 1 — Origen: Router de borde (NE40E) a OLT (MA5800)'
  ),
  bloque2: crearRecurso(
    BASE_URLS.videos,
    'videos',
    'Bloque2_SFP_patchcords.mp4',
    'Bloque 2 — Placas, módulos SFP y patchcords'
  ),
  bloque3: crearRecurso(
    BASE_URLS.videos,
    'videos',
    'Bloque3_longitudes_de_onda_splitters.mp4',
    'Bloque 3 — Longitudes de onda WDM y splitters pasivos'
  ),
  bloque4: crearRecurso(
    BASE_URLS.videos,
    'videos',
    'Bloque4_ONT_domicilio.mp4',
    'Bloque 4 — Acometida y operación de la ONT en domicilio'
  ),
  bloque5: crearRecurso(
    BASE_URLS.videos,
    'videos',
    'Bloque5_niveles_opticos_dBm.mp4',
    'Bloque 5 — Presupuesto óptico y lectura de niveles en dBm'
  ),
  bloque6: crearRecurso(
    BASE_URLS.videos,
    'videos',
    'Bloque6_broadcast_TDMA.mp4',
    'Bloque 6 — Acceso al medio: Broadcast 1490 nm, AES-128 y TDMA'
  ),
  bloque7: crearRecurso(
    BASE_URLS.videos,
    'videos',
    'Bloque7_limpieza_cuidado_fisico.mp4',
    'Bloque 7 — Limpieza, conectores SC/APC vs SC/UPC y radios de curvatura'
  ),
  bloque8: crearRecurso(
    BASE_URLS.videos,
    'videos',
    'Bloque8_Troncal_Borde_OLT_ONT.mp4',
    'Bloque 8 — Integración Troncal DWDM → Borde → OLT → ONT y cierre'
  ),
};

export const VIDEOS_EQUIPOS = {
  osn9800: crearRecurso(
    BASE_URLS.videos,
    'videos',
    'Guia_DWDM_Huawei_OSN9800_1080p.mp4',
    'Video Guía — Huawei OSN 9800 (DWDM)'
  ),
  ciena6500: crearRecurso(
    BASE_URLS.videos,
    'videos',
    'Capacitacion_DWDM_Ciena6500.mp4',
    'Video Capacitación — Ciena 6500 (DWDM)'
  ),
  siemensHit: crearRecurso(
    BASE_URLS.videos,
    'videos',
    'Guia_SDH_Siemens_hiT70xx_1080p.mp4',
    'Video Guía — Siemens hiT 70xx (SDH)'
  ),
};

export const PRESENTACIONES_EQUIPOS = {
  ma5800: crearRecurso(
    BASE_URLS.presentaciones,
    'presentaciones',
    'ma5800.pdf',
    'Guía Básica — Huawei SmartAX MA5800 (OLT)'
  ),
  bbu5900: crearRecurso(
    BASE_URLS.presentaciones,
    'presentaciones',
    'bbu5900.pdf',
    'Guía Básica — Huawei BBU5900'
  ),
  atn950: crearRecurso(
    BASE_URLS.presentaciones,
    'presentaciones',
    'atn950.pdf',
    'Guía Básica — Huawei ATN 950'
  ),
  ne40e: crearRecurso(
    BASE_URLS.presentaciones,
    'presentaciones',
    'ne40e.pdf',
    'Guía Básica — Huawei NE40E'
  ),
  osn9800: crearRecurso(
    BASE_URLS.presentaciones,
    'presentaciones',
    'osn9800.pdf',
    'Guía Básica — Huawei OSN 9800'
  ),
  ciena6500: crearRecurso(
    BASE_URLS.presentaciones,
    'presentaciones',
    'ciena6500.pdf',
    'Guía Básica — Ciena 6500'
  ),
  siemensHit: crearRecurso(
    BASE_URLS.presentaciones,
    'presentaciones',
    'siemens-hit.pdf',
    'Guía Básica — Siemens hiT 70xx'
  ),
};

export const ASIGNACIONES_ARCHIVOS = {
  ADEFO: [
    crearRecurso(BASE_URLS.asignaciones, 'asignaciones', '2023-ADEFO-1278-0.xls'),
    crearRecurso(BASE_URLS.asignaciones, 'asignaciones', '2026-ADEFO-3995-1.xls'),
    crearRecurso(BASE_URLS.asignaciones, 'asignaciones', '2026-ADEFO-4002-0.xls'),
    crearRecurso(BASE_URLS.asignaciones, 'asignaciones', '2025-ADEFO-1253-0.xls'),
    crearRecurso(BASE_URLS.asignaciones, 'asignaciones', '2025-ADEFO-828-1.xls'),
    crearRecurso(BASE_URLS.asignaciones, 'asignaciones', '2022-ADEFO-555-2.xls'),
  ],
  ADECIR: [
    crearRecurso(BASE_URLS.asignaciones, 'asignaciones', '2026-ADECIR-7200-0.xls'),
    crearRecurso(BASE_URLS.asignaciones, 'asignaciones', '2026-ADECIR-7308-0.xls'),
    crearRecurso(BASE_URLS.asignaciones, 'asignaciones', '2026-ADECIR-4833-1.xls'),
    crearRecurso(BASE_URLS.asignaciones, 'asignaciones', '2026-ADECIR-5685-1.xls'),
    crearRecurso(BASE_URLS.asignaciones, 'asignaciones', '2026-ADECIR-6619-0.xls'),
  ],
  ADRED: [
    crearRecurso(BASE_URLS.asignaciones, 'asignaciones', '2026-ADRED-4779-0.xls'),
    crearRecurso(BASE_URLS.asignaciones, 'asignaciones', '2026-ADRED-4221-1.xls'),
    crearRecurso(BASE_URLS.asignaciones, 'asignaciones', 'dpl_fo_A33-O246 (2).pdf'),
    crearRecurso(BASE_URLS.asignaciones, 'asignaciones', '2026-ADRED-5254-0.xls'),
    crearRecurso(
      BASE_URLS.asignaciones,
      'asignaciones',
      'DPL_FO_6109176061_VILLA_NUEVA_RB_MVS_ARME1307_MATHUS_HOYOS_4275.xlsx'
    ),
    crearRecurso(BASE_URLS.asignaciones, 'asignaciones', '2026-ADRED-4228-1.xls'),
  ],
};

export const IMAGENES_ASIGNACIONES = {
  ADEFO: [
    crearRecurso(
      BASE_URLS.imagenes,
      'imagenes',
      'adefo-encabezado.png',
      'Encabezado ADEFO: Año, número, versión y cable de acceso'
    ),
    crearRecurso(
      BASE_URLS.imagenes,
      'imagenes',
      'adefo-datos.webp',
      'Detalle ADEFO: Equipo, sala, posición ROM, puerto y terminación'
    ),
  ],
  ADECIR: [
    crearRecurso(
      BASE_URLS.imagenes,
      'imagenes',
      'adecir-encabezado.jpg',
      'Encabezado ADECIR: Velocidad, domicilio, equipo cliente y ROM de salida'
    ),
    crearRecurso(
      BASE_URLS.imagenes,
      'imagenes',
      'adecir-terminacion.png',
      'Trazado ADECIR: Capacidad de puerto, cable y pelos de fibra asignados'
    ),
  ],
  ADRED: [
    crearRecurso(
      BASE_URLS.imagenes,
      'imagenes',
      'adred-ejemplo.jpg',
      'Ejemplo ADRED: Enlace Radio Base (Overlay 5G) NE40E → BBU'
    ),
  ],
};

export const FORMULARIOS_CURSO = {
  asistencia: {
    id: 'asistencia',
    badge: 'ASISTENCIA · PRESENTE',
    titulo: '¡Escaneá el QR y registrá el presente!',
    subtitulo: 'Registrá tu presente con el número de Oferta Programada',
    url: 'https://forms.office.com/r/DG2rr8Knmk?origin=lprLink',
    botonTexto: 'Abrir formulario de Asistencia',
    accent: 'emerald',
  },
  encuesta: {
    id: 'encuesta',
    badge: 'ENCUESTA DE CAPACITACIÓN',
    titulo: '¡Escaneá el QR y completá la encuesta!',
    subtitulo: 'Registrá tu encuesta con el número de Oferta Programada',
    url: 'https://forms.office.com/r/zqhSWAPXwe?origin=lprLink',
    botonTexto: 'Abrir formulario de Encuesta',
    accent: 'cyan',
  },
};
