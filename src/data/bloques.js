export const CURSO_META = {
  titulo: 'Arquitectura y Diagnóstico de Redes GPON',
  autoria: 'Capacitación Técnica GPON — Por Laureano Hernández',
  instructor: 'Laureano Hernández',
  subtitulo: 'De Core/BNG Huawei NE40E y OLT MA5800 hasta la acometida, presupuesto óptico y protocolo de intervención en campo.',
  duracionTotal: '22 min',
  totalBloques: 11,
};

export const TRAMOS_RED = [
  {
    id: 1,
    codigo: '01',
    nombre: 'Core / NE40E',
    sublabel: 'Capa 3 · BNG · Transporte',
    bloques: [1, 10],
    color: 'cyan',
  },
  {
    id: 2,
    codigo: '02',
    nombre: 'OLT MA5800',
    sublabel: 'Capa 2 · Placas · QinQ',
    bloques: [2, 8],
    color: 'emerald',
  },
  {
    id: 3,
    codigo: '03',
    nombre: 'ODN / Splitters',
    sublabel: 'Pasiva · WDM · TDMA · Conectores',
    bloques: [3, 7, 9],
    color: 'amber',
  },
  {
    id: 4,
    codigo: '04',
    nombre: 'ONT / Diagnóstico',
    sublabel: 'Acometida · dBm · Checklist',
    bloques: [4, 5, 6, 11],
    color: 'emerald',
  },
];

export const BLOQUES = [
  {
    id: 1,
    tiempo: '00:00 - 02:00',
    titulo: 'Arquitectura de red: Del Core al Acceso (NE40E y MA5800)',
    tramo: 1,
    componenteVisual: 'topology',
    resumenSpecs:
      'Core/MPLS → NE40E (BNG / Capa 3: PPPoE/IPoE, RADIUS, IP/CGNAT, QoS) → MA5800 (OLT / Capa 2: VLANs QinQ, acceso óptico).',
    specs: [
      { etiqueta: 'Core / MPLS', valor: 'Enrutamiento troncal, salida a Internet y tránsito BGP/MPLS.' },
      {
        etiqueta: 'Huawei NE40E (BNG / L3)',
        valor: 'Terminación de sesiones PPPoE/IPoE, autenticación contra RADIUS, asignación IP/CGNAT y políticas QoS.',
      },
      {
        etiqueta: 'Huawei MA5800 (OLT / L2)',
        valor: 'Agregación de capa 2, etiquetado VLANs QinQ y conversión eléctrico-óptica del árbol PON.',
      },
      {
        etiqueta: 'Frontera de responsabilidad',
        valor: 'La OLT domina el sincronismo óptico GPON; el BNG controla la conectividad IP y sesiones de usuario.',
      },
    ],
    pregunta:
      'Si se cae el enlace entre el router de borde (NE40E) y la OLT (MA5800), ¿qué pasa con la luz en la fibra hacia la calle? ¿La ONT del cliente sigue sincronizada o pierde señal óptica?',
    respuesta:
      'La luz en el árbol PON sigue presente porque la genera el SFP de la OLT, pero el cliente pierde navegación e IP al caerse la salida hacia el BNG.',
    guion: [
      'Arrancar ubicando los dos grandes dominios de la red FTTH: el plano de enrutamiento/suscriptor en el Huawei NE40E (BNG, Capa 3) y el plano de acceso óptico/conmutación en la Huawei MA5800 (OLT, Capa 2).',
      'Recalcar que la OLT NO asigna IPs públicas ni autentica usuarios PPPoE contra RADIUS; su trabajo es concentrar los árboles PON, encapsular el tráfico en VLANs QinQ (S-VLAN + C-VLAN) y entregarlo por el Uplink al NE40E.',
      'Usar el diagrama superior para señalar exactamente el tramo NE40E ↔ MA5800 antes de lanzar la pregunta de debate. Muchos técnicos asocian "sin internet" con "sin luz": este bloque rompe ese sesgo desde el minuto cero.',
    ],
    comandosReferencia: [
      'MA5800> display board 0',
      'NE40E> display access-user summary',
    ],
  },
  {
    id: 2,
    tiempo: '02:00 - 04:00',
    titulo: 'Interconexión en central: Placas, módulos SFP y patchcords',
    tramo: 2,
    componenteVisual: 'central-sfp',
    resumenSpecs:
      'Uplink (MPLA/MPLB, SFP+ 10GBASE-LR/ER, Eth-Trunk LACP, patchcord dúplex LC/UPC azul). Acceso PON (GPHF/GPSF, SFP GPON Class B+/C+, patchcord símplex SC/UPC azul a SC/APC verde).',
    specs: [
      {
        etiqueta: 'Placa Control/Uplink (MPLA/MPLB)',
        valor: 'Módulos SFP+ 10GBASE-LR/ER en agregación Eth-Trunk LACP con patchcord dúplex LC/UPC (azul, 2 hilos).',
      },
      {
        etiqueta: 'Placas de Servicio PON (GPHF/GPSF)',
        valor: '16 puertos GPON con transceivers SFP GPON Class B+ / C+ operando en un único hilo de fibra.',
      },
      {
        etiqueta: 'Patchcord OLT → ODF',
        valor: 'Símplex híbrido SC/UPC (azul) en el módulo SFP PON hacia SC/APC (verde) en el panel ODF de planta externa.',
      },
      {
        etiqueta: 'Regla de central',
        valor: 'Nunca forzar un conector SC/APC verde dentro de un SFP GPON diseñado para pulido SC/UPC azul.',
      },
    ],
    pregunta:
      '¿Qué diferencia física y funcional hay entre el SFP y el patchcord que usamos en el Uplink hacia el router y los que usamos en la placa PON hacia la calle?',
    respuesta:
      'El Uplink trabaja con enlace Ethernet dúplex (2 hilos: Tx/Rx), mientras que el puerto PON trabaja en símplex bidireccional (1 solo hilo por donde viajan bajada y subida).',
    guion: [
      'Mostrar físicamente la diferencia entre el chasis de la MA5800: las placas centrales de control/conmutación (MPLA/MPLB) concentran los Uplinks 10GE/40GE hacia el NE40E usando Eth-Trunk con LACP para redundancia y capacidad.',
      'En el Uplink usamos SFP+ 10GBASE-LR (10 km) o ER (40 km) con patchcords dúplex LC/UPC azules: un pelo transmite (Tx) y el otro recibe (Rx).',
      'En las placas de servicio GPHF o GPSF usamos SFP GPON (B+ o C+) que integran un diplexor WDM interno: entran y salen dos longitudes de onda por un solo hilo con patchcord símplex SC/UPC (lado SFP) a SC/APC (lado ODF).',
    ],
    comandosReferencia: [
      'MA5800> display interface eth-trunk 1',
      'MA5800(config-if-gpon-0/1)> display port state 0',
    ],
  },
  {
    id: 3,
    tiempo: '04:00 - 06:00',
    titulo: 'Red de Distribución Óptica (ODN): Longitudes de onda y splitters',
    tramo: 3,
    componenteVisual: 'odn-wdm',
    resumenSpecs:
      'Red 100% pasiva (G.652D/G.657A). Multiplexación WDM: Downstream 1490 nm / Upstream 1310 nm. Atenuación por división: 1:8 (~10.5 dB) / 1:64 (~20.5 dB).',
    specs: [
      {
        etiqueta: 'Medio físico (100% Pasivo)',
        valor: 'Fibra monomodo ITU-T G.652D (troncal/distribución) y G.657A (baja sensibilidad a curvatura en drop). Sin energía en calle.',
      },
      {
        etiqueta: 'Multiplexación WDM',
        valor: 'Downstream (OLT → ONT) en 1490 nm (2.488 Gbps) y Upstream (ONT → OLT) en 1310 nm (1.244 Gbps) sobre el mismo hilo.',
      },
      {
        etiqueta: 'Atenuación de Splitters PLC',
        valor: '1:8 ≈ 10.5 dB · 1:16 ≈ 13.5 dB · 1:32 ≈ 17.0 dB · 1:64 (cascada 1:8 + 1:8) ≈ 20.5 a 21 dB.',
      },
      {
        etiqueta: 'Impacto en diseño',
        valor: 'Cada salto de potencia (duplicar salidas) cuesta ~3.2 a 3.5 dB reales considerando pérdida por inserción y uniformidad.',
      },
    ],
    pregunta:
      'Si pasamos de un splitter 1:8 a una cascada de 1:64, ¿por qué tenemos que mirar con lupa la distancia y los conectores antes de habilitar clientes?',
    respuesta:
      'Al ser elementos pasivos sin amplificación eléctrica, cada división reparte y atenúa la potencia óptica; sumar divisiones reduce el margen disponible del presupuesto de potencia.',
    guion: [
      'Enfatizar la gran ventaja y restricción de GPON: la ODN entre la central y el cliente no tiene ningún equipo activo ni alimentación eléctrica. Todo se sostiene con la potencia óptica que entrega el láser del SFP.',
      'Explicar WDM sin rodeos: 1490 nm baja y 1310 nm sube simultáneamente por el mismo núcleo de 9 micrones sin interferirse entre sí gracias a filtros ópticos internos.',
      'Resaltar el salto logarítmico en dB: un splitter 1:64 consume ~20.5 dB por sí solo. Si partimos de un Class B+ (presupuesto máximo 28 dB), apenas nos quedan ~7.5 dB para toda la fibra, fusiones, conectores y margen de envejecimiento.',
    ],
    comandosReferencia: [
      'ITU-T G.984.2 — GPON Physical Media Dependent (PMD)',
      'DS: 1490 nm (2.488 Gbps) | US: 1310 nm (1.244 Gbps)',
    ],
  },
  {
    id: 4,
    tiempo: '06:00 - 08:00',
    titulo: 'Tramo final: Acometida y operación de la ONT',
    tramo: 4,
    componenteVisual: 'ont-provisioning',
    resumenSpecs:
      'NAP (SC/APC) → Cable Drop → Roseta SC/APC → ONT. Etapas: 1) Detección portadora 1490 nm y sincronismo, 2) Autenticación por Serial Number (SN) / PLOAM y descarga de ont-lineprofile y ont-srvprofile vía OMCI.',
    specs: [
      {
        etiqueta: 'Cadena física final',
        valor: 'Caja NAP (puerto SC/APC) → Cable Drop G.657A → Roseta óptica SC/APC → Patchcord SC/APC → ONT.',
      },
      {
        etiqueta: 'Etapa 1 — Sincronismo físico',
        valor: 'La ONT detecta la portadora óptica 1490 nm, ajusta fase/reloj y entra en proceso de Ranging (medición de distancia).',
      },
      {
        etiqueta: 'Etapa 2 — Autenticación GPON',
        valor: 'Registro en la OLT mediante Serial Number (SN) o contraseña PLOAM (estado O5 — Operation State).',
      },
      {
        etiqueta: 'Etapa 3 — Gestión OMCI',
        valor: 'La OLT inyecta ont-lineprofile (T-CONT, GEM, DBA) y ont-srvprofile (puertos Ethernet, VLAN, WiFi/VoIP) vía OMCI.',
      },
    ],
    pregunta:
      'Cuando enchufamos una ONT nueva en la casa del cliente, ¿qué necesita para quedar operativa además de recibir buena luz?',
    respuesta:
      'Que la OLT la reconozca/autentique (por Serial Number o contraseña) y le asigne su configuración de servicio.',
    guion: [
      'Recorrer el tramo exacto desde la caja NAP en poste/fachada hasta el escritorio del cliente: conector SC/APC en NAP, tendido de cable drop respetando herrajes de retención, roseta óptica y patchcord hacia la ONT.',
      'Separar claramente "tener señal óptica" de "estar aprovisionada": el LED PON parpadeando suele indicar que detectó 1490 nm pero aún no completó registro SN/PLOAM en la MA5800.',
      'Explicar el rol de OMCI (ONT Management and Control Interface): es el canal de control por donde la OLT programa los perfiles `ont-lineprofile` y `ont-srvprofile` en la ONT sin tocar su interfaz web local.',
    ],
    comandosReferencia: [
      'MA5800(config-if-gpon-0/1)> display ont autofind all',
      'MA5800(config-if-gpon-0/1)> ont add 0 sn-auth 48575443XXXX omci ont-lineprofile-id 10 ont-srvprofile-id 10',
    ],
  },
  {
    id: 5,
    tiempo: '08:00 - 10:00',
    titulo: 'Presupuesto óptico y lectura de niveles en dBm',
    tramo: 4,
    componenteVisual: 'optical-simulator',
    resumenSpecs:
      'Class B+ (28 dB max) / Class C+ (32 dB max). Rx ONT: Saturación > -8 dBm | Óptimo -15 a -24 dBm | Alerta -25 a -27 dBm | Crítico < -28 dBm.',
    specs: [
      {
        etiqueta: 'SFP GPON Class B+',
        valor: 'Tx OLT: +1.5 a +5 dBm (típico +3 dBm) · Sensibilidad Rx OLT: -28 dBm · Presupuesto máximo: 28 dB.',
      },
      {
        etiqueta: 'SFP GPON Class C+',
        valor: 'Tx OLT: +3 a +7 dBm (típico +5 dBm) · Sensibilidad Rx OLT: -32 dBm · Presupuesto máximo: 32 dB.',
      },
      {
        etiqueta: 'Umbrales Rx en ONT',
        valor: 'Saturación: > -8 dBm · Óptimo: -15 a -24 dBm · Alerta: -25 a -27 dBm · Crítico / LOS: < -28 dBm.',
      },
      {
        etiqueta: 'Pérdidas típicas ODN',
        valor: 'Fibra 1310/1490 nm ≈ 0.35 dB/km · Conector acoplado ≈ 0.5 dB · Empalme por fusión ≈ 0.1 dB.',
      },
    ],
    pregunta:
      'Si van a un domicilio y ven que la ONT recibe -29 dBm (o por debajo del umbral recomendado), pero el cliente todavía navega lento o con cortes, ¿lo dejan así o intervienen? ¿Por qué?',
    respuesta:
      'Está operando al borde de la sensibilidad del receptor; cualquier mínima variación térmica, movimiento de cable o suciedad lo va a dejar fuera de servicio.',
    guion: [
      'Aclarar siempre la diferencia de unidades: dBm es potencia absoluta referida a 1 mW (se mide con Power Meter), mientras que dB es atenuación o ganancia relativa (lo que resta un splitter, un empalme o un kilómetro de fibra).',
      'Usar el Simulador de Presupuesto Óptico en vivo con la audiencia: probar primero un escenario estándar (Class B+, splitter 1:32, 4 km) y luego forzar un 1:64 a 16 km para ver caer la aguja a zona ámbar/roja, y mostrar cómo cambiar a Class C+ recupera 2 dB (y 4 dB de presupuesto total).',
      'Subrayar el peligro silencioso de dejar instalaciones en -28/-29 dBm: genera errores FEC/BIP, microcortes en horas pico o noches frías y reclamos reincidentes garantizados.',
    ],
    comandosReferencia: [
      'MA5800(config-if-gpon-0/1)> display ont optical-info 0 12',
      'Rx optical power(dBm) : -19.42 | OLT Rx ONT optical power(dBm) : -21.15',
    ],
  },
  {
    id: 6,
    tiempo: '10:00 - 12:00',
    titulo: 'Metodología de diagnóstico: Separar capa física de capa lógica',
    tramo: 4,
    componenteVisual: 'diagnostic-branches',
    resumenSpecs:
      'Rama Física (LOS rojo / dBm fuera de rango → patchcord, roseta, drop, NAP, troncal, SFP). Rama Lógica (PON verde fijo / dBm OK → service-port, VLAN, perfil, BNG).',
    specs: [
      {
        etiqueta: 'Rama Física (Capa 1)',
        valor: 'LED LOS rojo o potencia fuera de rango → revisar patchcord, roseta, acometida drop, puerto NAP, cable troncal o SFP.',
      },
      {
        etiqueta: 'Rama Lógica (Capas 2 y 3)',
        valor: 'LED PON verde fijo y dBm en rango óptimo → auditar service-port, VLAN QinQ, perfil de velocidad y sesión en BNG NE40E.',
      },
      {
        etiqueta: 'Principio de acotamiento',
        valor: 'Nunca cambiar equipamiento a ciegas: primero clasificar si afecta a 1 cliente, 1 caja NAP completa o todo el puerto PON.',
      },
      {
        etiqueta: 'Telemetría cruzada',
        valor: 'Contrastar la medición del Power Meter en campo con el comando display ont optical-info y el estado de vecinos en la misma NAP.',
      },
    ],
    pregunta:
      'Entra un reclamo de un solo cliente sin servicio en una caja NAP donde otros 7 vecinos funcionan perfecto. ¿Por dónde arrancan a revisar y qué descartan de entrada?',
    respuesta:
      'Se descarta el puerto PON de la OLT y el cable troncal hasta esa NAP; el foco está en la boca puntual del splitter, la acometida, la roseta/conector o la ONT del cliente.',
    guion: [
      'Este es el bloque que más tiempo ahorra en la operación diaria: dividir el árbol de fallas en dos mundos completamente distintos según el estado óptico real.',
      'Si el LED LOS está encendido o el Power Meter marca -31 dBm, el NOC no va a resolver nada reiniciando sesiones PPPoE. A la inversa, si la luz está fija en -19 dBm y PON estable, cambiar el cable drop es perder dos horas.',
      'Destacar la potencia del diagnóstico por descarte en el escenario de la pregunta: si 7 vecinos en el mismo splitter 1:8 están online, toda la troncal y el puerto GPHF están validados al instante.',
    ],
    comandosReferencia: [
      'MA5800(config-if-gpon-0/1)> display ont info 0 all',
      'MA5800> display ont failed-info 0/1/0',
    ],
  },
  {
    id: 7,
    tiempo: '12:00 - 14:00',
    titulo: 'Acceso al medio en GPON: Broadcast, AES-128 y TDMA',
    tramo: 3,
    componenteVisual: 'tdma-rogue',
    resumenSpecs:
      'Bajada 1490 nm en Broadcast encriptado con AES-128 (filtrado por GEM Port). Subida 1310 nm por TDMA (ventanas de tiempo asignadas por la OLT). Falla crítica: Rogue ONT.',
    specs: [
      {
        etiqueta: 'Downstream 1490 nm (Broadcast)',
        valor: 'La OLT emite un único flujo hacia todas las ONTs del splitter; cada ONT filtra su GEM Port y descifra con su clave AES-128.',
      },
      {
        etiqueta: 'Upstream 1310 nm (TDMA)',
        valor: 'Acceso múltiple por división de tiempo: la OLT asigna ventanas estrictas (BWmap / DBA) para evitar colisiones ópticas.',
      },
      {
        etiqueta: 'Láser en modo ráfaga (Burst Mode)',
        valor: 'La ONT solo enciende su transmisor láser de 1310 nm durante los microsegundos exactos autorizados por la OLT.',
      },
      {
        etiqueta: 'Falla crítica: Rogue ONT',
        valor: 'Una ONT con falla de hardware/láser que transmite en continuo sobre 1310 nm ciega al receptor de la OLT para todo el árbol.',
      },
    ],
    pregunta:
      '¿Qué pasa en todo un árbol PON si una ONT en la casa de un cliente queda defectuosa y emite luz de forma continua en lugar de respetar su turno TDMA?',
    respuesta:
      'Esa ONT ("rogue ONT") pisa las ráfagas de subida de todos los demás vecinos del mismo puerto PON y tumba o degrada a todo el árbol.',
    guion: [
      'Explicar la asimetría fundamental del medio compartido: en bajada (1490 nm) la luz llega físicamente a todos los domicilios por igual; la privacidad se garantiza con cifrado AES-128 por ONT y filtrado de GEM Port.',
      'En subida (1310 nm) el desafío es físico: si dos ONTs disparan luz al mismo tiempo, las ráfagas se superponen en el splitter y la OLT recibe ruido ininteligible.',
      'Activar el switch "Simular Rogue ONT" DESPUÉS del debate para que el equipo visualice cómo un único transmisor trabado en emisión continua satura el upstream y provoca caída masiva (LOSi/LOFi) de vecinos que tienen excelente potencia en 1490 nm.',
    ],
    comandosReferencia: [
      'MA5800(config-if-gpon-0/1)> display port rogue-ont-detect 0',
      'MA5800(config-if-gpon-0/1)> port 0 rogue-ont-detect enable',
    ],
  },
  {
    id: 8,
    tiempo: '14:00 - 16:00',
    titulo: 'Capa lógica: Service-Port, VLANs QinQ y autenticación en BNG',
    tramo: 2,
    componenteVisual: 'logical-stack',
    resumenSpecs:
      'Puerto LAN/WiFi → GEM Port / T-CONT (DBA) → Service-Port (C-VLAN + S-VLAN QinQ) → Uplink MA5800 → Sesión PPPoE/IPoE en NE40E (RADIUS).',
    specs: [
      {
        etiqueta: 'Encapsulación GPON',
        valor: 'El tráfico del cliente (LAN/WiFi) se mapea a un GEM Port y se transporta dentro de un T-CONT regulado por perfil DBA.',
      },
      {
        etiqueta: 'Service-Port y QinQ (802.1ad)',
        valor: 'La OLT vincula el GEM Port a un service-port aplicando doble etiquetado: C-VLAN (servicio/cliente) dentro de S-VLAN (OLT/zona).',
      },
      {
        etiqueta: 'Conmutación hacia Uplink',
        valor: 'La MA5800 entrega las tramas QinQ por el Eth-Trunk hacia la subinterfaz correspondiente del Huawei NE40E.',
      },
      {
        etiqueta: 'Autenticación BNG + RADIUS',
        valor: 'El NE40E valida credenciales PPPoE o circuito Option-82 en IPoE contra RADIUS, entrega IP y aplica el perfil de ancho de banda.',
      },
    ],
    pregunta:
      'Llegan a un reclamo, la luz PON en la ONT está fija en verde y la potencia medida es -18 dBm, pero no hay internet. ¿Qué le piden verificar al NOC o qué revisan en la configuración?',
    respuesta:
      'Estado de aprovisionamiento de la ONT, VLAN asignada en el service-port, perfil de velocidad y sesión PPPoE/IPoE en el router de borde.',
    guion: [
      'Seguir el viaje lógico de un paquete desde el router/ONT hasta el BNG: LAN/WiFi → GEM Port → T-CONT → Service-Port → S-VLAN/C-VLAN → Eth-Trunk → NE40E.',
      'Explicar por qué en campo es clave hablar el mismo idioma que el NOC: cuando la potencia es -18 dBm y el LED PON está fijo, la capa óptica ya está validada. Hay que pedir verificación de `display service-port`, aprendizaje de MAC en la OLT y logs de autenticación en RADIUS/NE40E.',
      'Mencionar errores clásicos: service-port faltante o en estado down, VLAN de servicio incorrecta, cuenta suspendida/bloqueada en RADIUS o falta de sincronía entre el perfil DBA y el plan comercial.',
    ],
    comandosReferencia: [
      'MA5800> display service-port port 0/1/0 ont 12',
      'NE40E> display access-user username cliente@isp.net',
    ],
  },
  {
    id: 9,
    tiempo: '16:00 - 18:00',
    titulo: 'Buenas prácticas físicas: Conectores, limpieza y radios de curvatura',
    tramo: 3,
    componenteVisual: 'apc-upc',
    resumenSpecs:
      'Núcleo monomodo: 9 micrones. Regla: Inspeccionar → Limpiar (One-Click) → Conectar. Prohibido mezclar SC/APC (8°) con SC/UPC (0°). Cuidar macrocurvaturas (críticas en 1490 nm).',
    specs: [
      {
        etiqueta: 'Escala real del núcleo',
        valor: 'El núcleo monomodo mide apenas 9 μm (un cabello humano mide ~70 μm). Una mota de polvo o grasa cutánea bloquea el haz.',
      },
      {
        etiqueta: 'Protocolo de conexión',
        valor: 'Inspeccionar → Limpiar en seco con lápiz One-Click / cassette → Conectar. Nunca limpiar con ropa ni soplar.',
      },
      {
        etiqueta: 'Incompatibilidad APC vs UPC',
        valor: 'SC/APC (verde, pulido angular 8°, RL > 60 dB) vs SC/UPC (azul, pulido plano 0°, RL > 50 dB). Prohibido mezclarlos.',
      },
      {
        etiqueta: 'Radios de curvatura',
        valor: 'Las macrocurvaturas provocan fuga de luz mucho más severa en 1490 nm (bajada) que en 1310 nm: el enlace cae por atenuación asimétrica.',
      },
    ],
    pregunta:
      '¿Por qué un conector SC/APC (verde) nunca debe mezclarse con un SC/UPC (azul), y qué pasa si los conectamos igual?',
    respuesta:
      'El pulido en ángulo de 8° vs. pulido plano deja un espacio de aire que genera alta atenuación, reflexiones que dañan el enlace y hasta deformación física en las férulas.',
    guion: [
      'Usar el corte lateral interactivo para comparar primero un acople SC/APC ↔ SC/APC (la luz reflejada en el empalme de 8° rebota hacia el revestimiento y no vuelve al láser) frente a SC/UPC ↔ SC/UPC.',
      'Luego activar la vista de "Mezcla SC/APC + SC/UPC": mostrar el triángulo de aire (air gap) que queda entre la férula inclinada a 8° y la plana de 0°, causando pérdidas inmediatas de 4 a 6+ dB, altísima reflexión hacia el SFP y aplastamiento del borde cerámico.',
      'Reforzar el dato de macrocurvaturas: una grampa mal clavada o un doblez cerrado en la roseta puede atenuar 0.5 dB en 1310 nm pero más de 5 dB en 1490 nm.',
    ],
    comandosReferencia: [
      'SC/APC (Verde): Angled Physical Contact 8° | ORL ≥ 60 dB',
      'SC/UPC (Azul): Ultra Physical Contact 0° | ORL ≥ 50 dB',
    ],
  },
  {
    id: 10,
    tiempo: '18:00 - 20:00',
    titulo: 'Integración con Transporte: De la OLT a la red DWDM/OTN',
    tramo: 1,
    componenteVisual: 'dwdm-transport',
    resumenSpecs:
      'MA5800 (Nodo Remoto) → Transponder DWDM (Ciena 6500 / Huawei OSN 9800) → Fibra interurbana → NE40E (Central).',
    specs: [
      {
        etiqueta: 'OLT en Nodo Remoto',
        valor: 'La MA5800 distribuida en localidad o subcentral agrega localmente los árboles GPON y entrega Uplinks de 10G/100G.',
      },
      {
        etiqueta: 'Capa de Transporte DWDM/OTN',
        valor: 'Equipos como Ciena 6500 o Huawei OSN 9800 multiplexan decenas de longitudes de onda (lambdas) sobre un mismo par interurbano.',
      },
      {
        etiqueta: 'Fibra interurbana + Amplificación',
        valor: 'Enlaces de larga distancia (decenas o cientos de km) protegidos por anillos/caminos redundantes hacia el Core central.',
      },
      {
        etiqueta: 'Diagnóstico de fallas masivas',
        valor: 'Si caen múltiples OLTs simultáneamente pero sus árboles GPON mantienen portadora óptica, el evento es de Transporte/Uplink.',
      },
    ],
    pregunta:
      'Si varios nodos o varias OLTs de una misma zona pierden salida al mismo tiempo, pero todos los árboles PON siguen con luz verde en las ONTs, ¿en qué capa de la red está el corte?',
    respuesta:
      'En el enlace de Uplink, el router de borde/agregación o la red de transporte troncal (DWDM/fibra interurbana) que une los nodos.',
    guion: [
      'Ampliar la mirada más allá de la central única: en redes reales de ISP/Telco, muchas MA5800 están desplegadas en nodos remotos a decenas de kilómetros del NE40E.',
      'Allí entra el transporte óptico DWDM/OTN (por ejemplo Ciena 6500 o Huawei OSN 9800), que transporta los lambdas de 10G/100G de múltiples OLTs por una misma fibra troncal interurbana.',
      'Conectar este cierre con el Bloque 1: un corte de fibra interurbana o falla en un transponder DWDM deja a miles de clientes sin navegación, pero los LEDs PON locales en las casas siguen en verde fijo porque la MA5800 local sigue alimentada y transmitiendo.',
    ],
    comandosReferencia: [
      'Ciena 6500 / Huawei OSN 9800 — Capa OTN / Lambda DWDM',
      'NE40E> display bgp peer | display interface 100GE',
    ],
  },
  {
    id: 11,
    tiempo: '20:00 - 22:00',
    titulo: 'Protocolo de intervención: Checklist operativo del técnico',
    tramo: 4,
    componenteVisual: 'field-checklist',
    resumenSpecs:
      '1) Inspección visual, radios y limpieza de conectores. 2) Medición objetiva de potencia en dBm. 3) Acotamiento de alcance (1 cliente vs. NAP vs. OLT). 4) Validación lógica con NOC (service-port / sesión NE40E).',
    specs: [
      {
        etiqueta: 'Paso 1 — Física y limpieza',
        valor: 'Inspección visual de conectores, verificación de radios de curvatura en roseta/drop y limpieza con One-Click antes de reconectar.',
      },
      {
        etiqueta: 'Paso 2 — Medición objetiva',
        valor: 'Lectura real con Optical Power Meter en 1490 nm (roseta y NAP si aplica), registrando el valor exacto en dBm.',
      },
      {
        etiqueta: 'Paso 3 — Acotamiento de alcance',
        valor: 'Determinar si la falla es puntual (1 cliente), de distribución (toda la NAP) o troncal/puerto (múltiples NAPs / OLT).',
      },
      {
        etiqueta: 'Paso 4 — Validación con NOC',
        valor: 'Con capa física confirmada en rango, escalar o validar con NOC el service-port en MA5800 y la sesión PPPoE/IPoE en NE40E.',
      },
    ],
    pregunta:
      'Antes de cambiar una ONT o pedir recablear una acometida en campo, ¿cuáles son los 3 chequeos obligatorios en orden?',
    respuesta:
      '(1) Inspección visual/limpieza de conectores y patchcords, (2) medición de potencia óptica en dBm, y (3) validación lógica de estado/aprovisionamiento con soporte/NOC.',
    guion: [
      'Cerrar la capacitación bajando toda la arquitectura a un protocolo repetible en cada visita técnica.',
      'Recorrer en vivo el Checklist Operativo interactivo tildando cada paso con los participantes, haciendo foco en que el orden NO es arbitrario: medir antes de limpiar da lecturas falsas, y escalar al NOC sin el valor en dBm frena el diagnóstico.',
      'Agradecer al equipo técnico y abrir espacio breve de consultas operativas reales sobre casos recientes en la red.',
    ],
    comandosReferencia: [
      'Checklist obligatorio pre-reemplazo de ONT / pre-recableado',
      'Registro mínimo de ticket: dBm Roseta | dBm NAP | Estado LEDs | SN ONT',
    ],
  },
];
