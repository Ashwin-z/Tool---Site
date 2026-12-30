/**
 * Spanish versions of the document generators (/es/...).
 *
 * Covers Spain and Spanish-speaking Latin America in one page per document.
 * Tax facts were checked on 2026-12-15 against:
 *  - AEAT, Manual práctico IVA 2026, "Contenido general de las facturas ordinarias"
 *  - AEAT, FAQ on billing software (RD 1007/2023); deadline 6 Oct 2028 set by RDL 43/2026
 * Standard VAT rates: ES 21, MX 16, CO 19, AR 21, CL 19, PE 18.
 * Review them when a country changes its rate.
 */
import type { DocConfig } from "@/lib/business-docs";
import type { DocUi } from "@/lib/doc-ui";

export const ES_UI: DocUi = {
  locale: "es",

  partyName: "Nombre o razón social",
  email: "Correo electrónico",
  phone: "Teléfono",
  address: "Dirección fiscal",
  taxIdField: "Identificación fiscal",
  taxIdFieldProminent: "Identificación fiscal",
  reference: "Referencia",
  referenceField: "Referencia (opcional)",
  originalInvoice: "Factura original",
  originalInvoiceField: "N.º de factura original",
  items: "Conceptos",
  itemDescriptionAria: "Descripción del concepto {n}",
  itemQuantityAria: "Cantidad del concepto {n}",
  itemRateAria: "Precio del concepto {n}",
  itemRemoveAria: "Quitar el concepto {n}",
  description: "Descripción",
  qty: "Cant.",
  rate: "Precio",
  amount: "Importe",
  removeLine: "Quitar línea",
  addLine: "+ Añadir línea",
  moneyLegend: "Moneda, impuestos y pago",
  currency: "Moneda",
  taxName: "Impuesto",
  taxNamePlaceholder: "IVA, IGV, IGIC",
  taxRate: "Tipo de impuesto %",
  discountRate: "Descuento %",
  shippingField: "Otros importes sin impuesto",
  amountPaid: "Importe pagado",
  amountAlreadyPaid: "Anticipo ya pagado",
  paidInFull: "Pagado por completo",
  paymentMethod: "Forma de pago",
  paymentMethods: ["Transferencia bancaria", "Efectivo", "Tarjeta", "Bizum", "Domiciliación bancaria", "PayPal", "Wise", "Mercado Pago", "Cheque"],
  notes: "Observaciones",
  terms: "Condiciones de pago",
  termsField: "Condiciones y datos de pago",
  termsPlaceholder: "Ej.: banco, IBAN, CLABE o CBU, titular y concepto de la transferencia",
  acknowledgement: "Conformidad",
  branding: "Logo y color",
  uploadLogo: "Subir logo",
  changeLogo: "Cambiar logo",
  removeLogo: "Quitar logo",
  colour: "Color",
  remember: "Recordar los datos de mi negocio en este dispositivo",
  showCredit: "Mostrar una línea pequeña «Hecho con ToolMint» al pie",

  creatingPdf: "Creando el PDF…",
  download: "Descargar {doc} en PDF",
  creatingShort: "Creando…",
  downloadShort: "Descargar PDF",
  newBlank: "Empezar otra",
  downloaded: "PDF descargado.",
  downloadedDetail: "Si marcaste «Recordar», tus datos estarán listos la próxima vez y el siguiente documento llevará el número {number}.",
  logoTypeError: "Elige un logo en formato PNG o JPG.",
  logoSizeError: "El logo pesa más de 1,5 MB. Usa una imagen más pequeña.",
  pdfError: "No se ha podido crear el PDF. Inténtalo de nuevo.",
  privacy: "Todo se crea en tu navegador. Nada de lo que escribes se sube a internet.",
  previewAria: "Vista previa del documento",
  itemCountOne: "{n} concepto",
  itemCountMany: "{n} conceptos",

  namePlaceholder: "Nombre",
  itemPlaceholder: "Descripción del concepto",
  logoAlt: "Logo",
  taxId: "ID fiscal",
  taxIdProminent: "ID fiscal",
  subtotal: "Subtotal",
  discount: "Descuento",
  tax: "Impuesto",
  shipping: "Otros importes",
  total: "Total",
  balance: "Saldo",
  balanceDue: "Pendiente de pago",
  paidStamp: "PAGADO",
  credit: "Hecho con ToolMint.tools – facturas en PDF gratis",

  taxableBase: "Base imponible",
  withholdingField: "Retención",
  currencyInTotal: true,
  currencies: [
    { code: "EUR", label: "Euro (EUR)" },
    { code: "MXN", label: "Peso mexicano (MXN)" },
    { code: "COP", label: "Peso colombiano (COP)" },
    { code: "ARS", label: "Peso argentino (ARS)" },
    { code: "CLP", label: "Peso chileno (CLP)" },
    { code: "PEN", label: "Sol peruano (PEN)" },
    { code: "USD", label: "Dólar estadounidense (USD)" },
    { code: "UYU", label: "Peso uruguayo (UYU)" },
    { code: "BOB", label: "Boliviano (BOB)" },
    { code: "PYG", label: "Guaraní paraguayo (PYG)" },
    { code: "GTQ", label: "Quetzal guatemalteco (GTQ)" },
    { code: "HNL", label: "Lempira hondureño (HNL)" },
    { code: "NIO", label: "Córdoba nicaragüense (NIO)" },
    { code: "CRC", label: "Colón costarricense (CRC)" },
    { code: "DOP", label: "Peso dominicano (DOP)" },
    { code: "GBP", label: "Libra esterlina (GBP)" },
    { code: "CHF", label: "Franco suizo (CHF)" },
    { code: "CAD", label: "Dólar canadiense (CAD)" },
    { code: "BRL", label: "Real brasileño (BRL)" },
  ],
  conversions: {
    quote: [{ slug: "es/generador-de-facturas", href: "/es/generador-de-facturas", label: "Pasar a factura" }],
    invoice: [{ slug: "es/generador-de-recibos", href: "/es/generador-de-recibos", label: "Hacer el recibo" }],
  },
  countryQuestion: "¿Desde qué país facturas?",
  countries: [
    {
      id: "es",
      label: "España",
      currency: "EUR",
      taxLabel: "IVA",
      taxRate: 21,
      taxIdLabel: "NIF",
      withholdingLabel: "Retención IRPF",
      note: "Tipo general de IVA (21 %). Cámbialo si te corresponde otro. Si eres profesional y facturas a una empresa, añade la retención de IRPF más abajo.",
    },
    {
      id: "mx",
      label: "México",
      currency: "MXN",
      taxLabel: "IVA",
      taxRate: 16,
      taxIdLabel: "RFC",
      withholdingLabel: "Retención ISR",
      note: "Tasa general de IVA (16 %). Este PDF no es un CFDI: si tu cliente necesita factura fiscal, debes timbrarla ante el SAT.",
    },
    {
      id: "co",
      label: "Colombia",
      currency: "COP",
      taxLabel: "IVA",
      taxRate: 19,
      taxIdLabel: "NIT",
      withholdingLabel: "Retención en la fuente",
      note: "Tarifa general de IVA (19 %). Este PDF no es una factura electrónica validada por la DIAN.",
    },
    {
      id: "ar",
      label: "Argentina",
      currency: "ARS",
      taxLabel: "IVA",
      taxRate: 21,
      taxIdLabel: "CUIT",
      withholdingLabel: "Retención",
      note: "Alícuota general de IVA (21 %). Este PDF no lleva CAE: no reemplaza a la factura electrónica de ARCA.",
    },
    {
      id: "cl",
      label: "Chile",
      currency: "CLP",
      taxLabel: "IVA",
      taxRate: 19,
      taxIdLabel: "RUT",
      withholdingLabel: "Retención",
      note: "Tasa general de IVA (19 %). Este PDF no es un documento tributario electrónico (DTE) del SII.",
    },
    {
      id: "pe",
      label: "Perú",
      currency: "PEN",
      taxLabel: "IGV",
      taxRate: 18,
      taxIdLabel: "RUC",
      withholdingLabel: "Retención",
      note: "Tasa total de IGV (18 %). Este PDF no es un comprobante de pago electrónico de la SUNAT.",
    },
    {
      id: "other",
      label: "Otro país",
      currency: "USD",
      taxLabel: "IVA",
      taxRate: 0,
      taxIdLabel: "ID fiscal",
      withholdingLabel: "Retención",
      note: "Elige tu moneda y escribe el impuesto que corresponda. Consulta si tu país exige factura electrónica.",
    },
  ],
};

/** Page copy that has no English counterpart in DocConfig. */
export type LocalizedDocPage = {
  path: string;
  /** Visible "last checked" line under the legal section. Change it only after re-checking the rules. */
  checked?: string;
  config: DocConfig;
  badges: string;
  breadcrumbHome: string;
  howTo: { name: string; steps: { name: string; text: string }[] };
  mustIncludeTitle: string;
  mustIncludeIntro: string;
  example: {
    title: string;
    intro: string;
    rows: { label: string; value: string; strong?: boolean }[];
    after: string[];
  };
  countries: {
    title: string;
    intro: string;
    headers: [string, ...string[]];
    rows: [string, ...string[]][];
    note: string;
  };
  legal: { title: string; paragraphs: string[] };
  faqTitle: string;
  relatedTitle: string;
  related: { href: string; name: string; desc: string }[];
};

export const ES_INVOICE: LocalizedDocPage = {
  path: "/es/generador-de-facturas",
  config: {
    slug: "es/generador-de-facturas",
    kind: "invoice",
    name: "Generador de facturas",
    shortDesc: "Crea una factura con IVA y retención, y descárgala en PDF.",
    docTitle: "FACTURA",
    numberLabel: "Factura n.º",
    numberPrefix: "F-",
    dateLabel: "Fecha",
    dueLabel: "Vencimiento",
    dueDays: 30,
    fromLabel: "Emisor",
    toLabel: "Cliente",
    showPrices: true,
    showPayment: true,
    paidStamp: false,
    taxIdProminent: true,
    defaultTaxLabel: "IVA",
    defaultTaxRate: 21,
    defaultCurrency: "EUR",
    defaultPaymentMethod: "Transferencia bancaria",
    defaultNotes: "Gracias por su confianza.",
    defaultTerms: "Pago a 30 días desde la fecha de la factura.",
    metaTitle: "Generador de facturas gratis en PDF, sin registro",
    metaDescription:
      "Crea facturas online gratis con IVA, retención de IRPF y tu logo. Elige tu país y tu moneda y descarga el PDF al momento. Sin registro ni marca de agua.",
    h1: "Generador de facturas gratis",
    intro:
      "Rellena tus datos, añade lo que vas a cobrar y descarga una factura en PDF lista para enviar. Al elegir tu país se ajustan la moneda, el impuesto y el nombre del número fiscal, y puedes restar la retención de IRPF si eres autónomo en España.",
    keywords: [
      "generador de facturas",
      "generador de facturas gratis",
      "hacer facturas online",
      "crear factura pdf",
      "factura autónomo con irpf",
      "plantilla de factura",
    ],
    mustInclude: [
      "Número de factura y, si la usas, serie. La numeración debe ser correlativa dentro de cada serie.",
      "Fecha de expedición. Si el trabajo se hizo o se cobró un anticipo en otra fecha, indícala también: puedes escribirla en «Observaciones».",
      "Tu nombre y apellidos o razón social, tu NIF y tu domicilio.",
      "Nombre o razón social del cliente, su domicilio y su NIF cuando sea empresa o profesional. Si es un particular, el domicilio no es obligatorio.",
      "Descripción de cada producto o servicio, con el precio unitario sin impuestos y los descuentos.",
      "Tipo de IVA aplicado y cuota de IVA, separada de la base imponible.",
      "Si la operación está exenta o hay inversión del sujeto pasivo, la mención correspondiente. También va en «Observaciones».",
    ],
    faqs: [
      {
        q: "¿Es gratis de verdad?",
        a: "Sí. Puedes crear y descargar todas las facturas que necesites, sin registro, sin periodo de prueba y sin marca de agua. La línea pequeña «Hecho con ToolMint» del pie se quita desmarcando una casilla.",
      },
      {
        q: "¿Cómo pongo la retención de IRPF en la factura?",
        a: "Elige «España» y escribe el porcentaje en el campo «Retención IRPF %». Se calcula sobre la base imponible y se resta del total. El tipo general para profesionales es del 15 %, y del 7 % para nuevos profesionales en el año de inicio y los dos siguientes, si cumplen los requisitos. No se aplica cuando el cliente es un particular.",
      },
      {
        q: "¿Puedo usar varios tipos de IVA en la misma factura?",
        a: "No. La herramienta aplica un solo tipo a toda la factura. Si vendes productos con tipos distintos, haz una factura para cada tipo o usa un programa de facturación que los desglose.",
      },
      {
        q: "¿Qué numeración debo usar?",
        a: "Una secuencia correlativa, sin saltos ni repeticiones: F-0001, F-0002… Muchos negocios añaden el año, por ejemplo 2027-001. Tras cada descarga, el generador propone el número siguiente en ese mismo dispositivo.",
      },
      {
        q: "¿Dónde se guardan mis datos?",
        a: "En tu navegador. El PDF se crea en tu propio dispositivo y no enviamos su contenido a ningún servidor. Si marcas «Recordar», se guardan los datos de tu negocio, pero no las facturas: conserva una copia de cada PDF, porque la ley obliga a guardarlas.",
      },
      {
        q: "¿Qué diferencia hay entre factura, presupuesto y recibo?",
        a: "El presupuesto (o cotización) informa del precio antes de empezar. La factura documenta la venta y pide el pago. El recibo confirma que el dinero ya se ha cobrado, pero no sustituye a la factura.",
      },
    ],
    related: [],
  },
  badges: "Gratis · Sin registro · Sin marca de agua · Funciona en el móvil",
  breadcrumbHome: "Inicio",
  howTo: {
    name: "Cómo hacer una factura online",
    steps: [
      { name: "Elige tu país", text: "Se ajustan la moneda, el impuesto y el nombre del número fiscal (NIF, RFC, NIT, CUIT, RUT o RUC)." },
      { name: "Escribe los datos", text: "Completa tus datos en «Emisor» y los de la otra parte en «Cliente»." },
      { name: "Añade los conceptos", text: "Pon una línea por producto o servicio, con su cantidad y su precio sin impuestos." },
      { name: "Revisa impuestos y pago", text: "Comprueba el tipo de impuesto, añade la retención si te corresponde e indica cómo quieres cobrar." },
      { name: "Descarga el PDF", text: "Mira la vista previa y descarga la factura para enviarla o imprimirla." },
    ],
  },
  mustIncludeTitle: "Qué debe llevar una factura en España",
  mustIncludeIntro:
    "El contenido mínimo de una factura completa lo fija el Reglamento de facturación (Real Decreto 1619/2012). Estos son los datos que necesita casi cualquier autónomo o pyme:",
  example: {
    title: "Ejemplo de factura de autónomo con IVA e IRPF",
    intro: "Una diseñadora factura 1.000 € a una empresa española, con el 21 % de IVA y el 15 % de retención:",
    rows: [
      { label: "Base imponible", value: "1.000,00 €" },
      { label: "IVA (21 %)", value: "+ 210,00 €" },
      { label: "Retención IRPF (15 %)", value: "− 150,00 €" },
      { label: "Total a cobrar", value: "1.060,00 €", strong: true },
    ],
    after: [
      "El IVA y la retención se calculan sobre la misma base: los 1.000 €. La empresa te paga 1.060 € e ingresa los 150 € en Hacienda a cuenta de tu IRPF.",
      "Si el cliente fuera un particular, no habría retención y el total sería de 1.210 €.",
    ],
  },
  countries: {
    title: "Impuesto y número fiscal en cada país",
    intro:
      "En gran parte de América Latina, la factura con validez fiscal es electrónica y se emite a través de la autoridad tributaria o de un proveedor autorizado. Esta es la referencia que usa el generador:",
    headers: ["País", "Impuesto general", "Número fiscal", "Factura fiscal oficial"],
    rows: [
      ["España", "IVA 21 %", "NIF", "Factura según el RD 1619/2012"],
      ["México", "IVA 16 %", "RFC", "CFDI timbrado (SAT)"],
      ["Colombia", "IVA 19 %", "NIT", "Factura electrónica validada por la DIAN"],
      ["Argentina", "IVA 21 %", "CUIT", "Factura electrónica con CAE (ARCA)"],
      ["Chile", "IVA 19 %", "RUT", "Documento tributario electrónico (SII)"],
      ["Perú", "IGV 18 %", "RUC", "Comprobante de pago electrónico (SUNAT)"],
    ],
    note: "Hay tipos reducidos, exenciones y regímenes especiales en todos los países. En Canarias se aplica el IGIC en lugar del IVA: puedes cambiar el nombre y el porcentaje del impuesto.",
  },
  legal: {
    title: "Cuándo te sirve este PDF y cuándo no",
    paragraphs: [
      "En México, Colombia, Argentina, Chile y Perú, este PDF no sustituye a la factura electrónica oficial. Úsalo como documento comercial: para detallar un cobro, pedir un anticipo o facturar a un cliente extranjero que solo necesita un PDF, siempre que emitas además el comprobante oficial cuando la ley te lo exija.",
      "En España, ToolMint no es un sistema VeriFactu: no genera registros de facturación, no añade el código QR y no envía nada a la Agencia Tributaria. Los sistemas informáticos de facturación deben estar adaptados antes del 6 de octubre de 2028, tras el aplazamiento aprobado por el Real Decreto-ley 43/2026. En el País Vasco se aplica TicketBAI, que tiene sus propios requisitos.",
      "Esta página ofrece información general, no asesoramiento fiscal. Si tienes dudas sobre tu caso, consulta a tu gestor o contador.",
    ],
  },
  faqTitle: "Preguntas frecuentes",
  relatedTitle: "Otros documentos",
  related: [
    { href: "/es/generador-de-presupuestos", name: "Generador de presupuestos y cotizaciones", desc: "Envía un precio cerrado antes de empezar el trabajo." },
    { href: "/es/generador-de-recibos", name: "Generador de recibos", desc: "Confirma que ya has cobrado." },
    { href: "/tools/proforma-invoice-generator", name: "Factura proforma (en inglés)", desc: "Pide un pago por adelantado." },
    { href: "/tools/credit-note-generator", name: "Nota de crédito (en inglés)", desc: "Devuelve un importe o corrige una factura." },
    { href: "/es/plantillas-de-factura/reformas", name: "Plantilla de factura de reformas", desc: "Obra por fases, extras y cuándo aplicar el IVA del 10 %." },
    { href: "/es/plantillas-de-factura/disenador-grafico", name: "Plantilla de factura para diseñador gráfico", desc: "Logotipo, rondas de cambios, cesión de derechos y retención." },
    { href: "/es/plantillas-de-factura/clases-particulares", name: "Plantilla de factura de clases particulares", desc: "Clases por mes o por bono, exentas de IVA." },
  ],
};
