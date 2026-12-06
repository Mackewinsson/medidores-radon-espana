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
];

export function getPageBySlug(slug: string): NichePageData | undefined {
  const normalized = slug.replace(/^\/+|\/+$/g, "");
  return nichePages.find((p) => p.slug === normalized);
}
