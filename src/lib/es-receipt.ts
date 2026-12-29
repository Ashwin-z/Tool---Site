/**
 * Spanish receipt generator: /es/generador-de-recibos.
 *
 * Facts checked on 2026-12-16:
 *  - Rent receipts: art. 17.4 LAU (Ley 29/1994)
 *  - Cash limit of 1 000 € when a business or professional takes part: AEAT (Ley 7/2012, Ley 11/2021)
 *  - Simplified invoice up to 400 € (3 000 € in some trades): AEAT, Manual práctico IVA 2026
 *  - Boleta de honorarios electrónica (SII), recibo por honorarios electrónico (SUNAT),
 *    factura C for monotributistas (ARCA)
 */
import type { CountryPreset, DocUi } from "@/lib/doc-ui";
import { ES_UI, type LocalizedDocPage } from "@/lib/es-docs";

const NOTES: Record<string, string> = {
  es: "Recibo sin IVA por defecto. Si cobras como empresa o profesional, el recibo no sustituye a la factura.",
  mx: "Sirve como constancia de pago. No es un CFDI: si tu cliente necesita comprobante fiscal, debes emitirlo aparte.",
  co: "Sirve como constancia de pago. No reemplaza la factura electrónica validada por la DIAN.",
  ar: "Es un recibo de pago común. No es un comprobante fiscal de ARCA ni reemplaza a la factura.",
  cl: "Sirve como constancia de pago. No es una boleta de honorarios electrónica ni otro documento del SII.",
  pe: "Sirve como constancia de pago. No es un recibo por honorarios electrónico de la SUNAT.",
  other: "Elige tu moneda. Consulta si tu país exige además un comprobante fiscal.",
};

export const ES_RECEIPT_UI: DocUi = {
  ...ES_UI,
  address: "Dirección",
  amountPaid: "Importe recibido",
  paidInFull: "Pagado por completo",
  balance: "Saldo pendiente",
  // Most receipts carry no tax, so a "taxable base" line would only confuse.
  taxableBase: undefined,
  terms: "Firma",
  termsField: "Firma (borra esta línea si no la necesitas)",
  termsPlaceholder: "Ej.: Firma: ____________________",
  newBlank: "Empezar otro",
  credit: "Hecho con ToolMint.tools – recibos en PDF gratis",
  countryQuestion: "¿En qué país estás?",
  countries: ES_UI.countries?.map((c): CountryPreset => ({ ...c, note: NOTES[c.id] ?? c.note })),
  amountInWords: "Importe recibido en letra",
  amountInWordsToggle: "Escribir el importe en letra",
};

export const ES_RECEIPT: LocalizedDocPage = {
  path: "/es/generador-de-recibos",
  config: {
    slug: "es/generador-de-recibos",
    kind: "receipt",
    name: "Generador de recibos",
    shortDesc: "Confirma que has cobrado con un recibo numerado y el importe en letra.",
    docTitle: "RECIBO",
    numberLabel: "Recibo n.º",
    numberPrefix: "R-",
    dateLabel: "Fecha de pago",
    dueLabel: null,
    dueDays: 0,
    fromLabel: "Recibido por",
    toLabel: "Recibido de",
    showPrices: true,
    showPayment: true,
    paidStamp: true,
    taxIdProminent: false,
    defaultTaxLabel: "IVA",
    defaultTaxRate: 0,
    defaultCurrency: "EUR",
    defaultPaymentMethod: "Efectivo",
    defaultNotes: "",
    defaultTerms: "Recibí conforme (nombre y firma): ______________________________",
    metaTitle: "Generador de recibos gratis en PDF, sin registro",
    metaDescription:
      "Haz un recibo de pago online gratis: alquiler, servicios, anticipos o efectivo. El importe en letra se escribe automáticamente. Sin registro.",
    h1: "Generador de recibos de pago gratis",
    intro:
      "Escribe quién paga, quién cobra y por qué concepto, y descarga un recibo en PDF listo para firmar. El importe aparece también en letra, en euros, pesos, soles u otra moneda, y puedes dejar constancia de un pago parcial con el saldo que queda.",
    keywords: [
      "generador de recibos",
      "hacer recibo online",
      "recibo de pago pdf",
      "recibo de alquiler",
      "recibo de dinero en efectivo",
      "plantilla de recibo",
    ],
    mustInclude: [
      "Número de recibo y fecha en la que se recibió el dinero.",
      "Nombre de quien paga y de quien cobra. Añade el número de identificación si el recibo es por un importe alto o por un alquiler.",
      "Concepto claro: «Alquiler de enero de 2027, calle Mayor 3» ayuda mucho más que «Pago».",
      "Importe en cifras y en letra. El importe en letra evita errores de lectura y dificulta que alguien lo modifique.",
      "Forma de pago: efectivo, transferencia, tarjeta, Bizum… Si hay un número de operación, escríbelo en «Referencia».",
      "Saldo pendiente, si solo se ha pagado una parte.",
      "Firma de quien recibe el dinero, sobre todo si el pago es en efectivo.",
    ],
    faqs: [
      {
        q: "¿Puedo usarlo como recibo de alquiler?",
        a: "Sí. Pon al propietario en «Recibido por», al inquilino en «Recibido de» y una línea para la renta del mes. Añade en líneas separadas el agua, la luz o la comunidad si también los cobras. En España, la Ley de Arrendamientos Urbanos obliga al propietario a entregar recibo, salvo que se haya pactado un medio de pago que ya lo acredite, como la transferencia.",
      },
      {
        q: "¿Cómo hago un recibo de un anticipo o de un pago parcial?",
        a: "Escribe el precio completo en los conceptos y lo que has cobrado de verdad en «Importe recibido». El recibo mostrará el saldo pendiente, y el importe en letra será el de la cantidad recibida.",
      },
      {
        q: "¿Un recibo vale como factura?",
        a: "No. El recibo demuestra que se ha pagado, pero no sirve para deducir el IVA ni reemplaza a la factura o al comprobante electrónico que exija tu país. Si vendes como empresa o profesional, emite primero la factura y, si tu cliente lo pide, también el recibo.",
      },
      {
        q: "¿Es obligatorio firmar el recibo?",
        a: "Lo recomendable es que lo firme quien recibe el dinero, porque así el recibo tiene más fuerza como prueba. Es especialmente importante en los pagos en efectivo, que no dejan rastro en el banco. Imprime dos copias: una para cada parte.",
      },
      {
        q: "¿Hay un límite para cobrar en efectivo en España?",
        a: "Sí. Si una de las partes actúa como empresa o profesional, no se pueden pagar en efectivo operaciones de 1.000 € o más, ni siquiera divididas en varios pagos. El límite sube a 10.000 € si paga un particular sin domicilio fiscal en España. Entre particulares no se aplica ese límite.",
      },
      {
        q: "¿Cómo se escribe el importe en letra?",
        a: "El generador lo hace por ti según la moneda: «Doscientos cincuenta euros con cincuenta céntimos», «Doscientos cincuenta pesos 50/100 M.N.» en México o «Doscientos cincuenta con 50/100 soles» en Perú. Si no lo quieres, desmarca la casilla «Escribir el importe en letra».",
      },
      {
        q: "¿Es gratis? ¿Se guardan mis recibos?",
        a: "Es gratis, sin registro y sin marca de agua. El PDF se crea en tu dispositivo y no enviamos su contenido a ningún servidor. Si marcas «Recordar», se guardan los datos de tu negocio en ese navegador, pero no los recibos: conserva una copia de cada PDF.",
      },
    ],
    related: [],
  },
  badges: "Gratis · Sin registro · Importe en letra · Funciona en el móvil",
  breadcrumbHome: "Inicio",
  howTo: {
    name: "Cómo hacer un recibo de pago",
    steps: [
      { name: "Elige tu país", text: "Se ajustan la moneda y el nombre del número de identificación (NIF, RFC, NIT, CUIT, RUT o RUC)." },
      { name: "Indica quién cobra y quién paga", text: "Quien recibe el dinero va en «Recibido por» y quien lo entrega, en «Recibido de»." },
      { name: "Describe el pago", text: "Añade una línea por cada concepto: el alquiler, un servicio, un anticipo…" },
      { name: "Anota lo que has recibido", text: "Pulsa «Pagado por completo» para que aparezca el sello PAGADO, o escribe la cantidad si es un pago parcial." },
      { name: "Descarga y firma", text: "Descarga el PDF, imprímelo y fírmalo, o envíalo por correo o WhatsApp." },
    ],
  },
  mustIncludeTitle: "Qué debe llevar un recibo",
  mustIncludeIntro: "No hay un modelo único obligatorio para un recibo entre dos personas, pero para que sirva como prueba de pago conviene que incluya:",
  example: {
    title: "Ejemplo de recibo de alquiler",
    intro: "Un propietario cobra la renta de enero, el agua y la comunidad de una vivienda:",
    rows: [
      { label: "Alquiler de enero de 2027", value: "750,00 €" },
      { label: "Agua", value: "22,40 €" },
      { label: "Gastos de comunidad", value: "45,00 €" },
      { label: "Total recibido", value: "817,40 €", strong: true },
    ],
    after: [
      "Importe en letra: ochocientos diecisiete euros con cuarenta céntimos.",
      "En España, el recibo del alquiler debe detallar por separado la renta y cada uno de los demás conceptos. Por eso es mejor usar una línea para cada uno que escribir solo el total.",
      "Si el inquilino hubiera pagado solo 500 €, el recibo mostraría un importe recibido de 500,00 € y un saldo pendiente de 317,40 €.",
    ],
  },
  countries: {
    title: "Cuándo no basta con un recibo",
    intro:
      "Un recibo sencillo sirve para dejar constancia de un pago. Si cobras por tu trabajo como profesional independiente, muchos países exigen un comprobante fiscal propio, aunque a veces también se llame «recibo»:",
    headers: ["País", "Comprobante por servicios profesionales", "Número fiscal", "Dónde se emite"],
    rows: [
      ["España", "Factura, completa o simplificada", "NIF", "Tu programa o modelo de facturas"],
      ["México", "CFDI (factura electrónica)", "RFC", "SAT o un proveedor autorizado"],
      ["Colombia", "Factura electrónica, si estás obligado a facturar", "NIT", "DIAN o un proveedor autorizado"],
      ["Argentina", "Factura electrónica (C si eres monotributista)", "CUIT", "ARCA"],
      ["Chile", "Boleta de honorarios electrónica", "RUT", "SII"],
      ["Perú", "Recibo por honorarios electrónico", "RUC", "SUNAT"],
    ],
    note: "En Perú, no confundas este recibo con el recibo por honorarios electrónico: ese se emite en la SUNAT con tu Clave SOL. En Chile ocurre lo mismo con la boleta de honorarios y el SII.",
  },
  legal: {
    title: "Recibo, factura o factura simplificada",
    paragraphs: [
      "La factura documenta la venta y el recibo confirma el cobro. Son documentos distintos y pueden convivir: muchos negocios envían la factura primero y entregan el recibo cuando les pagan.",
      "En España, los antiguos tiques se llaman ahora facturas simplificadas. Se pueden usar, en general, hasta 400 € con IVA incluido, y hasta 3.000 € en actividades como el comercio minorista. Este generador no hace facturas simplificadas: hace recibos de pago.",
      "Emite recibos solo por dinero que hayas recibido de verdad. Esta página ofrece información general, no asesoramiento legal ni fiscal.",
    ],
  },
  faqTitle: "Preguntas frecuentes",
  relatedTitle: "Otros documentos",
  related: [
    { href: "/es/generador-de-facturas", name: "Generador de facturas", desc: "Crea una factura con IVA y retención, y descárgala en PDF." },
    { href: "/es/generador-de-presupuestos", name: "Generador de presupuestos y cotizaciones", desc: "Envía el precio a tu cliente antes de empezar." },
    { href: "/tools/credit-note-generator", name: "Nota de crédito (en inglés)", desc: "Devuelve un importe o corrige una factura." },
    { href: "/es/numeros-a-letras", name: "Números a letras", desc: "Cantidad con letra para cheques, pagarés y contratos, o una columna entera de Excel." },
  ],
};
