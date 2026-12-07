export interface CalculatorOption {
  id: string;
  label: string;
  minPerUnit: number;
  maxPerUnit: number;
  notes: string;
  disclaimer: string;
}

const siteUrl = (process.env.SITE_URL || "https://medidoresradon.com").replace(/\/+$/, "");

export const nicheConfig = {
  brandName: "MedidoresRadón España",
  domain: siteUrl,
  language: "es",
  locale: "es_ES",
  tagline:
    "Comparativa de medidores de radón homologados, normativa CTE DB HS6 y mitigación en España",
  description:
    "Guía técnica independiente en español sobre detectores digitales de gas radón (Bq/m³), medición acreditada CTE DB HS6 y soluciones de mitigación en zonas de alto riesgo CSN.",
  author: {
    name: "Equipo Técnico MedidoresRadón España",
    role: "Especialistas en radón, CTE DB HS6 y salubridad interior",
    url: `${siteUrl}/`,
  },
  areaServed: [
    "Galicia",
    "Madrid Sierra",
    "Extremadura",
    "Castilla y León",
    "Cataluña",
    "Asturias",
    "Andalucía",
  ],
  monetization: {
    mode: "affiliate" as "lead-gen" | "affiliate",
    webhookUrl: process.env.LEAD_WEBHOOK_URL || "",
    whatsappNumber: process.env.WHATSAPP_NUMBER || "34600000000",
    ctaTitle: "Solicita medición homologada o presupuesto de mitigación",
    ctaSubtitle:
      "¿Tu medidor supera los 300 Bq/m³ o necesitas certificado CTE DB HS6? Conectamos tu caso con especialistas acreditados en radón y humedades en tu zona CSN.",
    ctaButtonText: "Solicitar estudio técnico",
  },
  calculator: {
    title: "Calculadora orientativa de medición y mitigación de radón",
    unitLabel: "estancias / zonas",
    minUnits: 1,
    maxUnits: 5,
    defaultUnits: 2,
    buildingTypes: [
      "Vivienda unifamiliar / chalet",
      "Sótano o planta baja",
      "Local comercial / oficina (CTE DB HS6)",
    ],
    options: [
      {
        id: "detector-domestico",
        label: "Detector doméstico digital (Airthings / EcoQube)",
        minPerUnit: 150,
        maxPerUnit: 300,
        notes: "Monitorización continua en Bq/m³ sin cuotas; 1 equipo recomendado por planta habitable o sótano.",
        disclaimer: "Precios orientativos de venta en EUR (Amazon España) · Equipos reales de detección alfa/ionización",
      },
      {
        id: "medicion-cte-hs6",
        label: "Medición homologada CTE DB HS6 (laboratorio ENAC)",
        minPerUnit: 85,
        maxPerUnit: 150,
        notes: "Dosímetros pasivos CR-39 durante 3 meses + informe certificado válido para licencia o empresa.",
        disclaimer: "IVA aparte · Incluye envío de detectores pasivos, análisis ISO/IEC 17025 e informe CTE",
      },
      {
        id: "mitigacion-despresurizacion",
        label: "Mitigación por despresurización del terreno (SDD)",
        minPerUnit: 950,
        maxPerUnit: 1650,
        notes: "Arqueta de extracción bajo solera, tubería estanca y extractor continuo para bajar de 300 Bq/m³.",
        disclaimer: "IVA aparte · Incluye prueba de succión, perforación de solera, extractor y sellado de fisuras",
      },
    ] satisfies CalculatorOption[],
  },
  navLinks: [
    { label: "Comparativa", href: "/comparativa/mejores-medidores-radon-homologados/" },
    { label: "Normativa HS6", href: "/normativa/cte-db-hs6-limite-300-bq-m3/" },
    { label: "Cómo Medir", href: "/guias/como-medir-radon-en-casa-pasos/" },
    { label: "Mitigación", href: "/mitigacion/soluciones-reducir-radon-sotano-precio/" },
    { label: "Galicia (CSN)", href: "/zonas/galicia/" },
    { label: "Blog", href: "/blog/" },
  ],
};
