import { PRESENTACIONES_EQUIPOS, VIDEOS_EQUIPOS } from './recursos';

export const CURSO_META = {
  titulo: 'Capacitación de Transmisión: Infraestructura, Equipamiento y Asignaciones',
  autoria: 'Capacitación de Transmisión — Instructor Laureano Hernández',
  instructor: 'Laureano Hernández',
  subtitulo:
    'Recorrido técnico integral desde los componentes de red, equipamiento core/acceso/transporte y lectura de asignaciones ADEFO / ADECIR / ADRED hasta arquitectura y diagnóstico GPON (MA5800).',
  totalModulos: 5,
};

export const MODULOS_CURSO = [
  {
    id: 1,
    codigo: '01',
    nombre: 'Introducción y Red',
    sublabel: 'Objetivos · 5 Componentes',
    descripcion: 'Objetivos operativos, impacto en campo y arquitectura general de los 5 dominios de red.',
    primeraSlide: 'm1-objetivos',
    slides: ['m1-objetivos', 'm1-componentes'],
  },
  {
    id: 2,
    codigo: '02',
    nombre: 'Equipos de Red',
    sublabel: '7 Equipos · Guías y Videos',
    descripcion: 'Conociendo el hardware clave de acceso, móvil, agregación IP/MPLS, backbone y transporte óptico/SDH.',
    primeraSlide: 'm2-equipos',
    slides: ['m2-equipos'],
  },
  {
    id: 3,
    codigo: '03',
    nombre: 'ADEFO / ADECIR / ADRED',
    sublabel: 'Definición y Usos',
    descripcion: 'Diferencias operativas, servicios asociados y equipos involucrados en cada orden de asignación.',
    primeraSlide: 'm3-tipos',
    slides: ['m3-tipos'],
  },
  {
    id: 4,
    codigo: '04',
    nombre: 'Lectura de Asignaciones',
    sublabel: 'Casos Reales · Excel/PDF',
    descripcion: 'Inspector interactivo de órdenes reales ADEFO, ADECIR y ADRED con archivos de práctica.',
    primeraSlide: 'm4-inspector',
    slides: ['m4-inspector'],
  },
  {
    id: 5,
    codigo: '05',
    nombre: 'Redes GPON (MA5800)',
    sublabel: '8 Videos · Labs · Checklist',
    descripcion: 'Funcionamiento, transmisión óptica, presupuesto dBm, TDMA/Rogue ONT, conectores y cierre operativo.',
    primeraSlide: 'm5-b1',
    slides: ['m5-b1', 'm5-b2', 'm5-b3', 'm5-b4', 'm5-b5', 'm5-b6', 'm5-b7', 'm5-b8'],
  },
  {
    id: 6,
    codigo: '06',
    nombre: 'Cierre',
    sublabel: 'Mensaje Final',
    descripcion: 'Mensaje de cierre de la capacitación y pulso óptico final en destino.',
    primeraSlide: 'm6-cierre',
    slides: ['m6-cierre'],
  },
];

export const OBJETIVOS_CURSO = [
  {
    num: '01',
    titulo: 'Comprender la arquitectura integral de la red',
    detalle: 'Identificar cómo se encadenan Acceso, Transporte, Transmisión, Infraestructura Móvil y Core.',
  },
  {
    num: '02',
    titulo: 'Reconocer los equipos críticos de central y calle',
    detalle: 'Ubicar físicamente y funcionalmente MA5800, BBU5900, ATN 950, NE40E, OSN 9800, Ciena 6500 y Siemens hiT 70xx.',
  },
  {
    num: '03',
    titulo: 'Diferenciar órdenes ADEFO, ADECIR y ADRED',
    detalle: 'Asociar correctamente cada tipo de asignación con el servicio, cliente o infraestructura correspondiente.',
  },
  {
    num: '04',
    titulo: 'Interpretar asignaciones reales sin ambigüedades',
    detalle: 'Leer cables, pelos, ROM, racks, shelves, slots, puertos y placas directamente desde planillas operativas.',
  },
  {
    num: '05',
    titulo: 'Dominar la capa física y lógica de redes GPON',
    detalle: 'Evaluar presupuesto óptico en dBm, multiplexación 1490/1310 nm, TDMA, Rogue ONT y pulidos SC/APC vs SC/UPC.',
  },
  {
    num: '06',
    titulo: 'Aplicar un protocolo estandarizado en campo y NOC',
    detalle: 'Ejecutar intervenciones ordenadas con medición objetiva y comunicación técnica precisa.',
  },
];

export const BENEFICIOS_CAPACITACION = [
  {
    etiqueta: 'PRECISIÓN',
    titulo: 'Reducir errores operativos',
    detalle: 'Evita parcheos cruzados, confusión de pelos/ROM y mezcla de conectores en central o planta externa.',
    color: 'emerald',
  },
  {
    etiqueta: 'VELOCIDAD',
    titulo: 'Acelerar diagnósticos',
    detalle: 'Permite separar de entrada fallas físicas, de asignación, de acceso GPON o de transporte troncal.',
    color: 'cyan',
  },
  {
    etiqueta: 'CRITERIO',
    titulo: 'Mejorar decisiones en sitio',
    detalle: 'Brinda parámetros concretos en dBm, placas y topología antes de reemplazar equipos o escalar tickets.',
    color: 'amber',
  },
  {
    etiqueta: 'IMPACTO',
    titulo: 'Comprender el impacto real',
    detalle: 'Dimensiona cuándo una intervención afecta 1 domicilio, un cliente corporativo o un anillo troncal completo.',
    color: 'red',
  },
];

export const COMPONENTES_RED = [
  {
    id: 'acceso',
    orden: '01',
    nombre: 'Acceso',
    rol: 'Última milla hasta el cliente final',
    equipos: 'Huawei MA5800 (OLT) · ODN · NAP · ONT',
    asignacion: 'ADEFO / ADECIR',
    descripcion:
      'Conecta hogares, comercios y empresas con el primer nodo activo del operador. Incluye placas PON, ODF, planta externa pasiva y acometida.',
    color: 'emerald',
  },
  {
    id: 'transporte',
    orden: '02',
    nombre: 'Transporte',
    rol: 'Agregación y enrutamiento IP/MPLS',
    equipos: 'Huawei ATN 950 · Huawei NE40E (BNG/Borde) · NEX3',
    asignacion: 'ADECIR / ADRED',
    descripcion:
      'Concentra el tráfico proveniente de múltiples OLTs, radio bases y clientes corporativos, aplicando políticas IP, MPLS, PPPoE/IPoE y QoS.',
    color: 'cyan',
  },
  {
    id: 'transmision',
    orden: '03',
    nombre: 'Transmisión',
    rol: 'Enlaces ópticos troncales e interurbanos',
    equipos: 'Huawei OSN 9800 · Ciena 6500 · Siemens hiT 70xx',
    asignacion: 'ADRED',
    descripcion:
      'Transporta altas capacidades (lambdas DWDM 10G/100G y circuitos SDH legados) entre centrales, nodos remotos y anillos provinciales o nacionales.',
    color: 'amber',
  },
  {
    id: 'movil',
    orden: '04',
    nombre: 'Infraestructura Móvil',
    rol: 'Sitios celulares y backhaul LTE / 5G',
    equipos: 'Huawei BBU5900 · ATN 950 · Enlaces 10GE',
    asignacion: 'ADRED',
    descripcion:
      'Soporta el procesamiento banda base de radiobases 4G/5G (Overlay 5G) y su interconexión óptica dedicada hacia routers de borde NE40E.',
    color: 'cyan',
  },
  {
    id: 'core',
    orden: '05',
    nombre: 'Core de Red',
    rol: 'Núcleo IP, salida internacional y servicios',
    equipos: 'Routers Core MPLS · Data Center · RADIUS · CGNAT',
    asignacion: 'ADRED',
    descripcion:
      'Interconecta regiones, Data Centers, plataformas de autenticación, DNS/CDNs y salidas BGP hacia Internet global.',
    color: 'emerald',
  },
];

export const EQUIPOS_RED = [
  {
    id: 'ma5800',
    nombre: 'Huawei SmartAX MA5800 (OLT)',
    categoria: 'Acceso Óptico GPON / FTTH',
    badgeColor: 'emerald',
    funcion:
      'Terminal de Línea Óptica (OLT) de capa 2 que concentra árboles GPON residenciales y empresariales, gestionando placas PON (GPHF/GPSF), VLANs QinQ y aprovisionamiento OMCI de ONTs.',
    dondeAparece: 'Nodos de acceso, centrales locales y subcentrales FTTH.',
    asociacion: 'Asociado directamente a órdenes ADEFO y arquitectura GPON.',
    specsRapidas: ['Placas MPLA/MPLB (Uplink)', 'Placas GPHF/GPSF (PON)', 'SFP Class B+ / C+'],
    recurso: PRESENTACIONES_EQUIPOS.ma5800,
  },
  {
    id: 'bbu5900',
    nombre: 'Huawei BBU5900',
    categoria: 'Infraestructura Móvil · LTE / 5G',
    badgeColor: 'cyan',
    funcion:
      'Unidad de Banda Base (Base Band Unit) que procesa señalización y tráfico celular LTE y 5G en radiobases, conectándose vía interfaces ópticas 10GE (placas UMPTga2 / puertos XGE) al transporte.',
    dondeAparece: 'Sitios de Radio Base (RB), gabinetes outdoor/indoor y proyectos Overlay 5G.',
    asociacion: 'Asociado a órdenes ADRED de infraestructura móvil y backhaul.',
    specsRapidas: ['Redes 4G LTE / 5G', 'Placa UMPTga2 · XGE1', 'Backhaul 10 Gbps'],
    recurso: PRESENTACIONES_EQUIPOS.bbu5900,
  },
  {
    id: 'atn950',
    nombre: 'Huawei ATN 950',
    categoria: 'ACCESO / AGREGACIÓN IP-MPLS',
    badgeColor: 'cyan',
    funcion:
      'Router de acceso y agregación multiservicio IP/MPLS utilizado para backhaul móvil (conexión de BBUs), transporte metropolitano y servicios corporativos hacia los routers de borde NE40E.',
    dondeAparece: 'Nodos de agregación metropolitana, sitios móviles con múltiples BBUs y cabeceras corporativas.',
    asociacion: 'Presente en órdenes ADRED (backhaul móvil / agregación) y ADECIR (clientes empresariales).',
    specsRapidas: ['Multiservicio IP/MPLS', 'Backhaul BBUs 10GE', 'Agregación → NE40E'],
    recurso: PRESENTACIONES_EQUIPOS.atn950,
  },
  {
    id: 'ne40e',
    nombre: 'Huawei NE40E',
    categoria: 'Backbone IP / MPLS · BNG (H4)',
    badgeColor: 'cyan',
    funcion:
      'Router de borde y agregación Capa 3 (identificado en nomenclatura operativa como H4). Termina sesiones PPPoE/IPoE, enlaces corporativos dedicados, backhaul móvil y enrutamiento MPLS.',
    dondeAparece: 'Centrales principales, nodos de agregación y cabecera de circuitos corporativos.',
    asociacion: 'Protagonista en ADECIR (clientes dedicados), ADRED (enlaces a BBU/ATN) y Uplink de MA5800.',
    specsRapidas: ['Nomenclatura H4', 'Placas LPUF-51 / LPUF-240-E', 'BNG · IP/MPLS · QoS'],
    recurso: PRESENTACIONES_EQUIPOS.ne40e,
  },
  {
    id: 'osn9800',
    nombre: 'Huawei OSN 9800',
    categoria: 'Transporte Óptico DWDM / OTN',
    badgeColor: 'amber',
    funcion:
      'Plataforma óptica troncal DWDM/OTN de muy alta capacidad. Multiplexa decenas de longitudes de onda (lambdas) de 10G/100G+ sobre fibras interurbanas para unir centrales y OLTs remotas.',
    dondeAparece: 'Centrales troncales, nodos de transmisión regional y Data Centers.',
    asociacion: 'Infraestructura troncal crítica vinculada a proyectos ADRED y salida de nodos.',
    specsRapidas: ['DWDM / OTN Troncal', 'Múltiples lambdas', 'Protección óptica'],
    recurso: PRESENTACIONES_EQUIPOS.osn9800,
    video: VIDEOS_EQUIPOS.osn9800,
  },
  {
    id: 'ciena6500',
    nombre: 'Ciena 6500',
    categoria: 'Transporte DWDM Nacional / Interurbano',
    badgeColor: 'amber',
    funcion:
      'Plataforma convergente de transporte óptico DWDM utilizada en enlaces nacionales e interurbanos de larga distancia, interconectando nodos provinciales y routers de borde NE40E.',
    dondeAparece: 'Backbone interurbano, cabeceras provinciales y anillos nacionales.',
    asociacion: 'Soporta enlaces troncales ADRED y el transporte de Uplinks de OLTs remotas.',
    specsRapidas: ['DWDM Larga Distancia', 'Transponders 10G/100G', 'Anillos Nacionales'],
    recurso: PRESENTACIONES_EQUIPOS.ciena6500,
    video: VIDEOS_EQUIPOS.ciena6500,
  },
  {
    id: 'siemensHit',
    nombre: 'Siemens hiT 70xx',
    categoria: 'Transmisión SDH / STM (Legado)',
    badgeColor: 'slate',
    funcion:
      'Familia de equipos de transmisión síncrona SDH (STM-1 / STM-4 / STM-16) presentes en infraestructura de transporte legado que aún convive en centrales para circuitos tradicionales.',
    dondeAparece: 'Salas de transmisión tradicionales y nodos con circuitos SDH activos.',
    asociacion: 'Se identifica en inventarios de transmisión legada y migraciones hacia IP/DWDM.',
    specsRapidas: ['Tecnología SDH', 'Tramas STM-1 / STM-16', 'Transporte Legado'],
    recurso: PRESENTACIONES_EQUIPOS.siemensHit,
    video: VIDEOS_EQUIPOS.siemensHit,
  },
];

export const TIPOS_ASIGNACION = [
  {
    sigla: 'ADEFO',
    nombreCompleto: 'Asignación de Fibra Óptica',
    color: 'emerald',
    alcance: 'Altas FTTH, GPON, recursos de fibra óptica y servicios residenciales.',
    equiposClave: ['Huawei MA5800 (OLT)', 'ODF / ROM', 'Planta Externa GPON'],
    queDefine:
      'Define exactamente qué cable de fibra, qué pelos, qué posición en sala/ROM y qué puerto de OLT quedan reservados para el recurso óptico.',
    ejemplosUso: [
      'Habilitación de cabeceras y puertos GPON en MA5800',
      'Asignación de pelos de cable troncal (ej. RCRZ4 pelos 127/128)',
      'Despliegue de recursos FTTH residenciales',
    ],
  },
  {
    sigla: 'ADECIR',
    nombreCompleto: 'Asignación de Circuitos',
    color: 'cyan',
    alcance: 'Clientes corporativos críticos: bancos, supermercados, empresas, organismos gubernamentales e interconexión.',
    equiposClave: ['H4 (Huawei NE40E)', 'NEX3', 'ATN 950 / Placas LPUF'],
    queDefine:
      'Documenta el circuito punto a punto o acceso dedicado: cliente, ancho de banda contratado, router H4, shelf/slot/subslot/puerto, placa física, ROM y pelos de cable.',
    ejemplosUso: [
      'Enlace dedicado 100 MB para entidades financieras o seguros',
      'Interconexión de sucursales de supermercados u organismos públicos',
      'Asignación directa en placas LPUF-51 de routers NE40E (H4)',
    ],
  },
  {
    sigla: 'ADRED',
    nombreCompleto: 'Asignación de Red',
    color: 'amber',
    alcance: 'Recursos propios de infraestructura interna del operador: transmisión, radiobases (BBU), Data Center y enlaces internos.',
    equiposClave: ['Huawei NE40E (H4)', 'Huawei ATN 950 / BBU5900', 'OSN 9800 / Ciena 6500'],
    queDefine:
      'Vincula dos extremos propios de la red (Inicio → Fin) con exactitud de chasis, slot, puerto, capacidad (ej. 10 Gbps) y modelo de placa en ambos nodos.',
    ejemplosUso: [
      'Backhaul de Radio Base Overlay 5G desde NE40E hacia BBU5900',
      'Enlaces internos entre centrales, Data Centers y equipos DWDM',
      'Ampliaciones de capacidad troncal o interconexión de nodos',
    ],
  },
];

export const DEBATES_MODULO_3 = [
  {
    id: 'd1',
    etiqueta: 'Caso 1 · Banco / 100 MB',
    pregunta:
      'Llega una orden para conectar una sucursal bancaria con enlace dedicado de 100 MB sobre un router H4 (NE40E). ¿Qué tipo de asignación es y qué consecuencias tiene un error en esa intervención?',
    respuesta:
      'Es una ADECIR (Asignación de Circuitos). Afecta a un cliente corporativo crítico con SLA estricto, por lo que verificar shelf/slot/subslot/puerto, ROM y pelos de cable antes de parchear es obligatorio.',
  },
  {
    id: 'd2',
    etiqueta: 'Caso 2 · Radio Base 5G',
    pregunta:
      'Se planifica un vínculo óptico de 10 Gbps entre un Huawei NE40E (puerto 3/1/8) y una BBU5900 para habilitar Overlay 5G. ¿Se documenta como ADEFO, ADECIR o ADRED?',
    respuesta:
      'Se documenta como ADRED (Asignación de Red), porque vincula recursos propios de infraestructura del operador (Router de borde hacia Radio Base móvil).',
  },
  {
    id: 'd3',
    etiqueta: 'Caso 3 · Recurso GPON',
    pregunta:
      'Necesitamos habilitar pelos de fibra de planta externa hacia un puerto de la OLT Huawei MA5800 para dar servicio FTTH residencial. ¿Qué documento buscamos?',
    respuesta:
      'Una orden ADEFO (Asignación de Fibra Óptica), que define el cable, los pelos, el ROM en sala y el puerto asignado en la MA5800.',
  },
];
