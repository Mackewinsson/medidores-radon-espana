import type { NichePageData } from "@/types/seo";

const sharedDatePublished = "2026-12-06";
const sharedDateModified = "2026-12-06";

const sharedComparisonTable: NichePageData["comparisonTable"] = {
  caption: "Comparativa real de medidores de radón y dosímetros homologados en España (EUR)",
  headers: [
    "Modelo / Sistema",
    "Tipo de sensor",
    "Precio España (€)",
    "Tiempo primera lectura",
    "¿Válido CTE DB HS6?",
    "Uso recomendado",
  ],
  rows: [
    {
      cells: [
        "Airthings Corentium Home",
        "Espectrometría alfa pasiva",
        "179 – 209 €",
        "24 horas",
        "No (orientativo)",
        "Control doméstico continuo sin app",
      ],
      highlighted: true,
    },
    {
      cells: [
        "Ecosense EcoQube (EQ100)",
        "Cámara de ionización pulsada",
        "189 – 229 €",
        "10 minutos",
        "No (orientativo)",
        "Cribado rápido Wi-Fi y alertas móvil",
      ],
    },
    {
      cells: [
        "Airthings View Plus",
        "Espectrometría alfa + CO₂/PM",
        "279 – 319 €",
        "24 horas",
        "No (orientativo)",
        "Viviendas completas con domótica",
      ],
    },
    {
      cells: [
        "RadonEye RD200",
        "Cámara de ionización pulsada",
        "195 – 249 €",
        "10 – 60 min",
        "No (orientativo)",
        "Inspecciones rápidas en sótanos",
      ],
    },
    {
      cells: [
        "Dosímetros CR-39 (Lab. ENAC)",
        "Trazas nucleares pasivas",
        "85 – 150 € / punto",
        "3 meses exposición",
        "Sí (ISO/IEC 17025)",
        "Licencia de obra, empresa y CSN",
      ],
    },
  ],
  footnote:
    "Precios verificados en EUR en distribuidores de España. Aviso técnico: dispositivos domóticos como sirenas Z-Wave (ej. Aeotec Siren 6) o sensores genéricos de CO₂/TVOC no detectan gas radón.",
};

export const homePageData: NichePageData = {
  slug: "",
  title: "Medidores de Radón Homologados en España: Precios y CTE DB HS6 (2026)",
  metaDescription:
    "Comparativa técnica de medidores de radón en España (150–300 €), medición homologada CTE DB HS6 (300 Bq/m³), zonas CSN y precios reales de mitigación.",
  kicker: "Guía Técnica España · Normativa CTE DB HS6 & CSN",
  h1: "Medidores de radón homologados en España: precios reales, comparativa y normativa CTE",
  keyMetricBadge: "Límite CTE: 300 Bq/m³ · Equipos 150 – 300 €",
  directAnswer:
    "Un medidor digital fiable de radón cuesta entre 150 y 300 € en España, mientras una medición homologada CTE DB HS6 con dosímetros ENAC oscila entre 170 y 300 € por dos estancias. El límite legal español es 300 Bq/m³ frente a los 100 Bq/m³ recomendados por la OMS. Si se supera, la mitigación por despresurización cuesta de 1.200 a 3.300 €.",
  datePublished: sharedDatePublished,
  dateModified: sharedDateModified,
  breadcrumbs: [{ label: "Inicio", href: "/" }],
  showCalculator: true,
  serviceOffer: {
    name: "Medición homologada de radón CTE DB HS6 y mitigación en España",
    description:
      "Suministro de medidores digitales, campañas acreditadas ISO/IEC 17025 con dosímetros CR-39 y sistemas de despresurización del terreno.",
    lowPrice: 150,
    highPrice: 3300,
    priceCurrency: "EUR",
    unitText: "servicio o equipo",
    areaServed: [
      "Galicia",
      "Madrid Sierra",
      "Extremadura",
      "Castilla y León",
      "Cataluña",
      "Asturias",
      "Andalucía",
    ],
  },
  comparisonTable: sharedComparisonTable,
  sections: [
    {
      heading: "Diferencia entre detector digital doméstico y medición homologada CTE DB HS6",
      paragraphs: [
        "En España conviene distinguir entre el seguimiento doméstico y la certificación legal. Los detectores electrónicos continuos de cámara de ionización o espectrometría alfa (150–300 €) sirven para vigilar variaciones horarias en sótanos y dormitorios en planta baja sin cuotas.",
        "Sin embargo, el Código Técnico de la Edificación (CTE DB HS6) y el RD 1029/2022 exigen ensayos con detectores pasivos de trazas (CR-39 o electret) expuestos al menos tres meses y leídos por un laboratorio acreditado según ISO/IEC 17025 por ENAC.",
      ],
      bullets: [
        "Evita falsos listados automáticos: una sirena domótica Z-Wave o un medidor de CO₂/TVOC no mide partículas alfa de radón-222.",
        "Exige siempre lectura en Bq/m³ (no en pCi/L estadounidenses; 1 pCi/L equivale a 37 Bq/m³).",
        "En zonas CSN II (Galicia, Sierra de Madrid, Extremadura, Castilla y León), mide siempre durante otoño o invierno para evitar subestimar picos.",
      ],
    },
    {
      heading: "Niveles de referencia de gas radón en España (Bq/m³) y cuándo actuar",
      paragraphs: [
        "La acumulación de gas radón procedente de suelos graníticos y rocas metamórficas entra en las viviendas a través de juntas de solera, pasos de tuberías y muros enterrados. Conocer el umbral en Bq/m³ define el coste de actuación.",
      ],
      bullets: [
        "Menos de 100 Bq/m³: nivel objetivo recomendado por la Organización Mundial de la Salud; basta con ventilación natural habitual.",
        "Entre 100 y 300 Bq/m³: zona de vigilancia; mejora la estanqueidad de arquetas, sella grietas en sótano y aumenta el intercambio de aire.",
        "Más de 300 Bq/m³: supera el nivel de referencia del CTE DB HS6 y del CSN; es necesario instalar ventilación mecánica controlada o despresurización del terreno (SDD).",
      ],
    },
  ],
  howTo: {
    title: "Cómo elegir y validar la medición de radón en tu inmueble",
    totalTimeIso: "P90D",
    steps: [
      {
        name: "Comprueba si tu municipio está en Zona I o Zona II del CSN",
        text: "Consulta el mapa de potencial de radón del Consejo de Seguridad Nuclear; las zonas graníticas presentan mayor probabilidad de superar los 300 Bq/m³.",
      },
      {
        name: "Realiza un cribado inicial con detector digital en planta baja o sótano",
        text: "Coloca el equipo a 50–150 cm del suelo, alejado de ventanas y radiadores, y registra la media móvil de al menos 7 a 30 días.",
      },
      {
        name: "Solicita dosímetros pasivos ENAC si necesitas validez CTE o superas 200 Bq/m³",
        text: "Expón los detectores pasivos CR-39 durante 3 meses (preferiblemente entre octubre y mayo) para obtener el certificado oficial anualizado.",
      },
      {
        name: "Ejecuta medidas correctoras si la media supera los 300 Bq/m³",
        text: "Una empresa especializada en humedades y radón dimensionará sellado de juntas, barrera antirradón o arqueta de despresurización bajo solera.",
      },
    ],
  },
  faqs: [
    {
      question: "¿Cuál es el mejor medidor de radón doméstico para España en 2026?",
      answer:
        "Para uso residencial continuo destacan Airthings Corentium Home (179–209 €) por su estabilidad con espectrometría alfa y Ecosense EcoQube (189–229 €) por lecturas rápidas cada 10 minutos vía Wi-Fi. Ambos miden en Bq/m³ sin suscripciones obligatorias.",
    },
    {
      question: "¿Un medidor digital comprado en Amazon está homologado para el CTE DB HS6?",
      answer:
        "No. Los equipos domésticos son excelentes para control continuo y verificar obras de mitigación, pero la verificación normativa del CTE DB HS6 o del RD 1029/2022 en centros de trabajo exige detectores pasivos analizados por un laboratorio acreditado ENAC ISO/IEC 17025.",
    },
    {
      question: "¿Qué diferencia hay entre Bq/m³ y pCi/L?",
      answer:
        "España y la Unión Europea utilizan becquerelios por metro cúbico (Bq/m³), mientras que EE. UU. usa picocurios por litro (pCi/L). Un pCi/L equivale exactamente a 37 Bq/m³, por lo que el límite español de 300 Bq/m³ corresponde a unos 8,1 pCi/L.",
    },
    {
      question: "¿Cuánto cuesta reducir el radón si supera los 300 Bq/m³?",
      answer:
        "Un sellado básico de grietas y paso de instalaciones ronda 400–800 €, mientras una instalación completa de despresurización del terreno con arqueta y extractor continuo cuesta entre 1.200 € y 3.300 € según superficie y tipo de cimentación.",
    },
  ],
  relatedSlugs: [
    "comparativa/mejores-medidores-radon-homologados",
    "normativa/cte-db-hs6-limite-300-bq-m3",
    "guias/como-medir-radon-en-casa-pasos",
    "mitigacion/soluciones-reducir-radon-sotano-precio",
    "zonas/galicia",
    "zonas/madrid",
  ],
};

export const nichePages: NichePageData[] = [
  {
    slug: "comparativa/mejores-medidores-radon-homologados",
    title: "Mejores Medidores de Radón en España (2026): Precios en € y Precisión",
    metaDescription:
      "Comparativa técnica de medidores de radón reales en España (150–320 €) frente a dosímetros acreditados ENAC. Sin precios en USD ni falsos sensores Z-Wave.",
    kicker: "Comparativa Hardware & Laboratorios · España",
    h1: "Mejores medidores de radón para casa y certificación homologada en España",
    keyMetricBadge: "150 – 320 € · Sensores alfa e ionización",
    directAnswer:
      "En España los mejores medidores digitales de radón cuestan entre 179 y 319 €: Airthings Corentium Home (179–209 €), Ecosense EcoQube (189–229 €) y Airthings View Plus (279–319 €). Todos miden en Bq/m³ cerca del umbral de 300 Bq/m³. Para validez oficial CTE DB HS6 hacen falta dosímetros ENAC de 85 a 150 €.",
    datePublished: sharedDatePublished,
    dateModified: sharedDateModified,
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Comparativa de medidores", href: "/comparativa/mejores-medidores-radon-homologados/" },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Comparativa y suministro de detectores de radón en España",
      description:
        "Asesoramiento en compra de detectores electrónicos en Bq/m³ y contratación de dosímetros pasivos acreditados ENAC.",
      lowPrice: 85,
      highPrice: 319,
      priceCurrency: "EUR",
      unitText: "equipo o dosímetro",
      areaServed: ["Galicia", "Madrid Sierra", "Extremadura", "Castilla y León", "Cataluña"],
    },
    comparisonTable: sharedComparisonTable,
    sections: [
      {
        heading: "Qué sensor elegir: cámara de ionización pulsada vs espectrometría alfa",
        paragraphs: [
          "Los dos principios de medida válidos en equipos domésticos de consumo son la espectrometría alfa pasiva (usada por Airthings) y la cámara de ionización pulsada (usada por Ecosense EcoQube y RadonEye RD200).",
          "La cámara de ionización entrega la primera lectura fiable en 10 a 60 minutos gracias a su alta sensibilidad (hasta 30 cuentas por hora a 37 Bq/m³), ideal para inspecciones rápidas o comprobar si funciona un extractor de mitigación. La espectrometría alfa necesita unas 24 horas iniciales pero ofrece autonomía de varios años con pilas AAA.",
        ],
        bullets: [
          "Desconfía de artículos automáticos que mezclan sirenas de alarma (como Aeotec Z-Wave Siren 6) o sensores genéricos de calidad del aire sin especificación de desintegraciones alfa.",
          "Comprueba siempre que el manual incluya calibración trazable en fábrica, rango de 0 a >3.000 Bq/m³ y unidades métricas europeas.",
        ],
      },
    ],
    howTo: {
      title: "Cómo elegir el detector adecuado según tu objetivo",
      totalTimeIso: "PT15M",
      steps: [
        {
          name: "Define si buscas autocontrol o certificado legal CTE",
          text: "Si solo quieres proteger a tu familia en un sótano o vivienda en zona granítica, elige un monitor digital continuo; si es para fin de obra o empresa, pide dosímetros pasivos ENAC.",
        },
        {
          name: "Valora la velocidad de respuesta frente a autonomía",
          text: "Elige Ecosense EcoQube o RadonEye si necesitas ver cambios rápidos tras ventilar; elige Airthings Corentium Home si prefieres olvidar cables y pilas durante 2 años.",
        },
        {
          name: "Verifica garantía europea y unidades en Bq/m³",
          text: "Compra en distribuidores con precios en EUR y garantía de 2–3 años en la UE, evitando importaciones en USD con pantallas bloqueadas en pCi/L.",
        },
      ],
    },
    faqs: [
      {
        question: "¿Sirven los medidores de calidad del aire CO₂/PM2.5 para detectar radón?",
        answer:
          "No. El radón es un gas noble radiactivo e inodoro que únicamente se detecta mediante sensores específicos de partículas alfa o dosímetros de trazas nucleares. Un sensor de CO₂, radón simulado o sirena Z-Wave no ofrece ninguna lectura real de radón.",
      },
      {
        question: "¿Cada cuánto tiempo hay que calibrar un medidor doméstico?",
        answer:
          "Los fabricantes como Airthings y Ecosense calibran el sensor en fábrica con una deriva mínima durante 5 a 10 años; no obstante, si registra valores superiores a 200 Bq/m³ de forma sostenida conviene contrastar con un dosímetro CR-39 de laboratorio.",
      },
      {
        question: "¿Cuántos medidores necesito para una casa de dos plantas?",
        answer:
          "Lo recomendable es empezar en el punto de mayor contacto con el terreno (sótano o planta baja) durante 30 días y después rotar el equipo al dormitorio principal, o bien instalar un equipo por cada planta habitada en zonas CSN II.",
      },
    ],
    relatedSlugs: [
      "normativa/cte-db-hs6-limite-300-bq-m3",
      "guias/como-medir-radon-en-casa-pasos",
      "mitigacion/soluciones-reducir-radon-sotano-precio",
    ],
  },
  {
    slug: "normativa/cte-db-hs6-limite-300-bq-m3",
    title: "Normativa Radón CTE DB HS6 en España: Límite 300 Bq/m³ y Obligaciones",
    metaDescription:
      "Guía práctica del CTE DB HS6 y RD 1029/2022 sobre gas radón en España: nivel de referencia de 300 Bq/m³, municipios Zona I y II del CSN y costes de ensayo.",
    kicker: "Normativa Vigente · CTE DB HS6 & RD 1029/2022",
    h1: "CTE DB HS6 y límite de 300 Bq/m³ de radón en España: requisitos y costes",
    keyMetricBadge: "Nivel referencia: 300 Bq/m³ · Lab ENAC",
    directAnswer:
      "El CTE DB HS6 y el Real Decreto 1029/2022 fijan en España un nivel de referencia anual de 300 Bq/m³ para viviendas y centros de trabajo. Cumplir la verificación oficial en Zona I o Zona II del CSN exige medición con dosímetros pasivos acreditados ENAC (170 a 300 € por 2 puntos) o soluciones constructivas desde 1.200 €.",
    datePublished: sharedDatePublished,
    dateModified: sharedDateModified,
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Normativa CTE DB HS6", href: "/normativa/cte-db-hs6-limite-300-bq-m3/" },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Certificación y ensayo de radón CTE DB HS6 / RD 1029/2022",
      description:
        "Campaña de medición acreditada ISO/IEC 17025 para licencias de primera ocupación, reformas integrales y prevención laboral.",
      lowPrice: 170,
      highPrice: 650,
      priceCurrency: "EUR",
      unitText: "informe completo",
      areaServed: [
        "Galicia",
        "Madrid Sierra",
        "Extremadura",
        "Castilla y León",
        "Cataluña",
        "Asturias",
        "Andalucía",
      ],
    },
    comparisonTable: {
      caption: "Exigencias del CTE DB HS6 según clasificación municipal del CSN",
      headers: [
        "Clasificación municipal",
        "Potencial CSN",
        "Medida en obra nueva / reforma",
        "Nivel límite",
        "Coste ensayo oficial (€)",
      ],
      rows: [
        {
          cells: [
            "Fuera de anexo HS6",
            "Bajo (<10% >300 Bq/m³)",
            "Sin barrera específica obligatoria",
            "300 Bq/m³",
            "150 – 220 € (opcional)",
          ],
        },
        {
          cells: [
            "Zona I (Apéndice B HS6)",
            "Medio (10%–20% >300 Bq/m³)",
            "Barrera de protección o cámara ventilada",
            "300 Bq/m³",
            "170 – 300 € (2–3 puntos)",
          ],
        },
        {
          cells: [
            "Zona II (Apéndice B HS6)",
            "Alto (>20% >300 Bq/m³)",
            "Barrera + cámara ventilada o despresurización",
            "300 Bq/m³",
            "240 – 480 € (3–4 puntos)",
          ],
          highlighted: true,
        },
      ],
      footnote:
        "En lugares de trabajo en planta baja o bajo rasante de municipios prioritarios, el RD 1029/2022 obliga además al titular de la actividad a medir la concentración media anual.",
    },
    sections: [
      {
        heading: "Qué exige exactamente el CTE DB HS6 y el RD 1029/2022",
        paragraphs: [
          "La sección HS6 'Protección frente a la exposición al radón' del Código Técnico de la Edificación aplica a edificios de nueva construcción y a rehabilitaciones o cambios de uso en municipios incluidos en el Apéndice B (Zonas I y II del CSN).",
          "Por su parte, el Real Decreto 1029/2022 obliga a empresas con locales en planta baja o bajo rasante situados en municipios de actuación prioritaria a realizar mediciones acreditadas ante un laboratorio conforme a la norma UNE-EN ISO/IEC 17025.",
        ],
      },
    ],
    howTo: {
      title: "Pasos para cumplir el CTE DB HS6 sin bloqueos en licencia",
      totalTimeIso: "P90D",
      steps: [
        {
          name: "Identifica la zona del municipio en el Apéndice B del CTE",
          text: "Confirma si la parcela pertenece a Zona I o Zona II para determinar si basta lámina antirradón o debes proyectar despresurización.",
        },
        {
          name: "Planifica la colocación de dosímetros tras cerrar la envolvente",
          text: "Una vez terminada la obra, sitúa al menos un detector por cada 100–150 m² en planta baja y estancias enterradas ocupadas.",
        },
        {
          name: "Envía las muestras a laboratorio ENAC tras 3 meses",
          text: "El laboratorio emite el certificado con la media anual estimada en Bq/m³ para anexar al Libro del Edificio o al plan de PRL.",
        },
      ],
    },
    faqs: [
      {
        question: "¿Qué pasa si una vivienda existente supera los 300 Bq/m³?",
        answer:
          "En viviendas particulares no hay sanción económica directa, pero supone un riesgo sanitario real (segunda causa de cáncer de pulmón tras el tabaco). Se recomienda reducir la concentración por debajo de 100–150 Bq/m³ mediante sellado y ventilación o SDD.",
      },
      {
        question: "¿Es obligatorio medir radón en oficinas y locales en planta baja?",
        answer:
          "Sí en municipios de actuación prioritaria designados por el CSN conforme al RD 1029/2022 y la Instrucción IS-47: las empresas con puestos en planta baja o sótano deben medir y, si superan 300 Bq/m³, mitigar e informar al CSN.",
      },
    ],
    relatedSlugs: [
      "comparativa/mejores-medidores-radon-homologados",
      "mitigacion/soluciones-reducir-radon-sotano-precio",
      "zonas/galicia",
      "zonas/madrid",
    ],
  },
  {
    slug: "guias/como-medir-radon-en-casa-pasos",
    title: "Cómo Medir el Radón en Casa Paso a Paso (Protocolo Fiable en España)",
    metaDescription:
      "Aprende dónde colocar un medidor de radón en casa, cuántos días medir, cómo interpretar los Bq/m³ según el CSN y cuánto cuesta cada método en euros.",
    kicker: "Protocolo de Medición · Uso Residencial",
    h1: "Cómo medir el gas radón en casa correctamente paso a paso",
    keyMetricBadge: "Altura: 50–150 cm · Mínimo 30–90 días",
    directAnswer:
      "Para medir el radón en casa coloca el detector en la planta habitable más baja (sótano o planta baja) a 50–150 cm del suelo y a más de 1 metro de ventanas o puertas. Una medición digital orientativa requiere 7–30 días (equipo de 150–300 €) y la homologada 90 días (85–150 €/punto) frente al límite de 300 Bq/m³.",
    datePublished: sharedDatePublished,
    dateModified: sharedDateModified,
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Cómo medir radón en casa", href: "/guias/como-medir-radon-en-casa-pasos/" },
    ],
    showCalculator: false,
    serviceOffer: {
      name: "Kit de medición de radón a domicilio en España",
      description:
        "Envío de dosímetros pasivos CR-39 o asesoramiento de ubicación con detectores digitales calibrados.",
      lowPrice: 85,
      highPrice: 300,
      priceCurrency: "EUR",
      unitText: "campaña",
      areaServed: ["Galicia", "Madrid Sierra", "Extremadura", "Castilla y León", "Cataluña"],
    },
    comparisonTable: {
      caption: "Duración y coste según el tipo de medición doméstica de radón",
      headers: ["Tipo de prueba", "Duración mínima", "Época recomendada", "Fiabilidad frente a 300 Bq/m³", "Coste (€)"],
      rows: [
        {
          cells: [
            "Cribado rápido (ionización)",
            "48 – 72 horas",
            "Todo el año (ventanas cerradas)",
            "Orientativa (picos puntuales)",
            "189 – 249 € (compra equipo)",
          ],
        },
        {
          cells: [
            "Seguimiento digital mensual",
            "30 días continuos",
            "Octubre – mayo preferible",
            "Alta para decisión doméstica",
            "179 – 319 € (compra equipo)",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Dosimetría pasiva ENAC",
            "90 días (3 meses)",
            "Otoño / invierno",
            "Máxima (certificación legal)",
            "170 – 300 € (2 puntos)",
          ],
        },
      ],
    },
    sections: [
      {
        heading: "Errores frecuentes que falsean una lectura de radón en Bq/m³",
        paragraphs: [
          "El radón fluctúa entre un 30% y un 300% del día a la noche y del verano al invierno debido a la diferencia de presión térmica (efecto chimenea) y a la lluvia que sella el terreno alrededor de la casa.",
          "Evaluar un piso solo durante una tarde ventilando en agosto arrojará cifras falsamente bajas. Mantén hábitos normales de ventilación durante 30 a 90 días y registra la media acumulada.",
        ],
      },
    ],
    howTo: {
      title: "Protocolo en 5 pasos para medir radón en tu vivienda",
      totalTimeIso: "P30D",
      steps: [
        {
          name: "Elige la estancia más cercana al terreno",
          text: "Empieza por el dormitorio en planta baja, salón sobre cámara sanitaria o sótano habitado; evita cuartos de baño o cocinas con extractores continuos.",
        },
        {
          name: "Coloca el medidor a altura de respiración",
          text: "Sitúalo sobre una estantería o mesa entre 50 y 150 cm del suelo, separado al menos 30 cm de paredes exteriores y 100 cm de ventanas.",
        },
        {
          name: "Mantén condiciones normales de uso durante 30 días",
          text: "No fuerces ni cierres la ventilación de forma artificial; los medidores digitales calculan la media de 7 días y la media de largo plazo.",
        },
        {
          name: "Compara tu media con los umbrales 100 y 300 Bq/m³",
          text: "Por debajo de 100 Bq/m³ la exposición es baja; entre 100 y 300 Bq/m³ conviene ventilar mejor; por encima de 300 Bq/m³ urge actuar.",
        },
        {
          name: "Confirma con dosímetros ENAC antes de acometer obra",
          text: "Si superas 200–300 Bq/m³, confirma el valor trimestral con laboratorio acreditado para dimensionar exactamente el sistema de mitigación.",
        },
      ],
    },
    faqs: [
      {
        question: "¿Por qué sube el radón por la noche y cuando llueve?",
        answer:
          "Cuando baja la temperatura nocturna, la calefacción interior crea una ligera depresión que succiona gas radón desde el subsuelo. Además, la lluvia satura los poros de la tierra exterior y canaliza el gas hacia los cimientos secos de la casa.",
      },
      {
        question: "¿Hay radón en pisos altos como un tercero o cuarto?",
        answer:
          "Es muy poco frecuente superar los 300 Bq/m³ en plantas altas porque el radón es más denso que el aire, salvo casos excepcionales con huecos de ascensor sin ventilar o materiales constructivos graníticos muy específicos.",
      },
    ],
    relatedSlugs: [
      "comparativa/mejores-medidores-radon-homologados",
      "normativa/cte-db-hs6-limite-300-bq-m3",
      "mitigacion/soluciones-reducir-radon-sotano-precio",
    ],
  },
  {
    slug: "mitigacion/soluciones-reducir-radon-sotano-precio",
    title: "Cómo Reducir el Radón en Sótano y Planta Baja: Soluciones y Precios (€)",
    metaDescription:
      "Precios reales en España para eliminar gas radón por encima de 300 Bq/m³: sellado de grietas (400–800 €), ventilación VMC y despresurización del terreno (1.200–3.300 €).",
    kicker: "Mitigación Técnica · Empresas de Radón y Humedades",
    h1: "Soluciones y precios reales para reducir el gas radón en sótano y vivienda",
    keyMetricBadge: "Despresurización: 1.200 – 3.300 € · Hasta -95% Bq/m³",
    directAnswer:
      "Reducir el radón por debajo de 300 Bq/m³ en un sótano o planta baja cuesta entre 400 € y 3.300 € según la concentración inicial: sellado perimetral de grietas (400–800 €), ventilación mecánica controlada VMC (1.100–2.400 €) o despresurización activa del terreno SDD (1.200–3.300 €), capaz de abatir hasta el 95 % del gas.",
    datePublished: sharedDatePublished,
    dateModified: sharedDateModified,
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Mitigación y precios", href: "/mitigacion/soluciones-reducir-radon-sotano-precio/" },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Instalación de sistemas de mitigación de gas radón en España",
      description:
        "Sellado de vías de entrada, despresurización bajo solera (SDD) y ventilación mecánica controlada con verificación post-obra en Bq/m³.",
      lowPrice: 400,
      highPrice: 3300,
      priceCurrency: "EUR",
      unitText: "instalación",
      areaServed: [
        "Galicia",
        "Madrid Sierra",
        "Extremadura",
        "Castilla y León",
        "Cataluña",
        "Asturias",
        "Andalucía",
      ],
    },
    comparisonTable: {
      caption: "Comparativa de sistemas de mitigación de radón y eficacia real en Bq/m³",
      headers: ["Solución técnica", "Cuándo se recomienda", "Reducción esperada", "Coste orientativo (€)", "Consumo eléctrico"],
      rows: [
        {
          cells: [
            "Sellado elástico de juntas y arquetas",
            "Niveles 150 – 350 Bq/m³ como complemento",
            "20 % – 40 %",
            "400 – 800 €",
            "0 € / año",
          ],
        },
        {
          cells: [
            "Ventilación mecánica por sobrepresión (VMC/CTA)",
            "Viviendas estancas de 300 – 600 Bq/m³",
            "50 % – 75 %",
            "1.100 – 2.400 €",
            "35 – 70 € / año",
          ],
        },
        {
          cells: [
            "Despresurización activa del terreno (SDD)",
            "Sótanos y plantas bajas >400 Bq/m³",
            "85 % – 97 %",
            "1.200 – 3.300 €",
            "50 – 95 € / año",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Ventilación de cámara sanitaria / forjado",
            "Viviendas sobre forjado sanitario accesible",
            "70 % – 90 %",
            "950 – 2.100 €",
            "40 – 80 € / año",
          ],
        },
      ],
    },
    sections: [
      {
        heading: "Cómo funciona la despresurización del terreno (SDD) sin demoler la casa",
        paragraphs: [
          "El sistema SDD es el estándar más eficaz recomendado por el CSN cuando se superan ampliamente los 300 Bq/m³. Consiste en practicar una pequeña arqueta o perforación bajo la solera o en el perímetro exterior y conectar un tubo estanco hacia cubierta con un extractor continuo de bajo consumo.",
          "Al generar una presión ligeramente negativa bajo el suelo respecto al interior de la vivienda, el gas radón es aspirado directamente hacia el exterior antes de que penetre por fisuras o capilaridad.",
        ],
      },
    ],
    howTo: {
      title: "Proceso habitual de una obra de mitigación de radón",
      totalTimeIso: "P2D",
      steps: [
        {
          name: "Inspección de presión y vías de entrada",
          text: "El técnico verifica los valores previos en Bq/m³, el tipo de solera o cámara sanitaria y los puntos de paso de acometidas.",
        },
        {
          name: "Sellado de grietas, arquetas y juntas perimetrales",
          text: "Se sellan pasos de tuberías y juntas suelo-pared con masillas de poliuretano elásticas para evitar fugas de aire climatizado.",
        },
        {
          name: "Ejecución de arqueta SDD o unidad de ventilación",
          text: "En 1 o 2 jornadas de trabajo limpio se instala la conducción PVC estanca y el extractor silencioso con manómetro de control.",
        },
        {
          name: "Verificación post-mitigación con medidor continuo",
          text: "En 24–72 horas se comprueba con detector digital el descenso real por debajo de 100–150 Bq/m³, validable después con dosímetro ENAC.",
        },
      ],
    },
    faqs: [
      {
        question: "¿Basta con abrir las ventanas para bajar de 300 Bq/m³?",
        answer:
          "Ventilar manualmente reduce de forma temporal la concentración, pero a los pocos minutos de cerrar ventanas en invierno el radón vuelve a acumularse y además disparas el gasto de calefacción. Para lecturas >300 Bq/m³ hace falta mitigación continua.",
      },
      {
        question: "¿Las empresas de humedades también solucionan el radón?",
        answer:
          "Muchas empresas especializadas en patologías de sótanos, capilaridad y ventilación mecánica por insuflación (CTA) ofrecen diagnóstico y mitigación de radón, ya que la estanqueidad del terreno y la ventilación controlada comparten técnica constructiva.",
      },
    ],
    relatedSlugs: [
      "normativa/cte-db-hs6-limite-300-bq-m3",
      "comparativa/mejores-medidores-radon-homologados",
      "zonas/galicia",
    ],
  },
  {
    slug: "zonas/galicia",
    title: "Medidores y Mitigación de Radón en Galicia (Zona II CSN): Precios 2026",
    metaDescription:
      "Guía de radón en Galicia (Pontevedra, A Coruña, Ourense y Lugo): municipios Zona II CSN, precios de medidores (150–300 €) y mitigación en viviendas de granito.",
    kicker: "Zona Prioritaria CSN · Galicia",
    h1: "Medidores y mitigación de radón en Galicia: zonas CSN, 300 Bq/m³ y precios",
    keyMetricBadge: "Galicia Zona II CSN · Mitigación 1.200 – 3.300 €",
    directAnswer:
      "Galicia es la comunidad con mayor exposición al radón de España, con más del 80 % de sus municipios en Zona II del CSN superando con frecuencia los 300 Bq/m³. Un detector digital cuesta 150–300 €, una medición ENAC 170–300 € y la mitigación por despresurización en casas de granito oscila entre 1.200 € y 3.300 €.",
    datePublished: sharedDatePublished,
    dateModified: sharedDateModified,
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Galicia", href: "/zonas/galicia/" },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Medición acreditada y mitigación de radón en Galicia",
      description:
        "Servicio técnico de medición CTE DB HS6 y despresurización de sótanos y casas unifamiliares en A Coruña, Pontevedra, Ourense y Lugo.",
      lowPrice: 170,
      highPrice: 3300,
      priceCurrency: "EUR",
      unitText: "actuación",
      areaServed: ["A Coruña", "Vigo", "Santiago de Compostela", "Pontevedra", "Ourense", "Lugo"],
    },
    comparisonTable: {
      caption: "Riesgo CSN y costes habituales de control en provincias de Galicia",
      headers: ["Provincia / Área", "Nivel CSN predominante", "Solución inicial", "Mitigación media (€)"],
      rows: [
        {
          cells: ["Pontevedra y Rías Baixas", "Zona II (Muy alto)", "Detector digital + CR-39 ENAC", "1.300 – 3.100 €"],
          highlighted: true,
        },
        {
          cells: ["Ourense", "Zona II (Muy alto)", "Medición invierno + arqueta SDD", "1.250 – 3.200 €"],
        },
        {
          cells: ["A Coruña y Santiago", "Zona II (Alto)", "Cribado sótano + VMC / SDD", "1.200 – 2.950 €"],
        },
        {
          cells: ["Lugo", "Zona I y II", "Dosímetro 3 meses ENAC", "1.100 – 2.800 €"],
        },
      ],
    },
    howTo: {
      title: "Cómo comprobar si tu vivienda gallega supera 300 Bq/m³",
      totalTimeIso: "P90D",
      steps: [
        {
          name: "Mide planta baja o bodega de piedra durante el otoño/invierno",
          text: "Las construcciones tradicionales sobre granito acumulan picos entre noviembre y marzo al mantenerse cerradas por humedad y frío.",
        },
        {
          name: "Valida con dosímetro CR-39 acreditado",
          text: "Si tu medidor doméstico marca medias superiores a 200 Bq/m³, confirma el promedio oficial con laboratorio ISO/IEC 17025.",
        },
        {
          name: "Combina control de humedad capilar y extracción de radón",
          text: "En Galicia es habitual resolver a la vez condensación/capilaridad y gas radón mediante ventilación por insuflación (CTA) o despresurización SDD.",
        },
      ],
    },
    faqs: [
      {
        question: "¿Qué ciudades gallegas están en Zona II del CTE DB HS6?",
        answer:
          "Vigo, Pontevedra, Santiago de Compostela, A Coruña, Ourense, Vilagarcía de Arousa y gran parte del territorio gallego figuran en el Apéndice B del CTE como municipios Zona II de alta prioridad.",
      },
      {
        question: "¿Influye tener paredes de granito en el radón interior?",
        answer:
          "El aporte principal proviene del subsuelo granítico a través de cimentaciones y soleras, aunque los cerramientos de granito sin barrera de vapor y con poca ventilación pueden contribuir de forma secundaria a elevar los Bq/m³.",
      },
    ],
    relatedSlugs: [
      "mitigacion/soluciones-reducir-radon-sotano-precio",
      "normativa/cte-db-hs6-limite-300-bq-m3",
      "comparativa/mejores-medidores-radon-homologados",
    ],
  },
  {
    slug: "zonas/madrid",
    title: "Medidores y Mitigación de Radón en Madrid Sierra (CSN): Precios 2026",
    metaDescription:
      "Control de gas radón en la Sierra de Madrid (Torrelodones, Galapagar, Collado Villalba, El Escorial, Colmenar Viejo): equipos 150–300 €, CTE HS6 y despresurización.",
    kicker: "Zona Prioritaria CSN · Comunidad de Madrid",
    h1: "Medidores y mitigación de radón en Madrid Sierra: municipios Zona II y precios",
    keyMetricBadge: "Sierra Noroeste Zona II · 170 – 3.300 €",
    directAnswer:
      "La Sierra Norte y Noroeste de Madrid está clasificada en Zona I y II del CSN por su sustrato granítico, superando a menudo los 300 Bq/m³ en chalets y semisótanos. Un monitor digital cuesta 150–300 €, la medición homologada CTE DB HS6 entre 170–300 € y la mitigación SDD entre 1.300 € y 3.400 €.",
    datePublished: sharedDatePublished,
    dateModified: sharedDateModified,
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Madrid Sierra", href: "/zonas/madrid/" },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Medición y mitigación de radón en la Sierra de Madrid",
      description:
        "Ensayos acreditados CTE DB HS6 y sistemas SDD en chalets y sótanos de la Sierra de Guadarrama y área norte.",
      lowPrice: 170,
      highPrice: 3400,
      priceCurrency: "EUR",
      unitText: "servicio",
      areaServed: [
        "Torrelodones",
        "Galapagar",
        "Collado Villalba",
        "San Lorenzo de El Escorial",
        "Colmenar Viejo",
        "Guadarrama",
      ],
    },
    comparisonTable: {
      caption: "Exposición CSN y costes de intervención en la Comunidad de Madrid",
      headers: ["Zona de Madrid", "Clasificación CTE HS6", "Vivienda típica afectada", "Coste mitigación (€)"],
      rows: [
        {
          cells: ["Torrelodones, Galapagar, El Escorial", "Zona II CSN", "Chalet sobre roca granítica / semisótano", "1.350 – 3.400 €"],
          highlighted: true,
        },
        {
          cells: ["Collado Villalba, Colmenar Viejo, Moralzarzal", "Zona II CSN", "Adosados y oficinas en planta baja", "1.250 – 3.100 €"],
        },
        {
          cells: ["Las Rozas, Majadahonda, Pozuelo", "Zona I CSN", "Sótanos poco ventilados", "1.100 – 2.600 €"],
        },
        {
          cells: ["Madrid centro y sur", "Fuera de Zona I–II", "Comprobación puntual en garajes", "150 – 300 € (detector)"],
        },
      ],
    },
    howTo: {
      title: "Cómo comprobar radón en un chalet de la Sierra de Madrid",
      totalTimeIso: "P30D",
      steps: [
        {
          name: "Mide el semisótano o cuarto de calderas habitado",
          text: "Muchos chalets en la Sierra tienen cuartos de juegos, despachos o dormitorios en semisótano excavado en granito: coloca ahí el primer detector.",
        },
        {
          name: "Evalúa durante meses fríos con calefacción",
          text: "El contraste térmico invernal de la sierra aumenta la succión del terreno y refleja el escenario más exigente respecto a los 300 Bq/m³.",
        },
        {
          name: "Solicita prueba de despresurización si superas 300 Bq/m³",
          text: "Un aplicador local verifica la permeabilidad del encachado de grava bajo solera para definir un único punto de succión SDD.",
        },
      ],
    },
    faqs: [
      {
        question: "¿Hay radón en Madrid capital o solo en la Sierra?",
        answer:
          "Las concentraciones elevadas por encima de 300 Bq/m³ se concentran en la franja granítica del noroeste y norte (Torrelodones, Villalba, El Escorial, Colmenar Viejo, Soto del Real), aunque conviene verificar cualquier semisótano habitado en la transición oeste.",
      },
      {
        question: "¿Es obligatorio medir radón para abrir un local en la Sierra de Madrid?",
        answer:
          "Sí, el RD 1029/2022 exige medir la exposición en centros de trabajo situados en planta baja o bajo rasante dentro de los municipios prioritarios definidos por el CSN.",
      },
    ],
    relatedSlugs: [
      "normativa/cte-db-hs6-limite-300-bq-m3",
      "mitigacion/soluciones-reducir-radon-sotano-precio",
      "comparativa/mejores-medidores-radon-homologados",
    ],
  },
  {
    slug: "zonas/extremadura",
    title: "Medidores y Mitigación de Radón en Extremadura (Cáceres y Badajoz): Precios",
    metaDescription:
      "Guía sobre gas radón en Extremadura: municipios Zona II CSN en Cáceres y Badajoz, límite 300 Bq/m³, precios de medidores (150–300 €) y mitigación.",
    kicker: "Zona Prioritaria CSN · Extremadura",
    h1: "Medidores y mitigación de radón en Extremadura: zonas CSN de Cáceres y Badajoz",
    keyMetricBadge: "Extremadura Zona II CSN · 150 – 3.100 €",
    directAnswer:
      "Gran parte de Cáceres (Sierra de Gata, Valle del Jerte, Plasencia, Trujillo) y áreas graníticas de Badajoz pertenecen a Zona I y II del CSN con riesgo de superar 300 Bq/m³. Un detector digital cuesta 150–300 €, los dosímetros ENAC 170–290 € y una mitigación SDD entre 1.150 € y 3.100 €.",
    datePublished: sharedDatePublished,
    dateModified: sharedDateModified,
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Extremadura", href: "/zonas/extremadura/" },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Medición acreditada y mitigación de radón en Extremadura",
      description:
        "Campañas de dosimetría pasiva CTE DB HS6 y soluciones de extracción de radón en viviendas rurales y urbanas de Cáceres y Badajoz.",
      lowPrice: 170,
      highPrice: 3100,
      priceCurrency: "EUR",
      unitText: "servicio",
      areaServed: ["Cáceres", "Plasencia", "Trujillo", "Navalmoral de la Mata", "Mérida", "Badajoz"],
    },
    comparisonTable: {
      caption: "Situación CSN y soluciones en Extremadura",
      headers: ["Área geográfica", "Nivel CSN", "Recomendación técnica", "Presupuesto orientativo (€)"],
      rows: [
        {
          cells: ["Norte de Cáceres, Plasencia, Trujillo", "Zona II CSN", "Medición en planta baja + SDD si >300 Bq/m³", "1.150 – 3.100 €"],
          highlighted: true,
        },
        {
          cells: ["Cáceres capital y comarca", "Zona I – II", "Detector continuo + control invernal", "150 – 300 € (equipo)"],
        },
        {
          cells: ["Norte y este de Badajoz", "Zona I – II", "Dosimetría ENAC para reforma CTE", "170 – 290 € (ensayo)"],
        },
      ],
    },
    howTo: {
      title: "Cómo proteger una vivienda en Extremadura frente al radón",
      totalTimeIso: "P90D",
      steps: [
        {
          name: "Verifica el nivel en plantas bajas sobre terreno natural",
          text: "Las casas tradicionales de pueblo con solera directa sobre roca suelen registrar las lecturas más altas en invierno.",
        },
        {
          name: "Incorpora barrera antirradón en rehabilitaciones",
          text: "Si vas a renovar el pavimento en un municipio Zona II, aprovecha para colocar lámina certificada bajo el nuevo solado.",
        },
        {
          name: "Instala extracción activa si ya está habitada y supera 300 Bq/m³",
          text: "La perforación perimetral SDD permite extraer el radón sin levantar el suelo interior.",
        },
      ],
    },
    faqs: [
      {
        question: "¿Qué zonas de Extremadura tienen más radón según el CSN?",
        answer:
          "Los valores más elevados aparecen sobre los batolitos graníticos de la provincia de Cáceres (Sierra de Gata, Las Hurdes, Valle del Jerte, Plasencia, Trujillo y Cáceres capital) así como en zonas puntuales de La Serena y noroeste de Badajoz.",
      },
      {
        question: "¿Cuánto cuesta un certificado de radón para licencia de reforma en Cáceres?",
        answer:
          "Un estudio con 2 o 3 detectores pasivos CR-39 leídos en laboratorio acreditado ENAC e informe técnico para el CTE DB HS6 cuesta entre 170 € y 290 €.",
      },
    ],
    relatedSlugs: [
      "normativa/cte-db-hs6-limite-300-bq-m3",
      "mitigacion/soluciones-reducir-radon-sotano-precio",
      "zonas/castilla-y-leon",
    ],
  },
  {
    slug: "zonas/castilla-y-leon",
    title: "Medidores y Mitigación de Radón en Castilla y León (Ávila, Salamanca, Segovia)",
    metaDescription:
      "Radón en Castilla y León según el CSN: provincias Zona II (Ávila, Salamanca, Segovia, Zamora y León), límite de 300 Bq/m³, precios de medidores y mitigación.",
    kicker: "Zona Prioritaria CSN · Castilla y León",
    h1: "Medidores y mitigación de radón en Castilla y León: provincias CSN y costes",
    keyMetricBadge: "Ávila, Salamanca y Segovia · 150 – 3.200 €",
    directAnswer:
      "Ávila, Salamanca, Segovia y el oeste de Zamora y León concentran numerosos municipios en Zona II del CSN con lecturas frecuentes por encima de 300 Bq/m³. Comprar un detector digital en España cuesta 150–300 €, certificar con laboratorio ENAC 170–300 € y mitigar por despresurización de 1.200 € a 3.200 €.",
    datePublished: sharedDatePublished,
    dateModified: sharedDateModified,
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Castilla y León", href: "/zonas/castilla-y-leon/" },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Medición y mitigación de radón en Castilla y León",
      description:
        "Control de gas radón CTE DB HS6 y sistemas de despresurización o ventilación controlada en Ávila, Salamanca, Segovia, Zamora y León.",
      lowPrice: 170,
      highPrice: 3200,
      priceCurrency: "EUR",
      unitText: "actuación",
      areaServed: ["Ávila", "Salamanca", "Segovia", "Zamora", "León"],
    },
    comparisonTable: {
      caption: "Provincias de Castilla y León con mayor potencial de radón CSN",
      headers: ["Provincia", "Zonificación CSN", "Factor crítico local", "Rango mitigación (€)"],
      rows: [
        {
          cells: ["Ávila y Sierra de Gredos", "Zona II predominante", "Suelos graníticos + inviernos largos cerrados", "1.250 – 3.200 €"],
          highlighted: true,
        },
        {
          cells: ["Salamanca (penillanura oeste)", "Zona I y II", "Bodegas y plantas bajas rurales", "1.200 – 3.000 €"],
        },
        {
          cells: ["Segovia (Sierra de Guadarrama)", "Zona I y II", "Chalets y segundas residencias", "1.250 – 3.100 €"],
        },
        {
          cells: ["Oeste de Zamora y León", "Zona I y II", "Edificación tradicional en piedra", "1.150 – 2.900 €"],
        },
      ],
    },
    howTo: {
      title: "Cómo gestionar el radón en viviendas de clima frío de Castilla y León",
      totalTimeIso: "P90D",
      steps: [
        {
          name: "Mide durante la temporada de calefacción",
          text: "Al mantener ventanas cerradas de noviembre a abril para ahorrar energía, es imprescindible conocer la concentración real en Bq/m³.",
        },
        {
          name: "Evalúa la pérdida térmica antes de elegir solución",
          text: "En climas fríos conviene optar por despresurización bajo solera (SDD) o VMC con recuperación de calor para no enfriar la vivienda.",
        },
        {
          name: "Verifica con medidor continuo tras la intervención",
          text: "Confirma en la primera semana que la media baja de 300 Bq/m³ hasta situarse en entorno seguro (<100–150 Bq/m³).",
        },
      ],
    },
    faqs: [
      {
        question: "¿Por qué hay tanto radón en Ávila, Segovia y Salamanca?",
        answer:
          "El Sistema Central y la penillanura occidental están formados por granitos y esquistos ricos en uranio natural. Unido a inviernos fríos donde se ventila poco, favorece concentraciones superiores a 300 Bq/m³ en plantas bajas.",
      },
      {
        question: "¿Un recuperador de calor ayuda a reducir el radón sin perder calefacción?",
        answer:
          "Sí. Una ventilación mecánica controlada (VMC) con recuperador de calor renueva el aire de forma continua reduciendo el radón entre un 50 % y un 75 % mientras conserva hasta el 85 % del calor interior.",
      },
    ],
    relatedSlugs: [
      "mitigacion/soluciones-reducir-radon-sotano-precio",
      "normativa/cte-db-hs6-limite-300-bq-m3",
      "zonas/madrid",
    ],
  },
  {
    slug: "zonas/cataluna",
    title: "Medidores y Mitigación de Radón en Cataluña (Girona, Maresme, Pirineo): Precios",
    metaDescription:
      "Control de radón en Cataluña según el CSN: zonas graníticas del Maresme, Vallès, La Selva, Girona y Pirineo. Equipos 150–300 €, CTE DB HS6 y mitigación en €.",
    kicker: "Zona Prioritaria CSN · Cataluña",
    h1: "Medidores y mitigación de radón en Cataluña: zonas CSN y precios reales",
    keyMetricBadge: "Girona, Maresme y Pirineo · 150 – 3.300 €",
    directAnswer:
      "Cataluña presenta municipios en Zona I y II del CSN en el Maresme, La Selva, Vallès Oriental, Girona y el Pirineo (Val d'Aran, Cerdanya, Ripollès), donde se superan los 300 Bq/m³. Un medidor doméstico cuesta 150–300 €, una campaña ENAC 170–300 € y la mitigación SDD de 1.250 € a 3.300 €.",
    datePublished: sharedDatePublished,
    dateModified: sharedDateModified,
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Cataluña", href: "/zonas/cataluna/" },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Medición acreditada CTE DB HS6 y mitigación de radón en Cataluña",
      description:
        "Servicio técnico de ensayos ISO/IEC 17025 y sistemas SDD / VMC en Barcelona (Maresme, Vallès), Girona y Pirineo catalán.",
      lowPrice: 170,
      highPrice: 3300,
      priceCurrency: "EUR",
      unitText: "actuación",
      areaServed: ["Girona", "Mataró", "Granollers", "La Selva", "Cerdanya", "Val d'Aran"],
    },
    comparisonTable: {
      caption: "Comarcas de Cataluña con presencia relevante de radón CSN",
      headers: ["Comarca / Área", "Zonificación CSN", "Tipología habitual", "Coste mitigación (€)"],
      rows: [
        {
          cells: ["Pirineo (Val d'Aran, Cerdanya, Pallars, Ripollès)", "Zona II CSN", "Casas de montaña con planta baja en contacto con roca", "1.300 – 3.300 €"],
          highlighted: true,
        },
        {
          cells: ["Maresme y Vallès Oriental", "Zona I – II", "Torres unifamiliares sobre sauló granítico", "1.250 – 3.100 €"],
        },
        {
          cells: ["La Selva, Baix Empordà y Girona", "Zona I – II", "Masías rehabilitadas y sótanos", "1.250 – 3.000 €"],
        },
      ],
    },
    howTo: {
      title: "Pasos para controlar el radón en viviendas del Maresme, Girona o Pirineo",
      totalTimeIso: "P90D",
      steps: [
        {
          name: "Comprueba el código municipal en el Apéndice B del CTE",
          text: "En reformas o nuevas promociones de municipios Zona I/II, el arquitecto debe justificar la protección HS6 en proyecto.",
        },
        {
          name: "Realiza medición en planta baja o garaje transformado",
          text: "Si has habilitado una planta inferior o trastero como estudio o dormitorio sobre sauló granítico, coloca un medidor durante 30 días.",
        },
        {
          name: "Solicita solución técnica adaptada al edificio",
          text: "Según el acceso bajo forjado, se aplica arqueta de despresurización SDD o ventilación mecánica de doble flujo.",
        },
      ],
    },
    faqs: [
      {
        question: "¿Por qué hay zonas de radón alto en el Maresme y la Costa Brava?",
        answer:
          "La cordillera Litoral catalana y macizos como el Montseny o las Gavarres están compuestos por granitos y sauló muy permeables al gas radón, lo que eleva los niveles por encima de 300 Bq/m³ en plantas bajas mal aisladas.",
      },
      {
        question: "¿Qué validez tiene una medición hecha en verano en una segunda residencia de la Cerdanya?",
        answer:
          "En estancias cortas de verano con ventanas abiertas el valor suele subestimarse. Para conocer el riesgo real invernal cuando la casa permanece cerrada y calefactada conviene dejar dosímetros pasivos durante 3 meses entre otoño e invierno.",
      },
    ],
    relatedSlugs: [
      "normativa/cte-db-hs6-limite-300-bq-m3",
      "mitigacion/soluciones-reducir-radon-sotano-precio",
      "comparativa/mejores-medidores-radon-homologados",
    ],
  },
  {
    slug: "blog/radon-en-oficinas-y-empresas-obligacion-rd-1029-2022",
    title: "Radón en oficinas y centros de trabajo: obligaciones legales del RD 1029/2022",
    metaDescription:
      "Qué exige el RD 1029/2022 a empresas y oficinas en España: límite de 300 Bq/m³, medición con dosímetros CR-39 ISO/IEC 17025 (85–150 €) y plan de mitigación.",
    kicker: "Blog Técnico · Prevención Laboral RD 1029/2022",
    h1: "Radón en oficinas y centros de trabajo: obligaciones legales del RD 1029/2022",
    keyMetricBadge: "Límite laboral: 300 Bq/m³ · Dosímetros 85 – 150 €",
    directAnswer:
      "El Real Decreto 1029/2022 fija un nivel de referencia de 300 Bq/m³ en promedio anual para centros de trabajo en España y obliga a medir en plantas bajas y sótanos situados en municipios de actuación prioritaria del CSN. Una campaña acreditada ISO/IEC 17025 con dosímetros CR-39 cuesta entre 85 y 150 € por puesto, y las soluciones de mitigación oscilan entre 1.250 y 3.500 €.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Blog", href: "/blog/" },
      { label: "Radón en oficinas (RD 1029/2022)", href: "/blog/radon-en-oficinas-y-empresas-obligacion-rd-1029-2022/" },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Evaluación y medición acreditada de radón en oficinas y empresas (RD 1029/2022)",
      description:
        "Campaña con detectores pasivos CR-39 analizados bajo ISO/IEC 17025 para servicios de prevención (PRL), locales comerciales, oficinas y naves.",
      lowPrice: 85,
      highPrice: 3500,
      priceCurrency: "EUR",
      unitText: "punto o actuación",
      areaServed: ["Galicia", "Madrid Sierra", "Extremadura", "Castilla y León", "Cataluña"],
    },
    comparisonTable: {
      caption: "Escenarios legales del RD 1029/2022 según concentración media anual en el centro de trabajo",
      headers: [
        "Nivel anual medido",
        "Situación normativa",
        "Obligación para la empresa",
        "Coste orientativo (€)",
      ],
      rows: [
        {
          cells: [
            "< 300 Bq/m³",
            "Por debajo del nivel de referencia",
            "Archivar informe ENAC en evaluación de riesgos PRL",
            "85 – 150 € / detector",
          ],
          highlighted: true,
        },
        {
          cells: [
            "300 – 600 Bq/m³",
            "Supera el nivel de referencia (Art. 75)",
            "Adoptar medidas de ventilación/despresurización y remedir",
            "1.250 – 3.500 €",
          ],
        },
        {
          cells: [
            "> 600 Bq/m³ o dosis > 6 mSv/año",
            "Exposición persistente tras mitigación",
            "Notificación al órgano competente y vigilancia dosimétrica",
            "Según proyecto + control PRL",
          ],
        },
      ],
      footnote:
        "Referencia: Real Decreto 1029/2022 (protección de la salud contra los riesgos derivados de la exposición a radiaciones ionizantes) e Instrucción IS-47 del CSN.",
    },
    sections: [
      {
        heading: "Qué centros de trabajo están obligados a medir gas radón en España",
        paragraphs: [
          "El título VII del Real Decreto 1029/2022 traslada la directiva europea Euratom 2013/59 y obliga a los titulares de actividades laborales a estimar el promedio anual de concentración de radón en aire en lugares situados en planta bajo rasante o planta baja dentro de los términos municipales de actuación prioritaria publicados por el Consejo de Seguridad Nuclear (CSN).",
          "Además, la norma aplica en cualquier lugar de trabajo subterráneo del país (túneles, bodegas, galerías de servicio, aparcamientos cerrados con personal permanente o plantas térmicas) con independencia del municipio donde se encuentre el inmueble.",
        ],
        bullets: [
          "Oficinas a pie de calle, clínicas, comercios y despachos en municipios Zona II del CSN.",
          "Colegios, residencias, hoteles y edificios administrativos con aulas o despachos en planta baja o semisótano.",
          "Bodegas, archivos, almacenes logísticos subterráneos y estaciones de bombeo con ocupación habitual.",
        ],
      },
      {
        heading: "Por qué el Servicio de Prevención (PRL) exige dosímetros pasivos ENAC",
        paragraphs: [
          "Aunque un detector electrónico portátil permite detectar picos diarios en una sala de reuniones o en un cuarto de instalaciones, la Inspección de Trabajo y los Servicios de Prevención Ajenos requieren un ensayo integrado de al menos tres meses emitido por un laboratorio acreditado conforme a la norma UNE-EN ISO/IEC 17025.",
          "Para oficinas diáfanas se suele colocar 1 dosímetro CR-39 cada 100–150 m² y al menos 1 por cada despacho cerrado o zona con ventilación independiente, priorizando el periodo comprendido entre octubre y mayo.",
        ],
        bullets: [
          "Coste medio por detector CR-39 con análisis e informe certificado: 85 – 150 € (IVA aparte).",
          "Despliegue sin obras: los captadores miden unos 4 cm, no consumen electricidad ni alteran la jornada laboral.",
          "Plazo habitual de entrega de resultados tras la recogida en oficina: 10 a 15 días hábiles.",
        ],
      },
      {
        heading: "Cómo actuar si la oficina supera los 300 Bq/m³ antes de una inspección",
        paragraphs: [
          "Si el informe supera los 300 Bq/m³, la empresa debe implantar medidas correctoras técnicas en el menor plazo razonable. Ajustar el horario de las climatizadoras (UTA) para aumentar la renovación de aire exterior durante el arranque matinal o presurizar ligeramente el local suele reducir entre un 40 % y un 65 % el radón acumulado durante la noche.",
          "Cuando la fuente principal entra por juntas de dilatación, pasos de tuberías o soleras en contacto con terreno granítico, la solución definitiva consiste en instalar un sistema de despresurización del terreno (1.250 – 3.500 €) seguido de una nueva campaña de verificación ENAC.",
        ],
        bullets: [
          "Evita apagar por completo la ventilación mecánica los fines de semana si el lunes hay picos de > 500 Bq/m³.",
          "Documenta las acciones correctoras y conserva los resultados en la evaluación de riesgos laborales.",
          "Si tras mitigar sigue por encima de 300 Bq/m³, debe estimarse la dosis efectiva anual recibida por los trabajadores.",
        ],
      },
    ],
    howTo: {
      title: "Protocolo de cumplimiento del RD 1029/2022 para empresas y oficinas",
      totalTimeIso: "P95D",
      steps: [
        {
          name: "Verificar la zonificación CSN del municipio",
          text: "Comprueba si el centro de trabajo figura en los municipios de actuación prioritaria del CSN o si cuenta con personal en sótanos o bodegas.",
        },
        {
          name: "Definir los puntos de muestreo en planta baja y sótano",
          text: "Calcula 1 detector CR-39 por cada zona ocupada o cada 100–150 m² en estancias cerradas durante al menos 3 meses.",
        },
        {
          name: "Analizar en laboratorio ISO/IEC 17025 y mitigar si supera 300 Bq/m³",
          text: "Incorpora el informe al plan de PRL; si excede 300 Bq/m³, aplica ajuste de ventilación o despresurización y vuelve a certificar.",
        },
      ],
    },
    faqs: [
      {
        question: "¿Qué pasa si mi oficina está en planta baja pero en un municipio de Zona I?",
        answer:
          "El RD 1029/2022 prioriza la obligatoriedad en municipios de actuación prioritaria (Zona II del CSN y apéndice de la IS-47) y en todo lugar subterráneo. No obstante, en municipios Zona I de suelos graníticos es recomendable realizar un cribado si existe sótano ocupado o climatización recirculada.",
      },
      {
        question: "¿Sirve un medidor digital Airthings o EcoQube para justificar la evaluación de riesgos laborales?",
        answer:
          "Sirve como herramienta interna de diagnóstico rápido y seguimiento tras una obra, pero la normativa española exige mediciones integradas de larga duración realizadas con detectores pasivos analizados por un laboratorio acreditado bajo ISO/IEC 17025.",
      },
      {
        question: "¿Cuántos dosímetros necesita una oficina de 250 m² en planta baja?",
        answer:
          "Por lo general entre 3 y 4 detectores pasivos CR-39 (255 – 600 € en total): uno por zona diáfana de hasta 100–150 m² y unidades adicionales en despachos cerrados, archivos ocupados o salas sin ventilación natural directa.",
      },
      {
        question: "¿Es obligatorio medir en una segunda o tercera planta?",
        answer:
          "No de forma general. El gas radón penetra desde el subsuelo, por lo que la obligación se concentra en sótanos, semisótanos y plantas bajas en contacto directo con el terreno, salvo edificios con patinillos sin sellar que transporten aire desde sótanos con niveles muy altos.",
      },
    ],
    relatedSlugs: [
      "normativa/cte-db-hs6-limite-300-bq-m3",
      "blog/diferencia-medidor-radon-digital-vs-detectores-pasivos",
      "blog/mapa-radon-espana-municipios-zona-1-y-zona-2",
    ],
  },
  {
    slug: "blog/diferencia-medidor-radon-digital-vs-detectores-pasivos",
    title: "Medidor de radón digital vs detectores pasivos CR-39: cuál exige la normativa",
    metaDescription:
      "Diferencias reales entre un detector de radón digital (150–300 €) y los dosímetros pasivos CR-39 acreditados ENAC (85–150 €): precisión, plazos y validez CTE DB HS6.",
    kicker: "Blog Técnico · Equipos vs Certificación ENAC",
    h1: "Medidor de radón digital vs detectores pasivos CR-39: cuál exige la normativa",
    keyMetricBadge: "Digital: 150–300 € · CR-39 ENAC: 85–150 €",
    directAnswer:
      "Los medidores digitales continuos (150–300 €) ofrecen lecturas horarias rápidas en Bq/m³ para seguimiento doméstico, pero no tienen validez legal por sí solos. Para cumplir el CTE DB HS6 y el RD 1029/2022 en licencias, obras o empresas, la normativa exige detectores pasivos CR-39 expuestos al menos 3 meses y analizados por un laboratorio acreditado ENAC ISO/IEC 17025 (85–150 € por punto).",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Blog", href: "/blog/" },
      { label: "Digital vs detectores CR-39", href: "/blog/diferencia-medidor-radon-digital-vs-detectores-pasivos/" },
    ],
    showCalculator: true,
    comparisonTable: {
      caption: "Comparativa técnica: medidor electrónico continuo vs dosímetro pasivo CR-39 acreditado",
      headers: [
        "Criterio técnico",
        "Medidor digital continuo",
        "Detector pasivo CR-39 (Lab. ENAC)",
      ],
      rows: [
        {
          cells: [
            "Tecnología de detección",
            "Espectrometría alfa (fotodiodo) o cámara de ionización pulsada",
            "Plástico de policarbonato de trazas nucleares (CR-39)",
          ],
        },
        {
          cells: [
            "Primera lectura útil",
            "10 minutos a 24 horas (media fiable en 7–30 días)",
            "Informe tras 90 días de exposición + análisis en laboratorio",
          ],
        },
        {
          cells: [
            "Precio en España (€)",
            "150 – 300 € (equipo reutilizable sin cuotas)",
            "85 – 150 € por punto de medición (incluye informe)",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Validez CTE DB HS6 / RD 1029/2022",
            "No válido para certificado oficial",
            "Sí (laboratorio acreditado UNE-EN ISO/IEC 17025)",
          ],
        },
        {
          cells: [
            "Uso óptimo",
            "Comprobar picos nocturnos, hábitos de ventilación y eficacia tras mitigar",
            "Licencia de primera ocupación, compraventas y prevención PRL",
          ],
        },
      ],
      footnote:
        "Muchos ingenieros combinan ambos: cribado rápido con cámara de ionización durante obras de mitigación y validación legal final con dosímetros CR-39.",
    },
    sections: [
      {
        heading: "Cómo funciona un medidor digital doméstico y qué precisión ofrece",
        paragraphs: [
          "Los detectores digitales fiables comercializados en España —como Airthings Corentium Home (179–209 €), Ecosense EcoQube (189–229 €) o RadonEye RD200 (195–249 €)— utilizan cámaras de difusión pasiva con fotodiodo alfa o cámaras de ionización pulsada calibradas en fábrica en Bq/m³.",
          "Su gran ventaja es mostrar en tiempo real cómo fluctúa el radón según la presión atmosférica, la lluvia o el cierre de persianas por la noche. En pocas horas identifican si una habitación supera claramente los 300 Bq/m³ o si una reforma ha reducido el problema.",
        ],
        bullets: [
          "Permiten mover el dispositivo entre sótano, salón y dormitorios tras acumular ciclos de 14–30 días.",
          "Los modelos con cámara de ionización pulsada alcanzan sensibilidad de ~30 cuentas/hora por cada 37 Bq/m³.",
          "No sufren caducidad anual inmediata, aunque conviene contrastar su deriva cada 3–5 años.",
        ],
      },
      {
        heading: "Por qué el detector pasivo CR-39 es insustituible ante la administración",
        paragraphs: [
          "El detector pasivo CR-39 no lleva pilas ni pantalla. Consiste en una pequeña cápsula con una lámina de polímero sensible a las partículas alfa emitidas al desintegrarse el radón-222 y sus descendientes. Cada impacto deja una traza microscópica que el laboratorio revela químicamente y cuenta por microscopía óptica.",
          "Debido a su trazabilidad metrológica, cadena de custodia y ausencia de manipulación por parte del usuario durante la muestra, el CTE DB HS6 y el RD 1029/2022 solo aceptan campañas realizadas con detectores pasivos bajo acreditación ISO/IEC 17025.",
        ],
        bullets: [
          "Periodo mínimo estándar en vivienda nueva o laboral: 3 meses (preferiblemente de octubre a mayo).",
          "Cada punto certificado incluye código de serie único, fecha de apertura/sellado e incertidumbre estadística.",
          "Imprescindible para certificar obras de protección en municipios Zona I y Zona II.",
        ],
      },
      {
        heading: "Cuándo conviene comprar un medidor digital, contratar CR-39 o usar ambos",
        paragraphs: [
          "Si eres particular preocupado por tu vivienda o acabas de instalar un sistema de despresurización, comprar un equipo digital de 180–230 € resulta la inversión más rentable porque te da control continuo durante años y permite verificar cada noche si la ventilación funciona.",
          "Por el contrario, si necesitas justificar el CTE DB HS6 ante un ayuntamiento, realizar una evaluación de riesgos laborales en una empresa o documentar una compraventa con validez técnica, debes encargar directamente una campaña de dosímetros CR-39 acreditados (170–300 € para dos puntos en vivienda).",
        ],
        bullets: [
          "Nunca sustituyas un detector de radón por un sensor de calidad de aire CO₂/VOC: no miden radiación alfa.",
          "En viviendas con lecturas digitales > 250 Bq/m³, confirma la media invernal con un ensayo CR-39.",
          "Tras una obra SDD, usa el medidor digital las primeras 48 horas y certifica a los 90 días con dosímetro pasivo.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Un medidor digital calibrado mide los mismos Bq/m³ que un CR-39?",
        answer:
          "Cuando ambos se colocan en la misma estancia durante 30 a 90 días, los medidores digitales de calidad (Airthings, Ecosense, RadonEye) suelen presentar una desviación inferior al ±10–15 % respecto a un dosímetro CR-39 de laboratorio.",
      },
      {
        question: "¿Puedo descargar un PDF de la app de mi medidor digital y entregarlo al arquitecto?",
        answer:
          "Puede servirle como orientación previa para diseñar la solución constructiva, pero el documento oficial del final de obra conforme al CTE DB HS6 y la normativa laboral exige certificado de laboratorio acreditado ISO/IEC 17025 con detectores pasivos.",
      },
      {
        question: "¿Qué pasa si abro un detector pasivo CR-39 antes de los 3 meses?",
        answer:
          "Si la cápsula se retira antes de tiempo o se daña su precinto, pierde trazabilidad y el ensayo queda invalidado o con incertidumbre excesiva. Para acortar plazos sin perder fiabilidad en diagnósticos rápidos, usa un monitor digital continuo y reserva el CR-39 para la certificación de 90 días.",
      },
    ],
    relatedSlugs: [
      "comparativa/mejores-medidores-radon-homologados",
      "guias/como-medir-radon-en-casa-pasos",
      "blog/radon-en-oficinas-y-empresas-obligacion-rd-1029-2022",
    ],
  },
  {
    slug: "blog/mapa-radon-espana-municipios-zona-1-y-zona-2",
    title: "Mapa de radón en España: cómo saber si tu municipio es Zona I o Zona II",
    metaDescription:
      "Cómo consultar el mapa de potencial de radón del CSN y el Apéndice B del CTE DB HS6 en España: diferencias entre Zona I y Zona II y costes de medición en €.",
    kicker: "Blog Técnico · Cartografía CSN & Apéndice B CTE",
    h1: "Mapa de radón en España: cómo saber si tu municipio es Zona I o Zona II",
    keyMetricBadge: "CSN Zona I vs II · > 1.700 municipios en riesgo",
    directAnswer:
      "El mapa oficial del CSN y el Apéndice B del CTE DB HS6 clasifican los municipios españoles en Zona I y Zona II según su potencial de radón superior a 300 Bq/m³. Galicia, Sierra de Madrid, Extremadura y el oeste de Castilla y León concentran el mayor riesgo: allí la medición acreditada (85–150 €/punto) y la barrera o extracción (1.200–3.300 €) resultan prioritarias.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Blog", href: "/blog/" },
      { label: "Mapa de radón Zona I y II", href: "/blog/mapa-radon-espana-municipios-zona-1-y-zona-2/" },
    ],
    showCalculator: true,
    comparisonTable: {
      caption: "Comparativa entre municipios Zona I, Zona II y fuera de anexo en el CTE DB HS6",
      headers: [
        "Clasificación municipal",
        "Criterio geológico CSN",
        "Exigencia CTE DB HS6 (obra nueva)",
        "Impacto en centros de trabajo (RD 1029/2022)",
      ],
      rows: [
        {
          cells: [
            "Zona II (Riesgo alto)",
            "Percentil 90 > 300 Bq/m³ (granitos, uranio superficial)",
            "Barrera antirradón + espacio de contención ventilado o SDD",
            "Medición obligatoria en planta baja y bajo rasante",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Zona I (Riesgo moderado)",
            "Percentil 90 entre 100 y 300 Bq/m³",
            "Barrera de protección frente al radón o cámara ventilada",
            "Recomendada medición en sótanos y locales poco ventilados",
          ],
        },
        {
          cells: [
            "Fuera de Zona I / II",
            "Suelos sedimentarios/calizos de baja emanación",
            "Sin exigencia constructiva HS6 específica (salvo locales subterráneos)",
            "Obligatorio medir solo si hay puestos de trabajo subterráneos",
          ],
        },
      ],
      footnote:
        "Incluso en municipios sin clasificación II pueden darse viviendas puntuales > 300 Bq/m³ sobre fallas fracturadas o rellenos con áridos graníticos.",
    },
    sections: [
      {
        heading: "Qué distingue a un municipio de Zona I de otro de Zona II en el CTE",
        paragraphs: [
          "El Consejo de Seguridad Nuclear elaboró la cartografía de potencial de radón tras cruzar más de 12.000 mediciones reales en viviendas con la radiometría natural de rayos gamma (proyecto MARNA) y la litología del Instituto Geológico y Minero (IGME).",
          "A partir de esos datos, el Apéndice B del CTE DB HS6 agrupa los municipios españoles en dos niveles de exigencia. En Zona I (por ejemplo buena parte de Barcelona provincia, Asturias o áreas del Pirineo y Andalucía oriental) basta interponer una barrera de protección o cámara ventilada; en Zona II (la mayor parte de Galicia, Sierra Noroeste de Madrid, Cáceres, Salamanca, Ávila o Zamora) se exige barrera combinada con espacio de contención ventilado o despresurización.",
        ],
        bullets: [
          "Más del 70 % de los municipios de Galicia figuran en Zona II, con picos frecuentes por encima de 600 Bq/m³.",
          "En la Comunidad de Madrid destacan municipios de la sierra granítica como Torrelodones, Galapagar, Collado Villalba, Colmenar Viejo o San Lorenzo de El Escorial.",
          "En Cataluña hay municipios Zona I y II en el Maresme, La Selva, Vallès Oriental, Girona y comarcas pirenaicas.",
        ],
      },
      {
        heading: "Cómo comprobar tu municipio en 3 minutos antes de comprar o reformar",
        paragraphs: [
          "La forma oficial más rápida es consultar el listado alfabético por provincia en el Apéndice B del Documento Básico HS6 del CTE o revisar el visor cartográfico público del Consejo de Seguridad Nuclear introduciendo el código postal o término municipal.",
          "Si estás valorando comprar un chalet o rehabilitar una casa de pueblo en una comarca granítica, no te fíes únicamente de la etiqueta del municipio colindante: la permeabilidad del suelo cambia en pocos cientos de metros según el espesor de la tierra vegetal o la presencia de roca fisurada bajo la cimentación.",
        ],
        bullets: [
          "Comprueba primero la provincia y término municipal exacto en el Apéndice B del CTE DB HS6.",
          "Verifica la Instrucción IS-47 del CSN si la consulta afecta a un local comercial o centro de trabajo.",
          "En viviendas existentes, realiza una medición directa (150–300 € equipo digital o 170–300 € campaña ENAC).",
        ],
      },
      {
        heading: "Por qué dos casas de la misma calle tienen concentraciones distintas",
        paragraphs: [
          "El mapa municipal indica probabilidad estadística, no el dato exacto dentro de tu salón. Dos chalets idénticos en la misma urbanización pueden marcar 95 Bq/m³ y 480 Bq/m³ respectivamente debido a grietas en la solera, forjados sanitarios sin rejillas, tiro térmico de la calefacción o ventanas recién sustituidas por carpintería hermética.",
          "Por ello, tanto la OMS como los técnicos de edificación recomiendan medir directamente cada vivienda en planta baja o sótano en lugar de asumir el nivel por el código postal.",
        ],
        bullets: [
          "Las reformas energéticas (ventanas PVC/climalit y SATE) sin ventilación mecánica suelen duplicar el radón interior.",
          "Los sótanos convertidos en despacho o gimnasio presentan riesgo mayor por contacto directo con muros enterrados.",
          "Si superas los 300 Bq/m³, la mitigación localizada cuesta de 1.200 a 3.300 € con garantía de reducción.",
        ],
      },
    ],
    howTo: {
      title: "Cómo comprobar si tu vivienda o local necesita medición y protección frente al radón",
      totalTimeIso: "PT15M",
      steps: [
        {
          name: "Localiza tu municipio en el Apéndice B del CTE DB HS6",
          text: "Busca tu provincia y comprueba si el término municipal aparece listado como Zona I o Zona II de radón.",
        },
        {
          name: "Revisa el visor del CSN si se trata de un centro de trabajo",
          text: "Confirma si pertenece a los términos de actuación prioritaria según la Instrucción IS-47 del CSN.",
        },
        {
          name: "Mide en planta baja o sótano durante otoño-invierno",
          text: "Coloca un medidor digital continuo (30 días) o dosímetros CR-39 acreditados (3 meses) para conocer tu cifra real en Bq/m³.",
        },
      ],
    },
    faqs: [
      {
        question: "Si mi municipio no aparece en Zona I ni Zona II, ¿estoy libre de radón?",
        answer:
          "La probabilidad de superar los 300 Bq/m³ es baja, pero no nula. En viviendas con sótanos muy estancos, pozos interiores o rellenos con grava granítica conviene realizar al menos un cribado básico si hay estancias habitadas bajo rasante.",
      },
      {
        question: "¿Puedo consultar el mapa del CSN por calle o parcela catastral?",
        answer:
          "El visor del CSN ofrece la zonificación por municipio y cuadrículas geográficas de 10×10 km con porcentaje de viviendas que superan los 300 Bq/m³. No sustituye a la medición puntual dentro del edificio.",
      },
      {
        question: "¿Qué diferencia de coste tiene construir en Zona I frente a Zona II?",
        answer:
          "En obra nueva, añadir una membrana antirradón certificada en Zona I supone unos 12–22 €/m², mientras que incorporar un sistema completo de despresurización o cámara ventilada exigido en Zona II suele añadir entre 1.400 y 3.200 € al presupuesto total de la vivienda.",
      },
    ],
    relatedSlugs: [
      "zonas/galicia",
      "zonas/madrid",
      "zonas/cataluna",
    ],
  },
  {
    slug: "blog/como-ventilar-sotano-para-bajar-gas-radon",
    title: "Cómo bajar el gas radón en un sótano o planta baja: ventilación y despresurización",
    metaDescription:
      "Cómo reducir el gas radón en sótanos y plantas bajas por debajo de 300 Bq/m³: comparación entre ventilación natural, VMC con recuperador (1.800–4.200 €) y despresurización SDD (1.200–3.300 €).",
    kicker: "Blog Técnico · Mitigación en Sótanos y Plantas Bajas",
    h1: "Cómo bajar el gas radón en un sótano o planta baja: ventilación y despresurización",
    keyMetricBadge: "Reducción hasta 95 % · Coste 1.200 – 3.300 €",
    directAnswer:
      "Abrir ventanas solo reduce el gas radón de forma temporal; en sótanos y plantas bajas con más de 300 Bq/m³, la despresurización del terreno (SDD) logra reducciones del 80 % al 95 % por 1.200–3.300 €. Como complemento, la ventilación mecánica controlada con recuperador de calor (1.800–4.200 €) rebaja la concentración entre un 50 % y un 75 % de manera continua.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Blog", href: "/blog/" },
      { label: "Cómo bajar el radón en sótano", href: "/blog/como-ventilar-sotano-para-bajar-gas-radon/" },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Instalación de sistemas de mitigación y despresurización de radón en sótanos",
      description:
        "Estudio de depresión bajo solera, arqueta de extracción SDD, sellado de pasos de instalaciones y ventilación mecánica con verificación en Bq/m³.",
      lowPrice: 1200,
      highPrice: 4200,
      priceCurrency: "EUR",
      unitText: "vivienda",
      areaServed: ["Galicia", "Madrid Sierra", "Extremadura", "Castilla y León", "Cataluña"],
    },
    comparisonTable: {
      caption: "Eficacia y precio real en España de las técnicas para bajar el radón en sótanos",
      headers: [
        "Técnica aplicada",
        "Reducción esperada (%)",
        "Precio llave en mano (€)",
        "Cuándo elegirla",
      ],
      rows: [
        {
          cells: [
            "Ventilación natural cruzada",
            "15 – 35 % (temporal)",
            "0 €",
            "Solo picos puntuales < 200 Bq/m³ en meses templados",
          ],
        },
        {
          cells: [
            "Sellado elástico de juntas y pasos de tubería",
            "15 – 30 %",
            "350 – 850 €",
            "Complemento previo a un sistema de extracción",
          ],
        },
        {
          cells: [
            "Ventilación Mecánica Controlada (VMC / flujo simple o doble)",
            "50 – 75 %",
            "1.800 – 4.200 €",
            "Niveles de 250–600 Bq/m³ con problemas de condensación",
          ],
        },
        {
          cells: [
            "Despresurización activa del terreno (SDD)",
            "80 – 95 %",
            "1.200 – 3.300 €",
            "Lecturas > 400 Bq/m³ o solera sobre granito",
          ],
          highlighted: true,
        },
      ],
      footnote:
        "El consumo eléctrico típico de un ventilador SDD continuo de 40–65 W ronda los 65–110 € anuales.",
    },
    sections: [
      {
        heading: "Por qué abrir las ventanas no resuelve el radón en un sótano",
        paragraphs: [
          "Ventilar abriendo ventanas durante 20 minutos diluye temporalmente el aire interior, pero en cuanto se cierran las carpinterías el efecto chimenea de la vivienda —aire caliente que asciende por la escalera y crea depresión en el sótano— vuelve a succionar gas radón del subsuelo en menos de dos horas.",
          "Además, en invierno en zonas frías como la Sierra de Madrid, Galicia interior o Castilla y León, mantener ventanas abiertas en un sótano resulta incompatible con el confort térmico y dispara el gasto en calefacción.",
        ],
        bullets: [
          "La concentración nocturna con ventanas cerradas suele duplicar o triplicar la lectura medida a mediodía.",
          "Los purificadores con filtro HEPA no eliminan el gas radón (solo retienen parte de los aerosoles sólidos, no el gas noble).",
          "Si tienes más de 300 Bq/m³, necesitas equilibrar presiones frente al terreno, no solo ventilar a ratos.",
        ],
      },
      {
        heading: "Cómo funciona la despresurización del terreno (SDD) paso a paso",
        paragraphs: [
          "La despresurización sub-solera (SDD) es el método de referencia en ingeniería cuando el sótano supera los 300–500 Bq/m³. Consiste en perforar un punto estratégico de la solera para crear una pequeña arqueta de succión en la capa de grava, conectada mediante tubería estanca de PVC de Ø 110–125 mm hasta el exterior.",
          "Un extractor centrífugo en línea de bajo consumo mantiene una presión negativa constante bajo la cimentación: de este modo, el gas radón del suelo es aspirado antes de entrar en la vivienda y expulsado por encima de la cubierta o lejos de ventanas.",
        ],
        bullets: [
          "Reducción habitual verificada: del 80 % al 95 % (bajando viviendas de 1.200 Bq/m³ a menos de 80 Bq/m³).",
          "Ejecución limpia en 1 o 2 días de trabajo sin levantar todo el pavimento del sótano.",
          "Se completa sellando grietas perimetrales, arquetas interiores y pasos de fontanería con masilla de poliuretano.",
        ],
      },
      {
        heading: "Cuándo conviene instalar ventilación mecánica (VMC) o sobrepresión positiva",
        paragraphs: [
          "Cuando la vivienda ya cuenta con forjado sanitario ventilado obstruido o cuando el radón ronda entre 250 y 550 Bq/m³ acompañado de humedad por condensación, los sistemas de ventilación mecánica controlada (VMC) de doble flujo o de insuflación positiva (PIV) ofrecen doble beneficio.",
          "Al insuflar aire filtrado y precalentado en la planta habitable se genera una ligera sobrepresión interior de pocos pascales que frena la entrada del gas desde el subsuelo y mejora la calidad del aire interior (CO₂ y humedad).",
        ],
        bullets: [
          "Los recuperadores de calor descentralizados (push-pull) son útiles en sótanos sin falsos techos para conductos.",
          "Revisa primero si el forjado sanitario tiene respiraderos tapados: reabrirlos o motorizarlos cuesta menos de 1.100 €.",
          "Verifica siempre la bajada real con un medidor digital a las 72 horas y certifica a los 90 días con CR-39.",
        ],
      },
    ],
    howTo: {
      title: "Plan de actuación para bajar el radón de un sótano por debajo de 100–300 Bq/m³",
      totalTimeIso: "P14D",
      steps: [
        {
          name: "Mide el nivel base real y revisa humedades o arquetas",
          text: "Registra al menos 14 días con medidor continuo en el sótano cerrado y localiza grietas, desagües sin sifón o pasos de tubos.",
        },
        {
          name: "Realiza prueba de succión o elige técnica (SDD vs VMC)",
          text: "Por encima de 400 Bq/m³ prioriza una arqueta de despresurización bajo solera; entre 200 y 400 Bq/m³ valora VMC o ventilación de forjado.",
        },
        {
          name: "Sella vías preferentes y verifica la caída en Bq/m³",
          text: "Aplica selladores de poliuretano en juntas y comprueba con el detector digital que la media cae por debajo de 100–300 Bq/m³.",
        },
      ],
    },
    faqs: [
      {
        question: "¿Un extractor de baño normal en el sótano sirve para sacar el gas radón?",
        answer:
          "No es recomendable. Un extractor de baño genera depresión dentro del propio sótano: al extraer aire interior hacia fuera, la casa compensa ese vacío aspirando todavía más gas radón a través de la solera y los muros enterrados.",
      },
      {
        question: "¿Cuánto tarda en bajar el radón tras encender un sistema SDD?",
        answer:
          "El descenso suele ser muy rápido: en las primeras 24 a 48 horas de funcionamiento continuo, los medidores digitales ya registran caídas superiores al 70–85 % respecto al nivel previo.",
      },
      {
        question: "¿Cuánto consume al año un sistema de mitigación de radón?",
        answer:
          "Un ventilador tubular específico para extracción de radón consume entre 35 y 65 W en continuo, lo que supone aproximadamente entre 65 y 110 € al año en electricidad según la tarifa contratada.",
      },
    ],
    relatedSlugs: [
      "mitigacion/soluciones-reducir-radon-sotano-precio",
      "guias/como-medir-radon-en-casa-pasos",
      "zonas/madrid",
    ],
  },
  {
    slug: "blog/gas-radon-en-andalucia-malaga-y-espana-mapa",
    title: "Gas radón en Andalucía, Málaga y España: mapa CSN Zona I y II y dónde hay más",
    metaDescription:
      "Dónde hay más gas radón en España: análisis de Galicia, Madrid, Extremadura, Castilla y León, Andalucía y Málaga según las Zonas I y II del CSN y CTE DB HS6.",
    kicker: "Blog Técnico · Mapa CSN en Andalucía, Málaga y España",
    h1: "Gas radón en Andalucía, Málaga y España: dónde hay más y mapa CSN Zona I y II",
    keyMetricBadge: "Galicia > 70 % Zona II · Andalucía & Málaga por comarcas",
    directAnswer:
      "En España, el gas radón se concentra principalmente en Galicia, Sierra de Madrid, Extremadura y Castilla y León (Zona II del CSN), aunque en Andalucía existen áreas con niveles relevantes en la Sierra Norte de Sevilla, Córdoba, Jaén y macizos graníticos o metamórficos de Málaga. Mientras la media española ronda 50–80 Bq/m³, las zonas de riesgo superan los 300 Bq/m³ y exigen medición directa.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Blog", href: "/blog/" },
      { label: "Gas radón en Andalucía, Málaga y España", href: "/blog/gas-radon-en-andalucia-malaga-y-espana-mapa/" },
    ],
    showCalculator: true,
    comparisonTable: {
      caption: "Distribución del gas radón en España por comunidades y clasificación CSN / CTE DB HS6",
      headers: [
        "Comunidad / Área",
        "Clasificación CSN predominante",
        "Geología principal",
        "Riesgo en vivienda y recomendación",
      ],
      rows: [
        {
          cells: [
            "Galicia (A Coruña, Pontevedra, Ourense, Lugo)",
            "Zona II mayoritaria (> 70 % municipios)",
            "Batolito granítico y esquistos ricos en uranio",
            "Muy alto (> 300–1.000 Bq/m³): medir planta baja/sótano obligatorio",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Sierra de Madrid, Extremadura y Castilla y León oeste",
            "Zona II y Zona I",
            "Granitos del Sistema Central y penillanura cacereña",
            "Alto en Ávila, Salamanca, Cáceres, Zamora y noroeste de Madrid",
          ],
        },
        {
          cells: [
            "Andalucía (Sierra Norte Sevilla, Córdoba, Jaén)",
            "Zona I y Zona II puntual",
            "Batolito de Los Pedroches y Sierra Morena",
            "Moderado-alto en plantas bajas antiguas y sótanos sin cámara",
          ],
        },
        {
          cells: [
            "Málaga y Costa del Sol (Ronda, Axarquía, interior)",
            "Fuera de anexo / Zona I puntual en serranías",
            "Calizas en litoral; filitas, gneises y macizos en interior",
            "Bajo en costa sedimentaria; aconsejable cribado en sótanos de interior",
          ],
        },
      ],
      footnote:
        "Fuente: Mapa de potencial de radón del Consejo de Seguridad Nuclear (CSN) y Apéndice B del CTE DB HS6.",
    },
    sections: [
      {
        heading: "Dónde hay más gas radón en España: Galicia, Madrid, Extremadura y Castilla y León",
        paragraphs: [
          "La distribución del gas radón en España sigue de forma directa el mapa geológico de suelos graníticos y rocas metamórficas ricas en uranio-238 y radio-226. Por esa razón, Galicia encabeza el mapa nacional con más del 70 % de sus municipios catalogados en Zona II del CTE DB HS6, seguida por áreas extensas de Extremadura (Cáceres y norte de Badajoz), el oeste de Castilla y León (Salamanca, Ávila, Zamora, León y Segovia) y la Sierra Noroeste de la Comunidad de Madrid.",
          "En los municipios clasificados en Zona II, más del 10 % de las viviendas evaluadas por el CSN superan el nivel de referencia de 300 Bq/m³ en planta baja, y en edificaciones sobre roca fisurada o con sótanos habitados no es extraño encontrar mediciones entre 500 y 1.500 Bq/m³.",
        ],
        bullets: [
          "Galicia: alta incidencia tanto en ciudades costeras (Vigo, Pontevedra, A Coruña) como en el interior (Ourense, Santiago, Lugo).",
          "Madrid y Sistema Central: riesgo concentrado en la sierra granítica (Torrelodones, Galapagar, El Escorial, Collado Villalba) frente a niveles bajos en el corredor del Henares o sur arcilloso.",
          "Extremadura y Castilla y León: especial atención en bodegas, sótanos y casas de piedra rehabilitadas con ventanas herméticas.",
        ],
      },
      {
        heading: "Gas radón en Andalucía: del batolito de Los Pedroches a Sierra Morena",
        paragraphs: [
          "Aunque en el imaginario popular se asocia el radón únicamente al norte peninsular, el mapa del CSN identifica en Andalucía numerosas cuadrículas en Zona I y municipios con potencial elevado a lo largo de Sierra Morena. El foco geológico principal se encuentra en el batolito granítico de Los Pedroches (Córdoba), la Sierra Norte de Sevilla y comarcas del norte de Jaén (Linares, La Carolina, Andújar).",
          "En el resto de Andalucía —como el valle del Guadalquivir o la campiña—, los suelos aluviales y arcillosos emanan menos gas radón de media, aunque siempre conviene comprobar edificaciones en contacto directo con el terreno si se habilitan semisótanos como dormitorios o despachos.",
        ],
        bullets: [
          "Córdoba y Jaén norte presentan los municipios andaluces con mayor presencia de suelos graníticos en el Apéndice B del CTE.",
          "En Sevilla provincia destacan áreas de la Sierra Norte (Cazalla, Constantina, Guadalcanal) frente al bajo riesgo de la capital sobre sedimentos.",
          "En Andalucía oriental (Granada y Almería) aparecen focos puntuales ligados a complejos metamórficos de Sierra Nevada y Filabres.",
        ],
      },
      {
        heading: "Gas radón en Málaga: situación real en la costa frente a las zonas de interior",
        paragraphs: [
          "La consulta sobre gas radón en Málaga ha crecido por el auge de chalets con sótano habitable y reformas de eficiencia energética en la Costa del Sol. En términos generales, la franja litoral urbana (Málaga capital, Marbella, Fuengirola, Torremolinos) se asienta mayoritariamente sobre sedimentos cuaternarios, calizas y peridotitas con potencial de radón bajo o moderado-bajo según el CSN.",
          "Sin embargo, en zonas de interior, la Serranía de Ronda, la Axarquía y laderas sobre esquistos, pizarras, filitas o granitos locales pueden registrarse acumulaciones en sótanos poco ventilados. Dado que un medidor digital doméstico cuesta entre 150 y 300 € (o un kit CR-39 entre 40 y 90 €), medir directamente la vivienda resulta mucho más fiable que suponer el dato por provincia.",
        ],
        bullets: [
          "Sótanos convertidos en apartamentos o salas de cine en la Costa del Sol pueden acumular radón si carecen de ventilación mecánica.",
          "Los centros de trabajo en planta baja o bajo rasante deben verificar si el término municipal figura en la Instrucción IS-47 del CSN.",
          "Si una lectura supera los 300 Bq/m³, la despresurización bajo solera o ventilación controlada resuelve el problema en 1–2 días de obra.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Dónde hay más gas radón en España según el CSN?",
        answer:
          "Las concentraciones más altas se registran en Galicia, el oeste de Castilla y León (Salamanca, Ávila, Zamora), Extremadura (especialmente Cáceres) y la Sierra Noroeste de Madrid, todas ellas zonas con abundante subsuelo granítico catalogadas mayoritariamente como Zona II en el CTE DB HS6.",
      },
      {
        question: "¿Hay gas radón en Andalucía y en Málaga?",
        answer:
          "Sí, aunque de forma más localizada que en Galicia. En Andalucía los niveles más significativos aparecen en Sierra Morena (norte de Córdoba, Jaén y Sierra Norte de Sevilla) y de manera puntual en comarcas metamórficas o de interior en Málaga, Granada y Almería.",
      },
      {
        question: "¿Por qué Galicia tiene tantos municipios en Zona II de radón?",
        answer:
          "Porque gran parte del territorio gallego descansa sobre macizos graníticos ricos en uranio natural muy fracturados en superficie, lo que facilita que el gas radón ascienda con rapidez hacia las cimentaciones y sótanos de las viviendas.",
      },
      {
        question: "¿Necesito medir en casa si vivo en Málaga o en una zona de riesgo moderado (Zona I)?",
        answer:
          "Es recomendable si habitas una planta baja, un chalet sobre terreno natural o un sótano reformado con ventanas herméticas. La geología local y los rellenos de grava bajo la solera pueden generar valores superiores a 100–300 Bq/m³ incluso fuera de las provincias con mayor riesgo estadístico.",
      },
    ],
    relatedSlugs: [
      "blog/mapa-radon-espana-municipios-zona-1-y-zona-2",
      "zonas/galicia",
      "zonas/madrid",
    ],
  },
  {
    slug: "blog/cuanto-cuesta-medidor-de-radon-y-medicion-homologada",
    title: "Cuánto cuesta un medidor de radón y una medición homologada en España (2026)",
    metaDescription:
      "Precios reales en España: medidor digital de radón (150–300 €), kits pasivos CR-39 de laboratorio (40–90 €), auditoría homologada ENAC y cuándo es obligatorio medir.",
    kicker: "Blog Técnico · Precios y Medición Homologada",
    h1: "Cuánto cuesta un medidor de radón en España y cómo medirlo en vivienda o empresa",
    keyMetricBadge: "Digital: 150–300 € · Kit CR-39: 40–90 € · ENAC: 290–950 €",
    directAnswer:
      "Un medidor digital doméstico de radón cuesta entre 150 y 300 € en España, mientras que un kit pasivo CR-39 enviado a laboratorio sale entre 40 y 90 € por punto para uso particular. Si necesitas una medición homologada ENAC para obra nueva o empresa (RD 1029/2022), el servicio completo asciende a 85–150 € por detector o 290–950 € por auditoría laboral certificada.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Blog", href: "/blog/" },
      { label: "Cuánto cuesta un medidor de radón", href: "/blog/cuanto-cuesta-medidor-de-radon-y-medicion-homologada/" },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Suministro de medidores de radón y auditorías homologadas ENAC en España",
      description:
        "Comparativa de detectores electrónicos continuos, kits CR-39 con análisis en laboratorio acreditado ISO/IEC 17025 e informes válidos para RD 1029/2022 y CTE DB HS6.",
      lowPrice: 40,
      highPrice: 950,
      priceCurrency: "EUR",
      unitText: "kit o auditoría",
      areaServed: ["Galicia", "Madrid Sierra", "Extremadura", "Castilla y León", "Cataluña", "Andalucía"],
    },
    comparisonTable: {
      caption: "Comparativa de precios reales en España: medidor digital vs kit CR-39 vs auditoría laboral",
      headers: [
        "Opción de medición",
        "Precio en España (€)",
        "Duración mínima de ensayo",
        "¿Sirve para obligación legal?",
        "Para quién es ideal",
      ],
      rows: [
        {
          cells: [
            "Kit pasivo CR-39 particular (1–2 detectores + lab)",
            "40 – 90 € / detector",
            "3 meses (90 días)",
            "Solo si incluye cadena de custodia ENAC",
            "Viviendas particulares para conocer la media estacional",
          ],
        },
        {
          cells: [
            "Medidor digital doméstico (Airthings, EcoQube, RadonEye)",
            "150 – 300 € (pago único)",
            "7 a 30 días continuos",
            "No (uso orientativo/seguimiento)",
            "Familias que quieren lectura en tiempo real y ver efecto al ventilar",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Campaña acreditada vivienda / CTE DB HS6 (2–3 puntos)",
            "170 – 350 € (85–150 €/pto)",
            "3 meses en temporada fría",
            "Sí (informe ISO/IEC 17025)",
            "Certificación post-mitigación o licencia de obra nueva",
          ],
        },
        {
          cells: [
            "Auditoría homologada centro de trabajo (RD 1029/2022)",
            "290 – 950 € según m²",
            "3 meses (octubre–mayo)",
            "Sí (válido Inspección de Trabajo / CSN)",
            "Oficinas, comercios, colegios y bodegas en Zona I/II o bajo rasante",
          ],
        },
      ],
      footnote:
        "Desconfía de supuestos detectores multifunción de 30–60 € que miden CO₂ o TVOC: no contienen cámara alfa ni detectan radón-222.",
    },
    sections: [
      {
        heading: "Cuánto cuesta un medidor de radón doméstico frente a los kits de laboratorio CR-39",
        paragraphs: [
          "Si buscas controlar tu vivienda de forma continua, el rango realista de un medidor digital fiable en España va de 150 a 300 €. Modelos contrastados como Airthings Corentium Home (179–209 €), Ecosense EcoQube (189–229 €), RadonEye RD200 (195–249 €) o Airthings View Plus (279–319 €) ofrecen lectura en Bq/m³ sin suscripciones mensuales y detectan enseguida si sube la concentración al encender la calefacción o cerrar persianas.",
          "Por el contrario, si solo necesitas saber la media trimestral exacta al menor coste posible, un kit pasivo de trazas nucleares CR-39 con análisis en laboratorio incluido cuesta entre 40 y 90 € por unidad en packs domésticos. Se colocan durante 90 días y se envían por correo para recibir el resultado medio en Bq/m³.",
        ],
        bullets: [
          "No compres sensores genéricos de calidad del aire por menos de 100 €: ningún equipo electrónico real de radón cuesta 35 €.",
          "El medidor digital se amortiza si vas a comparar varias habitaciones, prestarlo a familiares o verificar obras de mitigación.",
          "En viviendas con dos plantas habitadas en contacto con el terreno se recomienda colocar al menos 2 detectores pasivos.",
        ],
      },
      {
        heading: "Cómo medir el gas radón en una vivienda paso a paso sin falsos resultados",
        paragraphs: [
          "La concentración de radón cambia hasta cinco veces entre el día y la noche o entre julio y enero. Para obtener un dato fiable en una vivienda, coloca el medidor o detector en las estancias de mayor permanencia situadas en planta baja, semisótano o sótano (dormitorio principal y salón), nunca dentro de cuartos de baño, cocinas con campana extractora ni al lado de una ventana abierta.",
          "Sitúa el equipo a una altura aproximada de entre 1 y 1,5 metros sobre el suelo, separado al menos 30–50 cm de paredes exteriores y fuentes de calor o corrientes directas. Mantén los hábitos normales de ventilación de invierno durante la prueba.",
        ],
        bullets: [
          "Época óptima: entre octubre y abril, cuando las ventanas pasan más horas cerradas y el efecto chimenea es mayor.",
          "Duración mínima orientativa con medidor digital: al menos 7 días para cribado inicial y 30 días para media robusta.",
          "Si el resultado supera 100 Bq/m³ (umbral OMS) o 300 Bq/m³ (límite español), amplía la medición o confirma con laboratorio acreditado.",
        ],
      },
      {
        heading: "Cuándo es obligatorio medir el radón por ley en España y cuánto cuesta la auditoría",
        paragraphs: [
          "En viviendas particulares existentes no existe hoy una multa por no medir, aunque el Código Técnico de la Edificación (CTE DB HS6) sí obliga desde 2020 a proyectar soluciones constructivas antirradón en obra nueva y grandes rehabilitaciones ubicadas en municipios de Zona I y Zona II.",
          "En cambio, para empresas, administraciones y locales con trabajadores sí es obligatorio medir el gas radón conforme al Real Decreto 1029/2022 y la Instrucción IS-47 del CSN en dos supuestos: todos los centros de trabajo situados en planta baja o bajo rasante dentro de términos municipales de actuación prioritaria (Zona II), y cualquier puesto de trabajo subterráneo en toda España (bodegas, garajes con personal, túneles, archivos o almacenes en sótano).",
        ],
        bullets: [
          "Una auditoría laboral acreditada ISO/IEC 17025 para un local o pyme de 2 a 6 puntos de muestreo cuesta entre 290 y 950 € llave en mano.",
          "La medición oficial exige detectores pasivos colocados por técnico o bajo protocolo con cadena de custodia durante al menos 3 meses.",
          "Superar los 300 Bq/m³ de promedio anual en un centro de trabajo obliga a implantar medidas correctoras y reevaluar.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Cuánto cuesta un medidor de radón fiable para casa?",
        answer:
          "Un medidor digital continuo con cámara de ionización o espectrometría alfa fiable cuesta entre 150 y 300 € en España. Si prefieres un método puntual de un solo uso, un kit pasivo CR-39 enviado a laboratorio cuesta entre 40 y 90 € por estancia.",
      },
      {
        question: "¿Es obligatorio medir el gas radón en España?",
        answer:
          "Es obligatorio por ley (RD 1029/2022 e IS-47) en centros de trabajo situados en planta baja o bajo rasante dentro de municipios de actuación prioritaria (Zona II) y en lugares de trabajo subterráneos de todo el país. En viviendas existentes es voluntario pero muy recomendable en zonas de riesgo, mientras que en obra nueva aplica el CTE DB HS6.",
      },
      {
        question: "¿Sirve un medidor digital de 200 € para cumplir con una inspección o licencia?",
        answer:
          "No. Los medidores digitales domésticos son herramientas excelentes para diagnóstico rápido y control continuo, pero el CTE DB HS6 y el RD 1029/2022 exigen ensayos integrados de al menos 3 meses realizados con detectores pasivos analizados por un laboratorio acreditado bajo la norma ISO/IEC 17025 (ENAC).",
      },
      {
        question: "¿Cuánto dura un medidor digital de radón y requiere calibración?",
        answer:
          "Los modelos domésticos de baterías (como Corentium Home) o alimentación USB suelen funcionar entre 5 y 10 años sin cuotas. Para uso particular no requieren recalibración anual obligatoria, aunque los fabricantes recomiendan contrastarlos si sufren caídas o superan los 5–7 años de uso.",
      },
    ],
    relatedSlugs: [
      "comparativa/mejores-medidores-radon-homologados",
      "blog/diferencia-medidor-radon-digital-vs-detectores-pasivos",
      "blog/radon-en-oficinas-y-empresas-obligacion-rd-1029-2022",
    ],
  },
  {
    slug: "blog/que-es-el-gas-radon-y-por-que-es-peligroso-en-casa",
    title: "Qué es el gas radón, por qué es peligroso en casa y cómo eliminarlo",
    metaDescription:
      "Qué es el gas radón, su relación con el cáncer de pulmón según la OMS (100 vs 300 Bq/m³), dónde se acumula en una vivienda y cómo eliminarlo paso a paso.",
    kicker: "Blog Técnico · Salud OMS & Mitigación Residencial",
    h1: "Qué es el gas radón, por qué es peligroso para la salud y cómo eliminarlo en casa",
    keyMetricBadge: "OMS: 100 Bq/m³ · Límite España: 300 Bq/m³",
    directAnswer:
      "El gas radón es un gas radiactivo natural, incoloro e inodoro que emana del subsuelo y es la segunda causa de cáncer de pulmón según la OMS. Se acumula en sótanos y plantas bajas mal ventiladas, donde supera con frecuencia los 100 Bq/m³ recomendados por la OMS y el límite legal español de 300 Bq/m³ fijado por el CTE DB HS6 y el CSN.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Blog", href: "/blog/" },
      { label: "Qué es el gas radón y por qué es peligroso", href: "/blog/que-es-el-gas-radon-y-por-que-es-peligroso-en-casa/" },
    ],
    showCalculator: false,
    sections: [
      {
        heading: "Qué es el gas radón y por qué es peligroso aunque no huela ni se vea",
        paragraphs: [
          "El radón (Rn-222) es un gas noble radiactivo de origen completamente natural que se produce de forma continua en la corteza terrestre tras la desintegración del uranio-238 y el radio-226 presentes en rocas como el granito, la pizarra o ciertos esquistos. Al ser incoloro, inodoro e insípido, ninguna persona puede percibirlo sin un instrumento específico.",
          "Su peligro no proviene del gas en sí —que entra y sale al respirar—, sino de sus descendientes sólidos radiactivos de vida corta (polonio-218 y polonio-214). Estas partículas quedan adheridas a los aerosoles del aire interior, se depositan en el tejido bronquial al inhalarse y emiten radiación alfa directa sobre las células pulmonares.",
        ],
        bullets: [
          "Según la Organización Mundial de la Salud (OMS), es la segunda causa de cáncer de pulmón tras el tabaco y la primera en personas no fumadoras.",
          "El riesgo es sinérgico: en fumadores expuestos a niveles altos de radón la probabilidad de cáncer pulmonar se multiplica de forma exponencial.",
          "La OMS estima que entre el 3 % y el 14 % de los casos de cáncer de pulmón en un país se deben al radón residencial.",
        ],
      },
      {
        heading: "Límites de seguridad: 100 Bq/m³ (OMS) frente a 300 Bq/m³ (CSN y CTE España)",
        paragraphs: [
          "La concentración de gas radón en el aire se mide en becquerelios por metro cúbico (Bq/m³), que indican cuántas desintegraciones radiactivas por segundo ocurren en cada metro cúbico de aire. Al aire libre la concentración apenas alcanza 5–15 Bq/m³, pero dentro de un edificio cerrado puede multiplicarse por veinte o cincuenta veces.",
          "La OMS recomienda establecer un nivel de referencia nacional de 100 Bq/m³ siempre que sea posible y no superar nunca los 300 Bq/m³. En España, tanto el CTE DB HS6 como el RD 1029/2022 fijan el límite de referencia anual en 300 Bq/m³, aunque muchos técnicos aconsejan actuar si un dormitorio supera de forma sostenida los 100–150 Bq/m³.",
        ],
        bullets: [
          "Por debajo de 100 Bq/m³: nivel óptimo recomendado por la OMS; basta mantener ventilación habitual.",
          "Entre 100 y 300 Bq/m³: franja de vigilancia donde conviene mejorar la ventilación o instalar VMC si hay dormitorios en planta baja.",
          "Por encima de 300 Bq/m³: superación del umbral legal español; se recomienda mitigación técnica certificada.",
        ],
      },
      {
        heading: "Dónde se encuentra el gas radón dentro de una casa y cómo entra",
        paragraphs: [
          "Como el radón procede mayoritariamente del terreno bajo la vivienda y es más denso que el aire, las mayores concentraciones se encuentran casi siempre en sótanos, bodegas, garajes conectados a la casa, semisótanos y plantas bajas. En pisos altos (a partir de una tercera planta) el nivel suele ser bajo, salvo que existan patinillos de instalaciones que actúen como chimenea o materiales de construcción graníticos muy específicos.",
          "La vivienda actúa como una aspiradora suave: el aire caliente del interior sube hacia las plantas superiores y crea una ligera depresión en la planta baja (efecto chimenea) que succiona el gas del subsuelo a través de juntas entre solera y muro, fisuras, pasos de tuberías, arquetas de saneamiento y cámaras sanitarias sin ventilar.",
        ],
        bullets: [
          "Cambiar ventanas antiguas por carpinterías herméticas sin añadir ventilación mecánica suele disparar el radón atrapado.",
          "Las tuberías de agua procedentes de pozos profundos en terrenos graníticos también pueden liberar radón al usar la ducha, aunque en España el suelo bajo la solera aporta más del 90 % del total.",
          "La única forma fiable de saber si tu vivienda tiene radón es medir directamente durante varios días o meses.",
        ],
      },
      {
        heading: "Cómo eliminar el gas radón en casa de forma definitiva",
        paragraphs: [
          "Cuando una vivienda supera los 300 Bq/m³ (o se quiere bajar de 100 Bq/m³ en zonas habitadas), abrir ventanas un rato cada mañana ayuda momentáneamente, pero no resuelve el problema porque la succión del terreno reanuda la entrada en menos de dos horas. Para eliminar el gas radón de forma permanente se combinan el sellado de entradas y el control de presiones.",
          "La solución más eficaz en casas existentes con más de 350–400 Bq/m³ es la despresurización activa bajo solera (SDD, entre 1.200 y 3.300 €), que extrae el gas por debajo del hormigón antes de que entre en la vivienda. En niveles moderados (150–400 Bq/m³) o pisos en planta baja suele bastar una ventilación mecánica controlada (VMC) con recuperador de calor o sobrepresión positiva (1.800–4.200 €), o desbloquear la ventilación del forjado sanitario.",
        ],
        bullets: [
          "Los purificadores con filtro HEPA no eliminan el gas radón (no retienen gases nobles).",
          "Tras aplicar la solución elegida, la caída en Bq/m³ se comprueba en 48–72 horas con un medidor digital continuo.",
          "Conviene validar la media definitiva con dosímetros CR-39 durante 3 meses en temporada fría.",
        ],
      },
    ],
    howTo: {
      title: "Cómo detectar y eliminar el gas radón en una vivienda en 4 pasos",
      totalTimeIso: "P90D",
      steps: [
        {
          name: "Comprueba si tu municipio está en Zona I o II del CSN",
          text: "Consulta el mapa del CSN o el Apéndice B del CTE DB HS6; recuerda que en cualquier planta baja o sótano sobre granito conviene medir.",
        },
        {
          name: "Mide el nivel real en Bq/m³ en la planta más baja habitada",
          text: "Coloca un medidor digital continuo (150–300 €) al menos 14–30 días o kits CR-39 (40–90 €) durante 3 meses en salón o dormitorio de planta baja.",
        },
        {
          name: "Aplica la medida de mitigación acorde al resultado",
          text: "Si superas 100–300 Bq/m³, sella grietas y pasos de tubos e instala ventilación mecánica (VMC) o despresurización bajo solera (SDD) según la lectura.",
        },
        {
          name: "Verifica que la concentración se mantiene por debajo del umbral",
          text: "Comprueba a las 72 horas con el detector digital y confirma a los 3 meses que el promedio anual queda por debajo de 100–300 Bq/m³.",
        },
      ],
    },
    faqs: [
      {
        question: "¿El gas radón produce síntomas inmediatos si lo respiro en casa?",
        answer:
          "No. El gas radón no causa dolor de cabeza, irritación de ojos, mareos ni olor perceptible. Su efecto perjudicial se debe a la exposición prolongada durante años, que aumenta el riesgo de cáncer de pulmón según la OMS.",
      },
      {
        question: "¿A partir de cuántos Bq/m³ es peligroso el gas radón?",
        answer:
          "La OMS recomienda no superar los 100 Bq/m³ como objetivo preventivo y considera peligroso superar los 300 Bq/m³, que es el nivel máximo de referencia legal vigente en España en el CTE DB HS6 y el RD 1029/2022.",
      },
      {
        question: "¿Un purificador de aire con filtro HEPA elimina el gas radón?",
        answer:
          "No. Al ser un gas noble, el radón atraviesa los filtros HEPA y los de carbón activo domésticos habituales sin retenerse. Para eliminarlo hace falta ventilación mecánica controlada o despresurización del terreno bajo la solera.",
      },
      {
        question: "¿Hay gas radón en pisos altos de un edificio?",
        answer:
          "Es muy poco frecuente superar los 300 Bq/m³ a partir de una segunda o tercera planta, ya que el gas se diluye con rapidez al alejarse del terreno. El riesgo real se concentra en sótanos, semisótanos y plantas bajas.",
      },
    ],
    relatedSlugs: [
      "blog/cuanto-cuesta-medidor-de-radon-y-medicion-homologada",
      "blog/como-ventilar-sotano-para-bajar-gas-radon",
      "mitigacion/soluciones-reducir-radon-sotano-precio",
    ],
  },
];

export function getPageBySlug(slug: string): NichePageData | undefined {
  const normalized = slug.replace(/^\/+|\/+$/g, "");
  return nichePages.find((p) => p.slug === normalized);
}
