/**
 * Spanish invoice templates by profession (/es/plantillas-de-factura/<slug>).
 *
 * Each page opens the Spanish invoice generator pre-filled with the lines,
 * terms and notes of one trade, and explains how that trade is billed and
 * taxed. Only professions with real Spanish search demand, written by hand:
 * do not add pages by copying an entry and changing the trade.
 *
 * Tax facts checked on 2026-12-23 (Spain):
 *  - IVA 10 % on home renovation: art. 91.Uno.2.10.º Ley 37/1992 (AEAT "Tipos IVA 2026").
 *    From 1 Dec 2026 RDL 29/2026 (validated by Congress, Resolución 12 Nov 2026) adds
 *    payment by card, transfer, nominative cheque or bank deposit, and extends the
 *    rate to homes let as the tenant's habitual residence.
 *  - 1 % IRPF withholding for some construction trades taxed by módulos: art. 95.6 RIRPF.
 *  - Private lessons exempt from IVA: art. 20.Uno.10.º Ley 37/1992 (DGT V0738-16: chess is not).
 *  - No invoice needed for most art. 20 exemptions: art. 3 RD 1619/2012, except art. 2.2 cases.
 *  - Unspecified copyright assignment limited to 5 years and the country: art. 43 TRLPI.
 * Review the renovation section if the IVA rules for works change again.
 */
import type { LineItem } from "@/lib/business-docs";

export const ES_TEMPLATES_BASE = "/es/plantillas-de-factura";

export type EsInvoiceTemplate = {
  slug: string;
  /** English template with the same purpose, for hreflang. */
  enPath: string;
  /** Short name for links, e.g. "Factura de reformas". */
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  /** Who it is for, one line. */
  audience: string;
  /** Line under the intro, about the example prices and the tax preset. */
  setupNote: string;
  keywords: string[];
  initial: { items: LineItem[]; terms: string; notes: string; taxRate?: number };
  /** Days from the invoice date to the due date; must match the terms. */
  dueDays: number;
  billing: { title: string; paragraphs: string[] };
  example: { title: string; intro: string; rows: { label: string; value: string; strong?: boolean }[]; after: string[] };
  tax: { title: string; before: string[]; list?: string[]; after: string[] };
  tips: { title: string; items: string[] };
  faqs: { q: string; a: string }[];
};

export const ES_INVOICE_TEMPLATES: EsInvoiceTemplate[] = [
  {
    slug: "reformas",
    enPath: "/invoice-templates/contractor",
    name: "Factura de reformas",
    metaTitle: "Factura de reformas: plantilla gratis, IVA 10 o 21 %",
    metaDescription:
      "Plantilla de factura de reformas por fases, con extras y retirada de escombros. Cuándo aplicar el IVA del 10 % y qué cambió en diciembre de 2026. PDF gratis.",
    h1: "Plantilla de factura de reformas",
    intro:
      "Una factura de reforma tiene que decir qué fase de la obra cobra y separar los trabajos extra del precio pactado, porque es lo primero que revisa el cliente antes de pagar. Esta plantilla se abre con la segunda fase de una reforma de baño: cambia los conceptos y los precios por los tuyos y descarga el PDF.",
    audience: "Empresas de reformas, albañiles, fontaneros, electricistas y pintores",
    setupNote:
      "Los precios son de ejemplo. El IVA empieza en el 21 %: si la obra cumple los requisitos del 10 % (más abajo), cámbialo en «Tipo de impuesto %».",
    keywords: ["factura de reformas", "plantilla factura reforma", "factura reforma iva 10", "factura albañil", "modelo factura obra"],
    initial: {
      items: [
        { description: "Reforma de baño según presupuesto P-0042, fase 2 de 3 (alicatado y plato de ducha colocados)", quantity: 1, rate: 2100 },
        { description: "Trabajo adicional aprobado: cambio de tuberías de agua a multicapa (horas)", quantity: 6, rate: 35 },
        { description: "Material adicional: mueble de lavabo elegido por el cliente", quantity: 1, rate: 290 },
        { description: "Retirada de escombros y transporte a punto limpio", quantity: 1, rate: 150 },
      ],
      terms:
        "Pago por transferencia bancaria en los 7 días siguientes a la fecha de la factura. La fase 3 comienza al recibir el pago de esta fase.",
      notes: "Los trabajos adicionales de esta factura fueron aprobados por escrito por el cliente.",
    },
    dueDays: 7,
    billing: {
      title: "Cómo se factura una reforma",
      paragraphs: [
        "Casi todas las reformas se cobran por fases a partir de un presupuesto aceptado: una señal al empezar, una o varias certificaciones mientras avanza la obra y el resto al terminar. Cada factura dice qué fase cobra, para que el cliente pueda comprobarlo en la obra antes de pagar.",
        "La señal también se factura. Lo más sencillo es tratarla como la fase 1: así cada factura cobra solo su parte y al final no hay que descontar nada.",
        "Los trabajos que no estaban en el presupuesto van en líneas aparte, con una referencia a la aprobación del cliente. No se mezclan con el precio cerrado y se evitan discusiones al final de la obra.",
      ],
    },
    example: {
      title: "Ejemplo: la misma fase con IVA del 10 % y del 21 %",
      intro: "La fase de la plantilla suma 2.750 € de base imponible. Lo que paga el cliente según el tipo de IVA:",
      rows: [
        { label: "Base imponible", value: "2.750,00 €" },
        { label: "Total con IVA del 10 % (vivienda que cumple los requisitos)", value: "3.025,00 €", strong: true },
        { label: "Total con IVA del 21 % (local, oficina o vivienda que no los cumple)", value: "3.327,50 €", strong: true },
      ],
      after: [
        "La diferencia, 302,50 €, es la razón de que tantos clientes pregunten por el 10 %. Aplícalo solo si se cumplen todos los requisitos: si Hacienda lo revisa, la diferencia se la reclama a quien emitió la factura.",
      ],
    },
    tax: {
      title: "Cuándo se aplica el IVA del 10 % en una reforma (España)",
      before: [
        "Por regla general, las obras llevan el 21 % de IVA. El artículo 91.Uno.2.10.º de la Ley del IVA permite el 10 % en las obras de renovación y reparación de viviendas cuando se cumplen todos estos requisitos:",
      ],
      list: [
        "El cliente es una persona física que no actúa como empresario o profesional y usa la vivienda para su uso particular, o es una comunidad de propietarios. Desde el 1 de diciembre de 2026 también vale si la vivienda se alquila como vivienda habitual del inquilino, sea quien sea el propietario.",
        "La construcción o la última rehabilitación de la vivienda terminó al menos dos años antes de empezar la obra.",
        "Si aportas materiales, su coste no supera el 40 % de la base imponible de la obra.",
        "Desde el 1 de diciembre de 2026, el cliente paga con tarjeta, transferencia, cheque nominativo o ingreso en una cuenta a tu nombre. Si paga en efectivo, se aplica el 21 %. La norma no menciona Bizum, así que lo prudente es pedir transferencia.",
      ],
      after: [
        "Si falla uno de los requisitos, toda la obra va al 21 %, no solo una parte. Es habitual pedir al cliente una declaración firmada de que la vivienda es para su uso particular y tiene más de dos años, y guardarla con la factura y el justificante del pago.",
        "Los cambios de diciembre de 2026 los introdujo el Real Decreto-ley 29/2026, ya convalidado por el Congreso. Si una misma obra tiene cobros antes y después del 1 de diciembre, pregunta a tu gestor qué regla corresponde a cada factura.",
        "Si trabajas como subcontratista para otra empresa en una obra de construcción o rehabilitación, puede aplicarse la inversión del sujeto pasivo: la factura va sin IVA y lleva la mención «Inversión del sujeto pasivo». En ese caso pon el impuesto al 0 % y escribe la frase en «Observaciones».",
        "Retención de IRPF: los oficios de la construcción son actividades empresariales y normalmente no llevan retención. La excepción es tributar por módulos (estimación objetiva) en una de las actividades del artículo 95.6 del Reglamento del IRPF, como la albañilería, y facturar a una empresa o profesional: entonces te retienen el 1 %, que puedes poner en «Retención IRPF».",
        "En México, Colombia, Argentina y el resto de América Latina el IVA de las obras sigue otras reglas, y la factura con validez fiscal es la electrónica de cada país. Usa el PDF como detalle de la obra o para pedir un anticipo, y emite además el comprobante oficial cuando tu cliente lo necesite.",
      ],
    },
    tips: {
      title: "Consejos para cobrar la reforma a tiempo",
      items: [
        "Cita el número del presupuesto aceptado en cada factura. El cliente ve que se cobra lo pactado y no tiene que buscarlo.",
        "Di qué está terminado en cada fase con palabras que el cliente pueda comprobar en la obra («alicatado colocado» y no «50 % de la obra»).",
        "Factura los extras en líneas aparte y solo si el cliente los aprobó por escrito. Un mensaje con fecha sirve como prueba.",
        "Escribe en las condiciones que la fase siguiente empieza al recibir el pago. Es habitual en el sector y mantiene la obra financiada.",
        "Pide el pago por transferencia. Desde diciembre de 2026 es imprescindible para el IVA del 10 %, y deja constancia de cada cobro.",
      ],
    },
    faqs: [
      {
        q: "¿Una reforma de baño o cocina lleva IVA del 10 % o del 21 %?",
        a: "Del 10 % si es una obra de renovación o reparación en una vivienda y se cumplen todos los requisitos: cliente particular que la usa como vivienda (o comunidad de propietarios, o vivienda alquilada como habitual desde diciembre de 2026), más de dos años desde la construcción o la última rehabilitación, materiales que no superan el 40 % de la base y, desde el 1 de diciembre de 2026, pago por banco o tarjeta. Si falla uno, toda la obra lleva el 21 %.",
      },
      {
        q: "¿Puedo cobrar la reforma en efectivo?",
        a: "Si la obra lleva el IVA del 10 %, desde el 1 de diciembre de 2026 no: el pago debe hacerse con tarjeta, transferencia, cheque nominativo o ingreso en cuenta, y en efectivo se aplica el 21 %. Además, en España no se pueden pagar en efectivo operaciones de 1.000 € o más cuando una de las partes es empresario o profesional.",
      },
      {
        q: "¿Tengo que hacer factura por la señal?",
        a: "Sí. En España, un pago anticipado obliga a emitir factura por ese importe, con su IVA. Si la tratas como la fase 1 de la obra, cada factura cobra su parte y la última no tiene que descontar nada.",
      },
      {
        q: "¿Qué diferencia hay entre el presupuesto y la factura de la reforma?",
        a: "El presupuesto se envía antes de empezar, fija el precio y el cliente lo acepta. La factura se emite al cobrar, por fases o al final, y es la que tiene efectos fiscales. Puedes preparar el presupuesto en el generador de presupuestos y pasarlo a factura con un clic.",
      },
      {
        q: "¿Sirve esta plantilla en México, Colombia o Argentina?",
        a: "Sirve para detallar la obra, pedir un anticipo o enviar un cobro, y al elegir tu país se ajustan la moneda y el impuesto. No sustituye a la factura electrónica oficial (CFDI en México, factura electrónica de la DIAN en Colombia o factura con CAE en Argentina): si tu cliente la necesita, emítela además en el sistema de tu país.",
      },
    ],
  },
  {
    slug: "disenador-grafico",
    enPath: "/invoice-templates/graphic-designer",
    name: "Factura de diseñador gráfico",
    metaTitle: "Plantilla de factura para diseñador gráfico, gratis",
    metaDescription:
      "Factura de diseño gráfico ya rellenada: logotipo, rondas de cambios y cesión de derechos. Con IVA, retención de IRPF y tu logo. Descarga el PDF gratis.",
    h1: "Plantilla de factura para diseñador gráfico",
    intro:
      "Las facturas de diseño dan problemas cuando no dicen cuántas rondas de cambios incluía el precio ni qué derechos pasan al cliente. Esta plantilla separa el entregable, las rondas extra y la cesión de derechos. Cambia los textos y los precios por los tuyos y descarga el PDF.",
    audience: "Diseñadores gráficos, de marca e ilustradores autónomos",
    setupNote:
      "Los precios son de ejemplo. Si facturas a una empresa española y te corresponde retención, añádela en «Retención IRPF».",
    keywords: ["factura diseñador gráfico", "plantilla factura diseño", "factura diseño logotipo", "factura diseñador autónomo", "factura con retención irpf"],
    initial: {
      items: [
        { description: "Diseño de logotipo: 3 propuestas iniciales y 2 rondas de cambios", quantity: 1, rate: 600 },
        { description: "Manual de identidad básico (colores, tipografías y usos del logotipo)", quantity: 1, rate: 350 },
        { description: "Ronda de cambios adicional", quantity: 1, rate: 60 },
        { description: "Adaptación para redes sociales: imagen de perfil y portada (5 plataformas)", quantity: 1, rate: 150 },
      ],
      terms:
        "Pago por transferencia a 15 días desde la fecha de la factura. Los archivos finales (AI, SVG, PDF y PNG) se entregan al recibir el pago.",
      notes:
        "Incluye la cesión de los derechos de explotación del logotipo (reproducción, distribución, comunicación pública y transformación) para cualquier uso comercial del cliente, en todo el mundo y por toda la duración de los derechos.",
    },
    dueDays: 15,
    billing: {
      title: "Cómo se suele facturar el diseño gráfico",
      paragraphs: [
        "Por proyecto, con un precio cerrado por entregable (logotipo, identidad, folleto o web), o por horas cuando el encargo es abierto o son cambios sueltos. En proyectos largos es habitual cobrar entre un 30 y un 50 % al aceptar el presupuesto y el resto a la entrega.",
        "Lo que más discusiones evita es escribir, en el presupuesto y en la factura, cuántas rondas de cambios incluye el precio, y cobrar las rondas extra en una línea aparte.",
        "Si compras tipografías o imágenes de bancos de pago con licencia a nombre del cliente, ponlas también en líneas separadas. Así el cliente sabe qué licencias son suyas.",
      ],
    },
    example: {
      title: "Ejemplo: factura de diseño a una empresa española",
      intro: "El proyecto de la plantilla, 1.160 €, facturado a una empresa con el 21 % de IVA y el 15 % de retención de IRPF:",
      rows: [
        { label: "Base imponible", value: "1.160,00 €" },
        { label: "IVA (21 %)", value: "+ 243,60 €" },
        { label: "Retención IRPF (15 %)", value: "− 174,00 €" },
        { label: "Total a cobrar", value: "1.229,60 €", strong: true },
      ],
      after: [
        "La empresa te paga 1.229,60 € e ingresa los 174 € en Hacienda a cuenta de tu IRPF. Si el cliente es un particular no hay retención, y el total es de 1.403,60 €.",
      ],
    },
    tax: {
      title: "IVA y retención en las facturas de diseño (España)",
      before: [
        "El diseño gráfico lleva el IVA general del 21 %.",
        "La retención de IRPF depende del epígrafe del IAE en el que estés dado de alta. Si es una actividad profesional (sección segunda), las empresas y los profesionales que te pagan retienen el 15 %, o el 7 % el año de inicio y los dos siguientes si cumples los requisitos. Si tu epígrafe es empresarial (sección primera), no hay retención. Los particulares nunca retienen.",
        "Clientes de fuera de España: si es una empresa de otro país de la UE con número de IVA válido (compruébalo en el censo VIES), la factura va sin IVA español, lleva la mención «Inversión del sujeto pasivo» y declaras la operación en el modelo 349. Si la empresa está fuera de la UE, la factura tampoco lleva IVA español, y puedes indicar «Operación no sujeta a IVA por reglas de localización». En los dos casos, pon el impuesto al 0 % y escribe la mención en «Observaciones».",
      ],
      after: [
        "Esta página ofrece información general, no asesoramiento fiscal. Si dudas de tu epígrafe o de cómo facturar a un cliente extranjero, consulta a tu gestor.",
      ],
    },
    tips: {
      title: "Consejos para una factura de diseño que se paga sin discusiones",
      items: [
        "Escribe cuántas rondas de cambios incluía el precio. Si el cliente pide más, cobrar la ronda extra es fácil porque ya estaba pactado.",
        "Di qué derechos cedes, para qué usos, en qué territorio y durante cuánto tiempo. Una cesión vaga suele acabar en malentendidos.",
        "Entrega los archivos editables al recibir el pago y dilo en las condiciones. Para aprobar el diseño bastan las vistas previas.",
        "Con clientes nuevos, pide un anticipo al aceptar el presupuesto y factúralo como primera parte del proyecto.",
      ],
    },
    faqs: [
      {
        q: "¿Qué retención pongo en la factura de diseño?",
        a: "El 15 % si estás dado de alta en un epígrafe profesional y facturas a una empresa o a otro autónomo en España, o el 7 % el año de inicio de la actividad y los dos siguientes si cumples los requisitos. Si facturas a un particular o a una empresa extranjera, o si tu epígrafe es empresarial, no pongas retención.",
      },
      {
        q: "¿Qué pasa si la factura no dice nada de los derechos de autor?",
        a: "En España, si una cesión de derechos no dice durante cuánto tiempo ni en qué territorio, la Ley de Propiedad Intelectual la limita a cinco años y al país en el que se hizo (artículo 43). Si tampoco dice qué usos se ceden, se entiende que solo los necesarios para la finalidad del encargo. Por eso conviene escribirlo en el presupuesto, en el contrato o en la factura.",
      },
      {
        q: "¿Envío los archivos finales antes o después de cobrar?",
        a: "Lo habitual es enviar vistas previas en baja resolución o con marca de agua para que el cliente apruebe el diseño, y los archivos finales después del pago. Si lo escribes en las condiciones de pago, deja de ser una cuestión personal.",
      },
      {
        q: "¿Puedo facturar a un cliente de otro país?",
        a: "Sí. Elige la moneda que hayáis pactado, pon el impuesto al 0 % si la operación no lleva IVA español y escribe la mención que corresponda en «Observaciones». Si tu cliente es una empresa de la UE, añade su número de IVA en sus datos.",
      },
      {
        q: "¿Y si trabajo desde México, Colombia o Argentina?",
        a: "Elige tu país arriba del formulario para cambiar la moneda y el impuesto. El PDF sirve como detalle del cobro, pero no sustituye al CFDI, a la factura electrónica de la DIAN ni a la factura con CAE cuando tu cliente necesita una factura fiscal.",
      },
    ],
  },
  {
    slug: "clases-particulares",
    enPath: "/invoice-templates/tutor",
    name: "Factura de clases particulares",
    metaTitle: "Factura de clases particulares exenta de IVA",
    metaDescription:
      "Plantilla de factura para profesores particulares: clases por mes o por bono, alumno y materia, y la mención de exención de IVA. Descarga el PDF gratis.",
    h1: "Plantilla de factura de clases particulares",
    intro:
      "Los profesores particulares suelen cobrar por clase o por mes, y quien paga casi siempre es la familia. Esta plantilla indica el alumno, la materia y el periodo, y viene sin IVA y con la mención de exención que llevan las clases particulares en España. Cambia los datos por los tuyos y descarga el PDF.",
    audience: "Profesores particulares, de refuerzo escolar, idiomas y música",
    setupNote:
      "Los precios son de ejemplo. El IVA está en el 0 % porque las clases particulares suelen estar exentas: comprueba más abajo si es tu caso.",
    keywords: ["factura clases particulares", "factura profesor particular", "clases particulares iva", "plantilla factura clases", "factura exenta de iva"],
    initial: {
      items: [
        { description: "Clases de Matemáticas (2.º de ESO), 1 hora: enero", quantity: 8, rate: 18 },
        { description: "Preparación y corrección de un examen de prueba", quantity: 1, rate: 15 },
      ],
      terms:
        "Pago por adelantado, en los 7 días siguientes a la fecha de la factura, por transferencia o Bizum. Las clases canceladas con menos de 24 horas de antelación se cobran.",
      notes:
        "Alumna: Lucía G.\nOperación exenta de IVA en virtud del artículo 20.Uno.10.º de la Ley 37/1992, del Impuesto sobre el Valor Añadido.",
      taxRate: 0,
    },
    dueDays: 7,
    billing: {
      title: "Cómo se suelen cobrar las clases particulares",
      paragraphs: [
        "Por clase suelta, por mes o con un bono de varias clases pagado por adelantado. El pago mensual por adelantado es el más cómodo para las familias y reduce las ausencias, porque la clase ya está pagada.",
        "Cuando paga un familiar, pon en la factura el nombre del alumno, la materia y el curso, y el mes o las fechas de las clases. Con eso la familia comprueba la factura de un vistazo.",
        "Si das clases a través de una academia, normalmente es la academia quien te paga a ti: en ese caso la factura va a nombre de la academia, no de la familia.",
      ],
    },
    example: {
      title: "Ejemplo: un mes de clases",
      intro: "Ocho clases de una hora a 18 € y un examen de prueba, facturados a la familia:",
      rows: [
        { label: "Clases (8 × 18 €)", value: "144,00 €" },
        { label: "Examen de prueba", value: "15,00 €" },
        { label: "IVA (exento)", value: "0,00 €" },
        { label: "Total", value: "159,00 €", strong: true },
      ],
      after: [
        "Si facturas lo mismo a una academia y tu actividad es profesional, la academia te retiene el 15 % de IRPF (el 7 % los primeros años) y cobrarías 135,15 €.",
      ],
    },
    tax: {
      title: "¿Las clases particulares llevan IVA? (España)",
      before: [
        "Están exentas de IVA las clases a título particular que da una persona física sobre materias incluidas en los planes de estudios de cualquier nivel del sistema educativo (artículo 20.Uno.10.º de la Ley del IVA): matemáticas, lengua, idiomas, música o apoyo escolar, por ejemplo.",
        "La exención no se aplica si das las clases a través de una sociedad, ni a materias que no forman parte de ningún plan de estudios. Hacienda, por ejemplo, ha considerado que las clases de ajedrez llevan IVA. En esos casos se aplica el 21 %, salvo que encaje otra exención, como la de los centros de enseñanza autorizados (artículo 20.Uno.9.º).",
        "Una factura exenta debe decir por qué no lleva IVA. La plantilla ya trae en «Observaciones» la frase «Operación exenta de IVA en virtud del artículo 20.Uno.10.º de la Ley 37/1992»: bórrala si tus clases sí llevan IVA y pon el 21 % en «Tipo de impuesto %».",
        "Retención de IRPF: las familias no retienen nada. Si facturas a una academia, a una empresa o a otro profesional y tu actividad es profesional (por ejemplo, el epígrafe 826 de la sección segunda del IAE), te retendrán el 15 %, o el 7 % el año de inicio y los dos siguientes.",
      ],
      after: [
        "Fuera de España, la exención de las clases particulares depende de la ley del IVA de cada país. Elige tu país en el generador y pregunta a un contador si debes cobrar impuesto o emitir un comprobante electrónico.",
      ],
    },
    tips: {
      title: "Consejos para facturar las clases sin complicaciones",
      items: [
        "Factura el mes por adelantado. Las familias se organizan mejor y bajan las cancelaciones de última hora.",
        "Escribe tu política de cancelación en las condiciones (por ejemplo, 24 horas) para no tener que explicarla cada vez.",
        "Pon el nombre del alumno y el curso. Si una familia tiene varios hijos contigo, sabrá qué está pagando.",
        "Una frase sobre el progreso del alumno en «Observaciones» hace que la factura se reciba con buena cara y ayuda a renovar.",
      ],
    },
    faqs: [
      {
        q: "¿Tengo que hacer factura a las familias?",
        a: "No siempre. El Reglamento de facturación (artículo 3) no obliga a expedir factura en la mayoría de operaciones exentas del artículo 20 de la Ley del IVA, entre ellas las clases particulares. Sí hay que hacerla si el cliente es una empresa o un profesional, o si te la pide para ejercer un derecho fiscal. Aun así, conviene entregar factura o recibo: la familia tiene un justificante y tú, el registro de tus ingresos para el IRPF.",
      },
      {
        q: "¿Las clases de idiomas o de música también están exentas?",
        a: "Sí, si las da una persona física y la materia forma parte de un plan de estudios oficial: los idiomas se estudian en colegios, institutos y escuelas oficiales de idiomas, y la música en los conservatorios. Las actividades de ocio o que no forman parte de ningún plan de estudios llevan el 21 %. Si dudas de tu materia, consulta a tu gestor.",
      },
      {
        q: "¿Cómo facturo un bono de 10 clases?",
        a: "Pon una línea como «Bono de 10 clases de Inglés» con cantidad 1 y el precio del bono, y escribe en «Observaciones» el plazo para usarlas. Factúralo cuando lo cobres, porque el pago es por adelantado.",
      },
      {
        q: "¿Qué número de factura pongo?",
        a: "Una serie correlativa, sin saltos ni repeticiones: 2027-001, 2027-002… Si marcas «Recordar», el generador propone el número siguiente en tu dispositivo después de cada descarga.",
      },
      {
        q: "¿Puedo cobrar por Bizum?",
        a: "Sí. Elige la forma de pago en el generador y escribe en las condiciones cómo prefieres cobrar. La factura es la misma pagues como pagues.",
      },
    ],
  },
];

export function getEsInvoiceTemplate(slug: string): EsInvoiceTemplate | undefined {
  return ES_INVOICE_TEMPLATES.find((t) => t.slug === slug);
}

export const esTemplatePath = (t: Pick<EsInvoiceTemplate, "slug">) => `${ES_TEMPLATES_BASE}/${t.slug}`;
