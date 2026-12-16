/**
 * Spanish quote generator: /es/generador-de-presupuestos.
 *
 * One page for both names: "presupuesto" (Spain, Argentina) and "cotización"
 * (Mexico, Colombia, Chile, Peru). The country buttons change the printed title.
 * Do not add a second "cotizaciones" page: it would be a near-duplicate.
 */
import type { CountryPreset, DocUi } from "@/lib/doc-ui";
import { ES_UI, type LocalizedDocPage } from "@/lib/es-docs";

const PRESUPUESTO = "PRESUPUESTO";
const COTIZACION = "COTIZACIÓN";

const BY_COUNTRY: Record<string, { docTitle: string; note: string }> = {
  es: {
    docTitle: PRESUPUESTO,
    note: "Tipo general de IVA (21 %). Si eres profesional y tu cliente es una empresa, puedes mostrar ya la retención de IRPF para que sepa cuánto te pagará.",
  },
  mx: { docTitle: COTIZACION, note: "El documento se titula «Cotización», con la tasa general de IVA (16 %)." },
  co: { docTitle: COTIZACION, note: "El documento se titula «Cotización», con la tarifa general de IVA (19 %). Si no eres responsable de IVA, ponlo en 0." },
  ar: { docTitle: PRESUPUESTO, note: "El documento se titula «Presupuesto», con la alícuota general de IVA (21 %). Si eres monotributista, pon el IVA en 0." },
  cl: { docTitle: COTIZACION, note: "El documento se titula «Cotización», con la tasa general de IVA (19 %)." },
  pe: { docTitle: COTIZACION, note: "El documento se titula «Cotización», con la tasa total de IGV (18 %)." },
  other: { docTitle: COTIZACION, note: "Elige tu moneda y escribe el impuesto que corresponda en tu país." },
};

export const ES_QUOTE_UI: DocUi = {
  ...ES_UI,
  address: "Dirección",
  terms: "Condiciones",
  termsField: "Condiciones y aceptación",
  termsPlaceholder: "Ej.: anticipo, plazo de entrega, qué no está incluido",
  credit: "Hecho con ToolMint.tools – presupuestos en PDF gratis",
  newBlank: "Empezar de nuevo",
  countryQuestion: "¿En qué país trabajas?",
  countries: ES_UI.countries?.map((c): CountryPreset => ({ ...c, ...BY_COUNTRY[c.id] })),
};

export const ES_QUOTE: LocalizedDocPage = {
  path: "/es/generador-de-presupuestos",
  config: {
    slug: "es/generador-de-presupuestos",
    kind: "quote",
    name: "Generador de presupuestos y cotizaciones",
    shortDesc: "Envía un precio claro, con impuestos y fecha de validez, antes de empezar.",
    docTitle: PRESUPUESTO,
    numberLabel: "N.º",
    numberPrefix: "P-",
    dateLabel: "Fecha",
    dueLabel: "Válido hasta",
    dueDays: 30,
    fromLabel: "De",
    toLabel: "Para",
    showPrices: true,
    showPayment: false,
    paidStamp: false,
    taxIdProminent: false,
    defaultTaxLabel: "IVA",
    defaultTaxRate: 21,
    defaultCurrency: "EUR",
    defaultNotes: "Quedamos a su disposición para cualquier consulta.",
    defaultTerms:
      "Precios válidos hasta la fecha indicada. Los trabajos no incluidos en este documento se cobran aparte.\n\nAceptado por (nombre, firma y fecha): ______________________________",
    metaTitle: "Generador de presupuestos y cotizaciones gratis en PDF",
    metaDescription:
      "Crea un presupuesto o cotización online con IVA, tu logo y fecha de validez. Descarga el PDF gratis y pásalo a factura con un clic. Sin registro.",
    h1: "Generador de presupuestos y cotizaciones gratis",
    intro:
      "Detalla el trabajo, pon tus precios y descarga un PDF profesional para enviar a tu cliente. El documento se titula «Presupuesto» o «Cotización» según tu país, lleva fecha de validez y se puede pasar a factura con un clic, sin volver a escribir los datos.",
    keywords: [
      "generador de presupuestos",
      "hacer presupuesto online",
      "generador de cotizaciones",
      "hacer cotización en línea",
      "plantilla de presupuesto pdf",
      "formato de cotización",
    ],
    mustInclude: [
      "Número y fecha, para saber qué versión acepta el cliente.",
      "Tus datos de contacto y los de tu cliente.",
      "Qué incluye el precio, en líneas separadas. Anota también lo que no incluye: ahí empiezan casi todos los malentendidos.",
      "Cantidad y precio de cada concepto, descuentos e impuesto desglosado.",
      "Precio total con impuestos, que es lo que el cliente va a pagar.",
      "Fecha de validez. Entre 15 y 30 días es lo más habitual.",
      "Plazo de entrega, anticipo y forma de pago.",
      "Espacio para que el cliente lo acepte con su nombre, firma y fecha.",
    ],
    faqs: [
      {
        q: "¿Qué diferencia hay entre presupuesto y cotización?",
        a: "En la práctica, casi ninguna: los dos informan del precio antes de empezar. En España y Argentina se dice «presupuesto», y en México, Colombia, Chile o Perú es más común «cotización». Cuando se distinguen, la cotización suele dar el precio de unos productos concretos y el presupuesto, el coste de un proyecto completo.",
      },
      {
        q: "¿Puedo convertir el presupuesto en factura?",
        a: "Sí. Pulsa «Pasar a factura» y se copian tus datos, los del cliente, los conceptos, los impuestos y la moneda. El número del presupuesto queda como referencia en la factura. Hazlo antes de cerrar la página, porque tus presupuestos no se guardan en ningún sitio: solo conservas el PDF.",
      },
      {
        q: "¿Cuánto tiempo debe ser válido un presupuesto?",
        a: "Lo habitual es entre 15 y 30 días. Usa un plazo más corto si el precio de tus materiales cambia con frecuencia o si la inflación de tu país es alta. El generador propone 30 días y puedes cambiar la fecha.",
      },
      {
        q: "¿Pongo los precios con IVA o sin IVA?",
        a: "Escribe los precios sin impuestos: el generador calcula el IVA aparte y muestra el total. Así una empresa ve la base y el impuesto, y un particular ve el precio final que va a pagar.",
      },
      {
        q: "¿Un presupuesto aceptado es un contrato?",
        a: "En España, sí: cuando el cliente lo acepta dentro del plazo, obliga a las dos partes. La aceptación de palabra también cuenta, pero es difícil de demostrar, así que pide una firma o un correo de confirmación.",
      },
      {
        q: "¿Puedo cobrar por hacer un presupuesto?",
        a: "En general sí, si avisas del precio antes de prepararlo y el cliente está de acuerdo. Muchos profesionales lo descuentan de la factura si el trabajo sale adelante. Algunos oficios, como los talleres de reparación, tienen normas propias.",
      },
    ],
    related: [],
  },
  badges: "Gratis · Sin registro · Sin marca de agua · Se convierte en factura",
  breadcrumbHome: "Inicio",
  howTo: {
    name: "Cómo hacer un presupuesto o una cotización",
    steps: [
      { name: "Elige tu país", text: "Cambian el título del documento, la moneda, el impuesto y el nombre del número fiscal." },
      { name: "Añade los datos", text: "Los tuyos van en «De» y los de tu cliente, en «Para»." },
      { name: "Desglosa el trabajo", text: "Usa una línea para cada tarea, producto o material, con su cantidad y su precio sin impuestos." },
      { name: "Fija la validez y las condiciones", text: "Revisa la fecha límite y escribe el plazo de entrega, el anticipo y lo que no está incluido." },
      { name: "Descarga y envía el PDF", text: "Revisa la vista previa, descarga el PDF y envíalo por correo o WhatsApp. Pide que te lo devuelvan firmado o que lo acepten por escrito." },
    ],
  },
  mustIncludeTitle: "Qué debe llevar un presupuesto",
  mustIncludeIntro: "Un buen presupuesto responde a tres preguntas: qué vas a hacer, cuánto cuesta y hasta cuándo vale el precio. Incluye:",
  example: {
    title: "Ejemplo de presupuesto con IVA y anticipo",
    intro: "Una diseñadora de España presupuesta una página web para un restaurante:",
    rows: [
      { label: "Diseño de 5 páginas (5 × 140 €)", value: "700,00 €" },
      { label: "Redacción de textos", value: "200,00 €" },
      { label: "Base imponible", value: "900,00 €" },
      { label: "IVA (21 %)", value: "+ 189,00 €" },
      { label: "Total", value: "1.089,00 €", strong: true },
    ],
    after: [
      "En las condiciones escribe: «Anticipo del 30 % (326,70 €) para empezar y el resto a la entrega. Entrega en 4 semanas. No incluye fotografías ni el dominio».",
      "El anticipo también se factura: en España, cuando cobras una parte por adelantado, debes emitir una factura por ese importe.",
    ],
  },
  countries: {
    title: "Presupuesto o cotización: cómo se llama en cada país",
    intro: "Usa la palabra que espera tu cliente. El generador cambia el título y ajusta el impuesto general y el número fiscal:",
    headers: ["País", "Nombre habitual", "Impuesto general", "Número fiscal"],
    rows: [
      ["España", "Presupuesto", "IVA 21 %", "NIF"],
      ["México", "Cotización", "IVA 16 %", "RFC"],
      ["Colombia", "Cotización", "IVA 19 %", "NIT"],
      ["Argentina", "Presupuesto", "IVA 21 %", "CUIT"],
      ["Chile", "Cotización o presupuesto", "IVA 19 %", "RUT"],
      ["Perú", "Cotización o proforma", "IGV 18 %", "RUC"],
    ],
    note: "Si tu actividad está exenta o tiene un tipo reducido, cambia el porcentaje del impuesto antes de enviar el documento.",
  },
  legal: {
    title: "¿Te obliga un presupuesto?",
    paragraphs: [
      "Un presupuesto es una oferta. Mientras está vigente, el cliente puede aceptarla, y desde ese momento debes respetar el precio y el trabajo descritos. Por eso importan tanto la fecha de validez y la lista de lo que no está incluido.",
      "Si aparece un trabajo imprevisto, no lo sumes después en la factura: envía un presupuesto adicional y espera a que el cliente lo apruebe.",
      "Algunos servicios a consumidores, como las reparaciones de vehículos o de electrodomésticos, tienen reglas propias sobre el presupuesto previo. Consulta las de tu comunidad autónoma o tu país. Esta página ofrece información general, no asesoramiento legal.",
    ],
  },
  faqTitle: "Preguntas frecuentes",
  relatedTitle: "Otros documentos",
  related: [
    { href: "/es/generador-de-facturas", name: "Generador de facturas", desc: "Cobra el trabajo con una factura con IVA y retención." },
    { href: "/es/generador-de-recibos", name: "Generador de recibos", desc: "Confirma el anticipo o el pago final." },
    { href: "/tools/proforma-invoice-generator", name: "Factura proforma (en inglés)", desc: "Pide un pago por adelantado." },
    { href: "/tools/purchase-order-generator", name: "Orden de compra (en inglés)", desc: "Haz un pedido a un proveedor." },
  ],
};
