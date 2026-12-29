/**
 * Page text for /es/numeros-a-letras (Spanish numbers in words). The tool is
 * `src/components/numeros-a-letras-tool.tsx`; the words come from
 * `src/lib/numeros-a-letras.ts`, so every example below is made by the same code.
 *
 * Checked on 2026-12-29:
 *  - RAE, Diccionario panhispánico de dudas: "mil" (⊗un mil is "desaconsejable",
 *    still seen in Central America and the Caribbean), "cardinal" (tables,
 *    veintiún mil / veintiuna mil), "billón" (10^12; not for 10^9).
 *  - RAE, Ortografía, cap. VIII 2.2.1.2.2: decimals joined by "y" or "con",
 *    "coma" common when reading aloud.
 *  - Mexico, LGTOC art. 16 (words prevail; several amounts → the smaller one),
 *    text on diputados.gob.mx. Spain, Ley 19/1985 art. 7 (same rule for the
 *    letra de cambio). Argentina, Ley 24.452 (cheque: letters prevail).
 *  - "Importe con letra" on Mexican facturas: printed by billing systems on the
 *    PDF ("CINCUENTA MIL PESOS 00/100 M.N."); not a field of the CFDI XML.
 *  - Excel: no built-in Spanish function (BAHTTEXT is Thai only).
 * Top results for "convertir números a letras" on 29 Dec 2026: code libraries
 * (GitHub, Packagist, PyPI), forum threads with VBA macros, dCode and one
 * Argentine calculator site.
 */
import { type CentsStyle, type EsCase, type EsFrame, esApplyCase, esFrame, esMoneyFigure, esMoneyWords, esNumberWords, parseEsNumber } from "@/lib/numeros-a-letras";

function num(n: string): string {
  const r = parseEsNumber(n);
  return r.ok ? esNumberWords(r.value) : "";
}
function money(n: string, code: string, cents: CentsStyle, letterCase: EsCase, opts: { short?: boolean; frame?: EsFrame } = {}): string {
  const r = parseEsNumber(n);
  if (!r.ok) return "";
  return esFrame(esApplyCase(esMoneyWords(r.value, code, { cents, short: opts.short }), letterCase), opts.frame ?? "none", letterCase === "upper");
}
function figure(n: string, code: string): string {
  const r = parseEsNumber(n);
  return r.ok ? esMoneyFigure(r.value, code) : n;
}
/** RAE style: no separator up to 9999, spaces from 10 000 on. */
function spaced(n: string): string {
  return n.length <= 4 ? n : n.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
}
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const ES_NUMEROS_PATH = "/es/numeros-a-letras";

const MXN_1500 = money("1500", "MXN", "fraccion", "upper");

export const ES_NUMEROS = {
  path: ES_NUMEROS_PATH,
  name: "Números a letras",
  metaTitle: "Números a Letras: Cantidad con Letra en Pesos y Euros",
  metaDescription:
    "Convierte números a letras gratis: cantidad con letra para facturas, cheques y contratos (pesos 00/100 M.N., euros con céntimos) y columnas de Excel.",
  keywords: [
    "números a letras",
    "convertir números a letras",
    "cantidad con letra",
    "convertidor de números a letras",
    "pesos 00/100 m.n.",
    "importe con letra",
    "números a letras excel",
    "cómo se escribe con letra",
    "cantidad en letra cheque",
  ],
  h1: "Convertir números a letras: cantidad con letra en pesos y euros",
  intro: `Escribe un número y aparece su cantidad con letra al momento: $1,250.50 se escribe «${money("1250.50", "MXN", "fraccion", "upper")}». Para facturas, cheques, pagarés, recibos y contratos de México, España y el resto de Latinoamérica, y también para números con decimales y columnas enteras de Excel.`,
  badges: "Gratis · Sin registro · Se calcula en tu dispositivo · Funciona en el móvil",
  checked: "Revisado por última vez: diciembre de 2026",

  rules: {
    title: "Reglas para escribir números con letra",
    intro:
      "Resumen de las normas de la Ortografía de la lengua española y del Diccionario panhispánico de dudas de la RAE que más se consultan al escribir importes. El convertidor las aplica todas.",
    items: [
      "Hasta el treinta se escribe en una sola palabra: dieciséis, veintiuno, veintidós. Desde el treinta y uno, con «y»: treinta y uno, cuarenta y cinco, noventa y nueve. Llevan tilde dieciséis, veintidós, veintitrés, veintiséis y veintiún.",
      "Cien va solo o delante de una cantidad mayor: cien pesos, cien mil, cien millones. Ciento va delante de decenas y unidades: ciento uno, ciento cincuenta.",
      "Uno se acorta a «un» delante de un sustantivo masculino y delante de mil: veintiún euros, ciento un pesos, treinta y un mil. Delante de un sustantivo femenino es «una»: veintiuna libras. Al final de un número sin sustantivo se escribe «uno»: el número veintiuno.",
      "Mil, no «un mil». La RAE desaconseja «un mil pesos», aunque todavía se ve en algunos países de Centroamérica y el Caribe.",
      "Millón y billón son sustantivos: un millón, dos millones. Si la cifra es redonda, la moneda va con «de»: un millón de pesos, dos millones de euros. Si no, sin «de»: un millón quinientos mil pesos.",
      "En español, un billón es un millón de millones (1\u00a0000\u00a0000\u00a0000\u00a0000). Mil millones (1\u00a0000\u00a0000\u00a0000) es lo que en inglés se llama billion.",
      "Las centenas concuerdan con lo que cuentan: doscientos pesos, pero doscientas libras.",
      "Con decimales se dice primero la parte entera y luego la decimal, unidas por «con» o, al leer en voz alta, por «coma»: 3,14 es tres con catorce o tres coma catorce.",
    ],
  },

  formats: {
    title: "Cómo se escribe la cantidad con letra en cada país",
    intro: "El mismo importe, 1250,50, tal como se suele escribir en cada sitio:",
    headers: ["País", "Dónde se usa", "Ejemplo"],
    rows: [
      ["México", "Facturas, cheques y pagarés", money("1250.50", "MXN", "fraccion", "upper")],
      ["España", "Contratos, recibos y facturas", money("1250,50", "EUR", "letras", "sentence")],
      ["Perú", "Facturas y boletas («Son:»)", money("1250.50", "PEN", "fraccion", "upper", { frame: "son" })],
      ["Argentina", "Cheques y pagarés", money("1250,50", "ARS", "fraccion", "upper", { short: true })],
      ["Colombia", "Facturas y cuentas de cobro", money("1250,50", "COP", "letras", "sentence", { short: true })],
      ["Chile", "Pesos sin decimales (se redondea)", money("1250,50", "CLP", "letras", "sentence", { short: true })],
    ],
    note: "La fracción 50/100, el «M.N.» y el «Son:» son costumbres de cada país, no reglas de ortografía. Si tu banco, tu sistema de facturación o tu cliente piden otro formato, síguelo. Con el botón «Otra moneda» puedes elegir entre 17 monedas más.",
  },

  examples: {
    title: "Tabla de números en letras",
    intro: "Los números que más se buscan, escritos como número suelto:",
    rows: [
      "1", "16", "21", "100", "101", "500", "1000", "1001", "1500", "2026", "21000", "100000",
      "1000000", "1500000", "2000000", "1000000000", "1000000000000",
    ].map((n) => ({ number: spaced(n), words: num(n) })),
    moneyTitle: "Importes en pesos y euros",
    money: [
      { number: figure("100", "MXN"), words: money("100", "MXN", "fraccion", "upper") },
      { number: figure("1500", "MXN"), words: MXN_1500 },
      { number: figure("21000", "MXN"), words: money("21000", "MXN", "fraccion", "upper") },
      { number: figure("1000000", "MXN"), words: money("1000000", "MXN", "fraccion", "upper") },
      { number: figure("21", "EUR"), words: money("21", "EUR", "letras", "sentence") },
      { number: figure("101", "EUR"), words: money("101", "EUR", "letras", "sentence") },
      { number: figure("0,50", "EUR"), words: money("0,50", "EUR", "letras", "sentence") },
      { number: figure("2000000", "EUR"), words: money("2000000", "EUR", "letras", "sentence") },
    ],
  },

  mistakes: {
    title: "Errores frecuentes",
    headers: ["Incorrecto", "Correcto"],
    rows: [
      ["un mil pesos", "mil pesos"],
      ["ciento pesos", "cien pesos"],
      ["veinte y uno", "veintiuno"],
      ["veintiun euros", "veintiún euros"],
      ["un millón pesos", "un millón de pesos"],
      ["doscientos libras", "doscientas libras"],
      ["dieciseis", "dieciséis"],
      ["un billón = 1\u00a0000\u00a0000\u00a0000", "mil millones = 1\u00a0000\u00a0000\u00a0000"],
    ],
  },

  excel: {
    title: "Números a letras en Excel y Google Sheets",
    paragraphs: [
      "Excel no tiene ninguna función que escriba números en letras en español (BAHTTEXT solo funciona en tailandés), y Google Sheets tampoco. Las fórmulas como =NumLetras() o =Letras() que circulan por internet son macros de VBA: el archivo se tiene que guardar como .xlsm, y una macro de origen desconocido puede ser peligrosa, por eso muchas empresas las bloquean.",
      "Sin macros: abre «Muchos números a la vez», pega una columna copiada de Excel, copia el resultado y pégalo en la columna de al lado. Las filas mantienen su orden y las celdas vacías siguen vacías. Entiende tanto 1,250.50 como 1.250,50 y quita los símbolos $ y €.",
    ],
  },

  legal: {
    title: "¿Qué vale si la cifra y la letra no coinciden?",
    intro: "La cantidad con letra sirve para que nadie pueda cambiar un importe añadiendo un cero. Por eso las leyes de títulos de crédito dan prioridad a la letra:",
    items: [
      "México: si un título de crédito (cheque, pagaré, letra de cambio) lleva el importe en palabras y en cifras y no coinciden, vale la suma escrita en palabras. Si el importe aparece varias veces con cantidades distintas, vale la menor (Ley General de Títulos y Operaciones de Crédito, art. 16).",
      "España: la Ley 19/1985, Cambiaria y del Cheque, sigue la misma regla para la letra de cambio: en caso de diferencia vale la cantidad escrita en letra, y si se escribió varias veces, la menor (art. 7).",
      "Argentina: en el cheque, si la cantidad en letras difiere de la escrita en números, vale la escrita en letras (Ley 24.452).",
      "Factura electrónica en México (CFDI 4.0): el importe con letra no es un dato del XML. Muchos sistemas lo imprimen en la representación en PDF por costumbre.",
    ],
    note: "Si te equivocas al llenar un cheque, no corrijas encima: anúlalo y haz otro. Esta página es información general, no asesoramiento legal.",
  },

  faqTitle: "Preguntas frecuentes",
  faqs: [
    {
      q: "¿Cómo se escribe 1500 con letra?",
      a: `${cap(num("1500"))}. En pesos mexicanos: ${MXN_1500}. En euros: ${money("1500", "EUR", "letras", "lower")}.`,
    },
    {
      q: "¿Qué significa 00/100 M.N.?",
      a: "Son los centavos escritos como fracción de cien (00/100 son cero centavos y 50/100, cincuenta centavos) y la abreviatura de «moneda nacional», es decir, pesos mexicanos. Es la forma habitual de escribir el importe con letra en facturas, cheques y pagarés en México.",
    },
    {
      q: "¿Se escribe veintiún, veintiuno o veintiuna?",
      a: "Veintiún delante de un sustantivo masculino o de mil (veintiún pesos, veintiún mil); veintiuna delante de uno femenino (veintiuna libras); veintiuno cuando no sigue ningún sustantivo (página veintiuno). Delante de «mil» con un femenino valen las dos: veintiún mil o veintiuna mil libras.",
    },
    {
      q: "¿Cien o ciento?",
      a: "Cien cuando va solo o delante de mil, millón o un sustantivo: cien pesos, cien mil. Ciento cuando le siguen decenas o unidades: ciento veinte, ciento un euros.",
    },
    {
      q: "¿Es correcto escribir «un mil pesos»?",
      a: "La RAE lo desaconseja: basta con «mil pesos». Solo se dice «un» delante de mil cuando forma parte de un número mayor, como treinta y un mil o ciento un mil.",
    },
    {
      q: "¿Cómo se escriben los decimales con letra?",
      a: `En dinero, los decimales son los centavos o céntimos: ${money("12,50", "EUR", "letras", "lower")}, o 50/100 en el formato mexicano. En un número cualquiera se dice la parte entera, luego «con» o «coma» y luego la parte decimal: 3,14 es ${num("3,14")}, y 0,05 es ${num("0,05")}.`,
    },
    {
      q: "¿Cuánto es un billón en español?",
      a: "Un millón de millones: un uno seguido de doce ceros. El billion inglés (nueve ceros) es en español mil millones, y la RAE no recomienda llamarlo billón.",
    },
    {
      q: "¿La cantidad con letra va en mayúsculas o minúsculas?",
      a: "Ninguna norma lo exige. En México se acostumbra escribirla en mayúsculas en facturas y cheques; en España, en minúsculas o con la primera letra en mayúscula. Lo importante es que la letra y la cifra digan lo mismo.",
    },
    {
      q: "¿Hasta qué número se puede convertir?",
      a: "Hasta 999 billones (15 cifras antes de los decimales), con hasta 9 decimales en el modo «Solo el número».",
    },
    {
      q: "¿Se envían los números a algún servidor?",
      a: "No. La conversión se hace en tu navegador y no se guarda ni se envía nada. Es gratis y sin registro.",
    },
  ],

  relatedTitle: "Otras herramientas",
  related: [
    { href: "/es/generador-de-recibos", name: "Generador de recibos", desc: "Recibo en PDF con el importe en letra ya escrito." },
    { href: "/es/generador-de-facturas", name: "Generador de facturas", desc: "Factura en PDF con IVA y retención, con ajustes para México, España y otros países." },
    { href: "/es/generador-de-presupuestos", name: "Presupuestos y cotizaciones", desc: "Envía el precio a tu cliente antes de empezar el trabajo." },
    { href: "/tools/number-to-words", name: "Number to words (en inglés)", desc: "Para cheques en inglés: dollars, euros, pounds." },
  ],
};
