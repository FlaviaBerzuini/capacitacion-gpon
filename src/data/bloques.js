import { VIDEOS_GPON } from './recursos';

/**
 * Módulo 5 — Redes GPON: Funcionamiento y Transmisión (Huawei MA5800)
 * 8 bloques alineados 1-a-1 con los 8 videos del curso + laboratorios interactivos + checklist final.
 */
export const BLOQUES_GPON = [
  {
    id: 1,
    slideId: 'm5-b1',
    etiquetaCorta: 'Bloque 1',
    titulo: 'Origen del servicio: Del Router de Borde (NE40E) a la OLT (MA5800)',
    tramo: 'Core / NE40E → OLT MA5800',
    video: VIDEOS_GPON.bloque1,
    componenteVisual: 'topology',
    resumenSpecs:
      'Core/MPLS → Huawei NE40E (BNG / Capa 3: PPPoE/IPoE, RADIUS, IP/CGNAT, QoS) → Huawei MA5800 (OLT / Capa 2: VLANs QinQ, acceso óptico).',
    specs: [
      { etiqueta: 'Core / MPLS', valor: 'Enrutamiento troncal, salida a Internet y tránsito BGP/MPLS.' },
      {
        etiqueta: 'Huawei NE40E (BNG / L3)',
        valor: 'Terminación de sesiones PPPoE/IPoE, autenticación RADIUS, asignación IP/CGNAT y QoS.',
      },
      {
        etiqueta: 'Huawei MA5800 (OLT / L2)',
        valor: 'Agregación de capa 2, etiquetado VLANs QinQ y generación óptica hacia los árboles PON.',
      },
      {
        etiqueta: 'Frontera operativa',
        valor: 'La OLT controla el sincronismo óptico GPON; el BNG controla la sesión IP y navegación.',
      },
    ],
    pregunta:
      'Si se cae el enlace entre el router de borde (NE40E) y la OLT (MA5800), ¿qué pasa con la luz en la fibra hacia la calle? ¿La ONT del cliente sigue sincronizada o pierde señal óptica?',
    respuesta:
      'La luz en el árbol PON sigue presente porque la genera el SFP de la OLT, pero el cliente pierde navegación e IP al caerse la salida hacia el BNG.',
    guion: [
      'Reproducir el Bloque 1 para establecer la frontera entre el dominio IP/Capa 3 (Huawei NE40E) y el dominio de acceso óptico Capa 2 (Huawei MA5800).',
      'Usar el botón "Simular caída enlace NE40E ↔ MA5800" en el diagrama SVG para demostrar en vivo por qué el LED PON sigue verde fijo aunque no haya salida a Internet.',
    ],
    comandosReferencia: [
      'MA5800> display board 0',
      'NE40E> display access-user summary',
    ],
  },
  {
    id: 2,
    slideId: 'm5-b2',
    etiquetaCorta: 'Bloque 2',
    titulo: 'Interconexión en central: Placas, módulos SFP y patchcords',
    tramo: 'OLT MA5800 (Central)',
    video: VIDEOS_GPON.bloque2,
    componenteVisual: 'central-sfp',
    resumenSpecs:
      'Uplink (MPLA/MPLB, SFP+ 10GBASE-LR/ER, Eth-Trunk LACP, patchcord dúplex LC/UPC azul). Acceso PON (GPHF/GPSF, SFP GPON Class B+/C+, patchcord símplex SC/UPC azul a SC/APC verde).',
    specs: [
      {
        etiqueta: 'Placas Control/Uplink (MPLA/MPLB)',
        valor: 'SFP+ 10GBASE-LR/ER en Eth-Trunk LACP con patchcord dúplex LC/UPC azul (2 hilos: Tx y Rx).',
      },
      {
        etiqueta: 'Placas PON (GPHF/GPSF)',
        valor: 'Puertos GPON con módulos SFP Class B+ / C+ que integran diplexor WDM bidireccional.',
      },
      {
        etiqueta: 'Patchcord OLT → ODF',
        valor: 'Símplex híbrido SC/UPC (azul, lado SFP) hacia SC/APC (verde, lado panel ODF/ROM).',
      },
      {
        etiqueta: 'Cuidado en sala',
        valor: 'Respetar siempre el pulido del módulo SFP; nunca forzar conectores SC/APC verdes en puertos UPC.',
      },
    ],
    pregunta:
      '¿Qué diferencia física y funcional hay entre el SFP y el patchcord que usamos en el Uplink hacia el router y los que usamos en la placa PON hacia la calle?',
    respuesta:
      'El Uplink trabaja con enlace Ethernet dúplex (2 hilos: Tx/Rx), mientras que el puerto PON trabaja en símplex bidireccional (1 solo hilo por donde viajan bajada y subida).',
    guion: [
      'Contrastar la arquitectura del chasis MA5800: placas de control/uplink (MPLA/MPLB) versus placas de servicio GPON (GPHF/GPSF).',
      'Relacionar el patchcord híbrido SC/UPC → SC/APC con los puntos de ODF/ROM vistos en el Módulo 4 (ADEFO).',
    ],
    comandosReferencia: [
      'MA5800> display interface eth-trunk 1',
      'MA5800(config-if-gpon-0/1)> display port state 0',
    ],
  },
  {
    id: 3,
    slideId: 'm5-b3',
    etiquetaCorta: 'Bloque 3',
    titulo: 'Red de Distribución Óptica (ODN): Longitudes de onda y splitters',
    tramo: 'ODN / Splitters Pasivos',
    video: VIDEOS_GPON.bloque3,
    componenteVisual: 'odn-wdm',
    resumenSpecs:
      'Red 100% pasiva (G.652D/G.657A). Multiplexación WDM: Downstream 1490 nm / Upstream 1310 nm. Atenuación por división: 1:8 (~10.5 dB) / 1:16 (~13.5 dB) / 1:32 (~17 dB) / 1:64 (~20.5 dB).',
    specs: [
      {
        etiqueta: 'ODN 100% Pasiva',
        valor: 'Fibra monomodo G.652D (troncal/distribución) y G.657A (drop). Sin energía eléctrica en planta externa.',
      },
      {
        etiqueta: 'Multiplexación WDM',
        valor: 'Downstream 1490 nm (2.488 Gbps) y Upstream 1310 nm (1.244 Gbps) simultáneos en el mismo núcleo.',
      },
      {
        etiqueta: 'Atenuación de Splitters PLC',
        valor: '1:8 (~10.5 dB) · 1:16 (~13.5 dB) · 1:32 (~17.0 dB) · 1:64 en cascada (~20.5 dB).',
      },
      {
        etiqueta: 'Margen disponible',
        valor: 'Al no existir amplificación eléctrica, cada división consume presupuesto óptico de manera irreversible.',
      },
    ],
    pregunta:
      'Si pasamos de un splitter 1:8 a una cascada de 1:64, ¿por qué tenemos que mirar con lupa la distancia y los conectores antes de habilitar clientes?',
    respuesta:
      'Al ser elementos pasivos sin amplificación eléctrica, cada división reparte y atenúa la potencia óptica; sumar divisiones reduce el margen disponible del presupuesto de potencia.',
    guion: [
      'Acompañar el video remarcando las dos longitudes de onda GPON (1490 nm bajada / 1310 nm subida) sobre un solo hilo.',
      'Anticipar que en el Bloque 5 vamos a calcular en vivo cómo impacta pasar de 1:8 a 1:64 sobre el nivel recibido en dBm.',
    ],
    comandosReferencia: [
      'ITU-T G.984.2 — Downstream 1490 nm (2.488G) | Upstream 1310 nm (1.244G)',
    ],
  },
  {
    id: 4,
    slideId: 'm5-b4',
    etiquetaCorta: 'Bloque 4',
    titulo: 'Tramo final: Acometida, operación de la ONT y capa lógica',
    tramo: 'ONT / Domicilio',
    video: VIDEOS_GPON.bloque4,
    componenteVisual: 'ont-provisioning',
    resumenSpecs:
      'NAP (SC/APC) → Cable Drop → Roseta SC/APC → ONT. Etapas: 1) Portadora 1490 nm y sincronismo, 2) Registro SN/PLOAM y perfiles OMCI (ont-lineprofile / ont-srvprofile), 3) Service-Port QinQ → NE40E.',
    specs: [
      {
        etiqueta: 'Cadena física final',
        valor: 'Caja NAP (SC/APC) → Cable Drop G.657A → Roseta óptica SC/APC → Patchcord → ONT.',
      },
      {
        etiqueta: 'Etapa 1 — Sincronismo físico',
        valor: 'La ONT detecta 1490 nm, sincroniza reloj y ejecuta Ranging con la MA5800.',
      },
      {
        etiqueta: 'Etapa 2 — Registro SN y OMCI',
        valor: 'Autenticación por Serial Number (SN) / PLOAM (estado O5) y descarga de ont-lineprofile y ont-srvprofile.',
      },
      {
        etiqueta: 'Etapa 3 — Service-Port y BNG',
        valor: 'Mapeo GEM/T-CONT → Service-Port (VLAN QinQ) → sesión PPPoE/IPoE autenticada en NE40E.',
      },
    ],
    pregunta:
      'Cuando enchufamos una ONT nueva en la casa del cliente, ¿qué necesita para quedar operativa además de recibir buena luz?',
    respuesta:
      'Que la OLT la reconozca/autentique (por Serial Number o contraseña) y le asigne su configuración de servicio (perfiles OMCI, service-port y sesión en BNG).',
    guion: [
      'Separar en el domicilio "tener buena señal óptica" de "tener aprovisionamiento lógico completo": luz verde fija + -18 dBm sin internet implica revisar service-port, VLAN QinQ y sesión en el NE40E.',
    ],
    comandosReferencia: [
      'MA5800(config-if-gpon-0/1)> display ont autofind all',
      'MA5800> display service-port port 0/1/0 ont 12',
    ],
  },
  {
    id: 5,
    slideId: 'm5-b5',
    etiquetaCorta: 'Bloque 5',
    titulo: 'Presupuesto óptico y lectura de niveles en dBm',
    tramo: 'Laboratorio Power Meter (dBm)',
    video: VIDEOS_GPON.bloque5,
    componenteVisual: 'optical-simulator',
    resumenSpecs:
      'Class B+ (Tx +3 dBm · 28 dB max) / Class C+ (Tx +5 dBm · 32 dB max). Rx ONT: Saturación > -8 dBm | Óptimo -15 a -24 dBm | Alerta -25 a -27 dBm | Crítico/LOS < -27 dBm.',
    specs: [
      {
        etiqueta: 'SFP Class B+ vs Class C+',
        valor: 'Class B+: presupuesto 28 dB (Tx típico +3 dBm). Class C+: presupuesto 32 dB (Tx típico +5 dBm).',
      },
      {
        etiqueta: 'Umbrales Rx en ONT',
        valor: 'Saturación > -8 dBm · Óptimo -15 a -24 dBm · Alerta -25 a -27 dBm · Crítico / LOS < -27 dBm.',
      },
      {
        etiqueta: 'Atenuaciones de cálculo',
        valor: 'Fibra: 0.35 dB/km · Conector acoplado: 0.5 dB · Empalme por fusión: 0.1 dB.',
      },
      {
        etiqueta: 'Separación física vs lógica',
        valor: 'Medir siempre con Power Meter antes de cambiar ONT o escalar un reclamo al NOC.',
      },
    ],
    pregunta:
      'Si van a un domicilio y ven que la ONT recibe -29 dBm (o por debajo del umbral recomendado), pero el cliente todavía navega lento o con cortes, ¿lo dejan así o intervienen? ¿Por qué?',
    respuesta:
      'Está operando al borde de la sensibilidad del receptor; cualquier mínima variación térmica, movimiento de cable o suciedad lo va a dejar fuera de servicio.',
    guion: [
      'Después del video, operar el Simulador de Presupuesto Óptico en vivo con los técnicos: probar "Típico 1:32", "Cascada 1:64 límite" y "Saturación OLT", y comparar el cambio de Class B+ a Class C+.',
    ],
    comandosReferencia: [
      'MA5800(config-if-gpon-0/1)> display ont optical-info 0 12',
      'Rx optical power(dBm) : -19.42 | OLT Rx ONT optical power(dBm) : -21.15',
    ],
  },
  {
    id: 6,
    slideId: 'm5-b6',
    etiquetaCorta: 'Bloque 6',
    titulo: 'Acceso al medio en GPON: Broadcast, AES-128 y TDMA (Rogue ONT)',
    tramo: 'ODN · TDMA & Rogue ONT',
    video: VIDEOS_GPON.bloque6,
    componenteVisual: 'tdma-rogue',
    resumenSpecs:
      'Bajada 1490 nm en Broadcast cifrado con AES-128 (filtrado por GEM Port). Subida 1310 nm por TDMA (ventanas asignadas por la OLT). Falla crítica: Rogue ONT.',
    specs: [
      {
        etiqueta: 'Downstream 1490 nm (Broadcast)',
        valor: 'Todas las ONTs del splitter reciben el haz; cada una filtra su GEM Port y descifra su tráfico con AES-128.',
      },
      {
        etiqueta: 'Upstream 1310 nm (TDMA)',
        valor: 'La OLT asigna micro-ventanas de tiempo estrictas para que solo una ONT dispare su láser por vez.',
      },
      {
        etiqueta: 'Falla crítica: Rogue ONT',
        valor: 'Una ONT defectuosa que transmite en modo continuo (CW) sobre 1310 nm pisa a todo el árbol PON.',
      },
      {
        etiqueta: 'Síntoma en NOC y campo',
        valor: 'Caída o degradación simultánea de múltiples vecinos del mismo puerto PON con buena señal en 1490 nm.',
      },
    ],
    pregunta:
      '¿Qué pasa en todo un árbol PON si una ONT en la casa de un cliente queda defectuosa y emite luz de forma continua en lugar de respetar su turno TDMA?',
    respuesta:
      'Esa ONT ("rogue ONT") pisa las ráfagas de subida de todos los demás vecinos del mismo puerto PON y tumba o degrada a todo el árbol.',
    guion: [
      'Mantener el switch "Simular Rogue ONT" apagado durante la pregunta; activarlo al revelar el punto clave para visualizar la colisión del láser rojo continuo sobre T1, T2 y T3.',
    ],
    comandosReferencia: [
      'MA5800(config-if-gpon-0/1)> display port rogue-ont-detect 0',
      'MA5800(config-if-gpon-0/1)> port 0 rogue-ont-detect enable',
    ],
  },
  {
    id: 7,
    slideId: 'm5-b7',
    etiquetaCorta: 'Bloque 7',
    titulo: 'Limpieza, conectores SC/APC vs SC/UPC y radios de curvatura',
    tramo: 'Buenas Prácticas Físicas',
    video: VIDEOS_GPON.bloque7,
    componenteVisual: 'apc-upc',
    resumenSpecs:
      'Núcleo monomodo: 9 μm. Protocolo: Inspeccionar → Limpiar (One-Click) → Conectar. Prohibido mezclar SC/APC (verde, 8°) con SC/UPC (azul, 0°). Cuidar macrocurvaturas (críticas en 1490 nm).',
    specs: [
      {
        etiqueta: 'Núcleo de 9 micrones',
        valor: 'Una mota de polvo o huella digital obstruye completamente el paso del haz óptico.',
      },
      {
        etiqueta: 'Regla de oro',
        valor: 'Inspeccionar → Limpiar en seco con lápiz One-Click → Conectar. Nunca soplar ni limpiar con ropa.',
      },
      {
        etiqueta: 'SC/APC (8°) vs SC/UPC (0°)',
        valor: 'SC/APC verde desvía reflexiones al revestimiento (ORL ≥ 60 dB). Mezclarlo con azul (0°) crea air gap y daña férulas.',
      },
      {
        etiqueta: 'Macrocurvaturas',
        valor: 'Un doblez cerrado en roseta o drop atenúa drásticamente en 1490 nm provocando cortes o LOS.',
      },
    ],
    pregunta:
      '¿Por qué un conector SC/APC (verde) nunca debe mezclarse con un SC/UPC (azul), y qué pasa si los conectamos igual?',
    respuesta:
      'El pulido en ángulo de 8° vs. pulido plano deja un espacio de aire que genera alta atenuación, reflexiones que dañan el enlace y hasta deformación física en las férulas.',
    guion: [
      'Alternar en el diagrama SVG entre la comparativa limpia (8° vs 0°) y el botón "Simular Mezcla APC + UPC" para evidenciar el triángulo de aire y la reflexión de retorno hacia el SFP.',
    ],
    comandosReferencia: [
      'SC/APC (Verde): Angled Physical Contact 8° | ORL ≥ 60 dB',
      'SC/UPC (Azul): Ultra Physical Contact 0° | ORL ≥ 50 dB',
    ],
  },
  {
    id: 8,
    slideId: 'm5-b8',
    etiquetaCorta: 'Bloque 8',
    titulo: 'Integración Troncal DWDM → Borde → OLT → ONT y Checklist Operativo',
    tramo: 'Transporte DWDM · Cierre del Curso',
    video: VIDEOS_GPON.bloque8,
    componenteVisual: 'dwdm-and-checklist',
    resumenSpecs:
      'MA5800 (Nodo Remoto) → Transponder DWDM (Ciena 6500 / Huawei OSN 9800) → Fibra interurbana → NE40E (Central) + Protocolo obligatorio de 4 pasos en campo.',
    specs: [
      {
        etiqueta: 'Transporte DWDM / OTN',
        valor: 'Ciena 6500 y Huawei OSN 9800 transportan los Uplinks 10G/100G de OLTs remotas sobre fibra interurbana.',
      },
      {
        etiqueta: 'Aislamiento de fallas masivas',
        valor: 'Si varias OLTs pierden salida pero las ONTs conservan luz PON verde, la falla está en Uplink, BNG o DWDM.',
      },
      {
        etiqueta: 'Rama Física vs Rama Lógica',
        valor: 'LOS rojo / dBm mal → planta externa y limpieza. PON verde / dBm OK → service-port, VLAN y sesión NE40E.',
      },
      {
        etiqueta: 'Cierre operativo estandarizado',
        valor: 'Completar el Checklist de 4 pasos antes de sustituir ONTs o recablear acometidas.',
      },
    ],
    pregunta:
      'Si varios nodos o varias OLTs de una misma zona pierden salida al mismo tiempo, pero todos los árboles PON siguen con luz verde en las ONTs, ¿en qué capa de la red está el corte? Y en un reclamo puntual, ¿qué 3 chequeos obligatorios hacés antes de cambiar una ONT?',
    respuesta:
      'En fallas zonales con luz PON verde, el corte está en el Uplink, router de borde o transporte troncal (DWDM/fibra interurbana). En campo, antes de cambiar una ONT: (1) inspección visual y limpieza, (2) medición objetiva en dBm y (3) validación lógica con NOC.',
    guion: [
      'Cerrar integrando todo lo visto en los 5 módulos: los equipos DWDM (Ciena 6500 / OSN 9800) y routers NE40E del Módulo 2, las asignaciones del Módulo 4 y el diagnóstico GPON del Módulo 5.',
      'Recorrer y tildar en vivo los 4 pasos del Checklist Operativo junto al equipo como protocolo oficial de trabajo.',
    ],
    comandosReferencia: [
      'Ciena 6500 / Huawei OSN 9800 — Capa OTN / Lambda DWDM',
      'Registro mínimo de ticket: dBm Roseta | dBm NAP | LEDs ONT | SN ONT',
    ],
  },
];
