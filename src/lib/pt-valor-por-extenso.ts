/**
 * Page text for /pt/valor-por-extenso (Brazilian Portuguese numbers in words).
 * The tool is `src/components/valor-por-extenso-tool.tsx`; the words come from
 * `src/lib/valor-por-extenso.ts` (money words shared with the Portuguese
 * receipts), so every example below is made by the same code.
 *
 * Checked on 2027-01-01:
 *  - Lei 7.357/1985 (Lei do Cheque), art. 12: words prevail over figures; if the
 *    amount is written more than once, the smallest prevails (text on
 *    legis.senado.leg.br and planalto.gov.br).
 *  - Decreto 57.663/1966 (Lei Uniforme de Genebra), art. 6: the same rule for the
 *    letra de câmbio; the STJ applies it to the nota promissória (REsp 1.730.682).
 *  - Spelling: Dicio ("mil reais", not "um mil" / "hum mil"; "mil e cem reais"),
 *    Toda Matéria (no commas; "e" between classes only before a last class that is
 *    below 100 or a round hundred), TJSC style notes.
 *  - Excel and Google Sheets: no built-in function writes numbers in Portuguese words.
 * Top results for "valor por extenso" on 1 Jan 2027: small calculator sites
 * (valorfinal, calculacentro, yo-facturo), thin one-page-per-number sites
 * (listtas), grammar guides (Dicio, Toda Matéria) and Google Workspace add-ons.
 */
import {
  type PtCase,
  type PtDecimalStyle,
  type PtFrame,
  parsePtNumber,
  ptApplyCase,
  ptFrame,
  ptMoneyFigure,
  ptMoneyWords,
  ptNumberFigure,
  ptNumberWords,
  ptPercentWords,
} from "@/lib/valor-por-extenso";

function num(n: string, style: PtDecimalStyle = "virgula"): string {
  const r = parsePtNumber(n);
  return r.ok ? ptNumberWords(r.value, style) : "";
}
function money(n: string, code = "BRL", letterCase: PtCase = "lower", frame: PtFrame = "none"): string {
  const r = parsePtNumber(n);
  return r.ok ? ptFrame(ptApplyCase(ptMoneyWords(r.value, code), letterCase), frame) : "";
}
function figure(n: string, code = "BRL"): string {
  const r = parsePtNumber(n);
  return r.ok ? ptMoneyFigure(r.value, code) : n;
}
/** "R$ 1.250,50 (mil duzentos e cinquenta reais e cinquenta centavos)". */
function both(n: string, code = "BRL"): string {
  return `${figure(n, code)} (${money(n, code)})`;
}
function percent(n: string, style: PtDecimalStyle = "virgula"): string {
  const r = parsePtNumber(n);
  return r.ok ? `${ptNumberFigure(r.value, true)} (${ptPercentWords(r.value, style)})` : "";
}
/** Brazilian grouping with dots for the tables: 1.500.000. */
function dotted(n: string): string {
  return n.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const PT_EXTENSO_PATH = "/pt/valor-por-extenso";

export const PT_EXTENSO = {
  path: PT_EXTENSO_PATH,
  name: "Valor por extenso",
  metaTitle: "Valor por Extenso em Reais: Conversor Online Grátis",
  metaDescription:
    "Escreva qualquer valor por extenso em reais, grátis: cheques, recibos, contratos e notas promissórias. Também números, porcentagens e colunas do Excel.",
  keywords: [
    "valor por extenso",
    "escrever valor por extenso",
    "número por extenso",
    "valor por extenso em reais",
    "conversor de número por extenso",
    "como escrever valor por extenso no cheque",
    "porcentagem por extenso",
    "valor por extenso excel",
    "mil reais por extenso",
  ],
  h1: "Valor por extenso: escreva números e reais por extenso",
  intro: `Digite um número e veja na hora como ele se escreve por extenso: R$ 1.250,50 fica “${money("1250,50")}”. Serve para cheques, recibos, contratos, notas promissórias e propostas, para números com casas decimais, porcentagens de contrato e colunas inteiras do Excel.`,
  badges: "Grátis · Sem cadastro · Calculado no seu aparelho · Funciona no celular",
  checked: "Revisado pela última vez: janeiro de 2027",

  rules: {
    title: "Regras para escrever valores por extenso",
    intro: "As regras do português do Brasil que mais geram dúvida na hora de escrever um valor. O conversor aplica todas elas.",
    items: [
      "Não se usa vírgula entre as partes do número: 2.140 é dois mil cento e quarenta, sem vírgula depois de “mil”.",
      "Dentro de cada grupo de três algarismos, centenas, dezenas e unidades se ligam por “e”: cento e vinte e um, novecentos e noventa e nove.",
      "Entre os grupos (mil, milhão, bilhão), o “e” só entra antes do último grupo quando ele é menor que cem ou uma centena redonda: mil e cem, mil e quinhentos, dois mil e vinte e seis. Nos outros casos, não: mil duzentos e trinta, um milhão trezentos mil.",
      "Cem é o número sozinho ou antes de mil e milhão: cem reais, cem mil. Cento vem antes de dezenas e unidades: cento e um, cento e cinquenta.",
      "Escreve-se “mil”, e não “um mil” nem “hum mil”. O “hum” era um costume antigo nos cheques, mas não é a grafia correta.",
      "Milhão, bilhão e trilhão variam: um milhão, dois milhões. Com valor redondo, a moeda vem com “de”: um milhão de reais, dois bilhões de reais. Se houver mais grupos depois, sem “de”: um milhão e quinhentos mil reais.",
      "Os centavos vêm depois dos reais, ligados por “e”: dezessete reais e dezoito centavos. Sem centavos, não é preciso escrever “e zero centavos”.",
      "No Brasil se escreve dezesseis, dezessete e dezenove. Quatorze e catorze estão certos. Com moedas femininas, mudam as centenas e o um e o dois: duzentas e uma libras.",
    ],
  },

  cheque: {
    title: "Como preencher o valor por extenso no cheque",
    steps: [
      `No campo “R$”, escreva o valor em algarismos com os centavos, sem deixar espaço: ${figure("1250")}.`,
      `Na linha do valor, comece a escrever logo no início e sem abreviações: “${money("1250")}”.`,
      "Risque o espaço que sobrar até o fim da linha. É isso que impede alguém de acrescentar palavras antes ou depois, e não o “hum mil”.",
      "Escreva com letra legível e sem rasura. Se errar, cancele a folha e preencha outra: um cheque rasurado pode ser devolvido pelo banco.",
      "Confira se o extenso e os algarismos dizem exatamente a mesma coisa antes de assinar.",
    ],
  },

  formats: {
    title: "Como o valor por extenso aparece em cada documento",
    intro: "O mesmo tipo de valor, escrito como costuma aparecer em cada lugar:",
    headers: ["Documento", "Costume", "Exemplo"],
    rows: [
      ["Cheque", "Só o extenso, com o resto da linha riscado", money("1250,50")],
      ["Contrato", "Valor em algarismos e extenso entre parênteses", both("15000")],
      ["Recibo", "Dentro da frase “a quantia de…”", `a quantia de ${both("850")}`],
      ["Nota promissória", "Extenso em maiúsculas, fechado", money("3200", "BRL", "upper", "stars")],
      ["Multa ou juros no contrato", "Porcentagem com o extenso entre parênteses", percent("2")],
      ["Número com casas decimais", "Forma usada em contratos e laudos", `2,5 (${num("2,5", "fracao")})`],
    ],
    note: "Parênteses, asteriscos e maiúsculas são costumes, não regras de ortografia. Se o banco, o cartório ou o cliente pedirem outro formato, siga o que eles pedem. Em “Outra moeda” há dólar, euro, libra, peso argentino e mais seis moedas.",
  },

  examples: {
    title: "Tabela de números por extenso",
    intro: "Os números mais procurados, escritos sozinhos:",
    rows: [
      "1", "16", "21", "100", "101", "110", "500", "1000", "1001", "1100", "1250", "1500", "2026", "10000",
      "21000", "100000", "1000000", "1500000", "2000000", "1000000000",
    ].map((n) => ({ number: dotted(n), words: num(n) })),
    moneyTitle: "Valores em reais por extenso",
    money: ["0,50", "1", "1,01", "17,18", "100", "101", "1000", "1100", "1250", "1621", "5000", "10000", "100000", "1000000", "1000000,50", "1500000"].map((n) => ({
      number: figure(n),
      words: money(n),
    })),
  },

  mistakes: {
    title: "Erros comuns",
    headers: ["Errado", "Certo"],
    rows: [
      ["hum mil reais", "mil reais"],
      ["um mil reais", "mil reais"],
      ["mil, duzentos e cinquenta reais", "mil duzentos e cinquenta reais"],
      ["mil e duzentos e cinquenta reais", "mil duzentos e cinquenta reais"],
      ["mil cem reais", "mil e cem reais"],
      ["cento reais", "cem reais"],
      ["um milhão reais", "um milhão de reais"],
      ["dois milhão de reais", "dois milhões de reais"],
      ["duzentos libras", "duzentas libras"],
      ["dezoito reais e zero centavos", "dezoito reais"],
    ],
  },

  excel: {
    title: "Valor por extenso no Excel e nas Planilhas Google",
    paragraphs: [
      "O Excel não tem nenhuma função que escreva números por extenso em português (a BAHTTEXT só funciona em tailandês), e as Planilhas Google também não. As fórmulas como =Extenso() que circulam na internet são macros VBA: o arquivo precisa ser salvo como .xlsm, e uma macro de origem desconhecida pode ser perigosa. Por isso muitas empresas bloqueiam macros.",
      "Sem macro: abra “Vários valores de uma vez”, cole uma coluna copiada do Excel, copie o resultado e cole na coluna ao lado. As linhas ficam na mesma ordem e as células vazias continuam vazias. O conversor entende 1.250,50, 1250,50 e também 1,250.50 (Excel em inglês), com ou sem “R$”.",
    ],
  },

  legal: {
    title: "O que vale se o número e o extenso forem diferentes?",
    intro: "O valor por extenso existe para que ninguém consiga mudar uma quantia acrescentando um zero. Por isso a lei dá preferência ao extenso:",
    items: [
      "Cheque: se a quantia estiver em algarismos e por extenso e houver divergência, vale o extenso. Se a quantia aparecer mais de uma vez com valores diferentes, vale a menor (Lei 7.357/1985, art. 12).",
      "Letra de câmbio e nota promissória: a Lei Uniforme de Genebra (Decreto 57.663/1966, art. 6) tem a mesma regra: vale o extenso e, se houver várias indicações diferentes, a menor quantia.",
      "Contratos, recibos e propostas: nenhuma lei obriga a escrever o valor por extenso, mas o costume de pôr o número e o extenso entre parênteses ajuda a evitar dúvidas e adulterações.",
    ],
    note: "Esta página traz informação geral e não substitui a orientação de um advogado ou contador.",
  },

  faqTitle: "Perguntas frequentes",
  faqs: [
    {
      q: "Como se escreve R$ 1.500,00 por extenso?",
      a: `${cap(money("1500"))}. Com “e”, porque o último grupo (quinhentos) é uma centena redonda. Já R$ 1.550,00 é ${money("1550")}, sem “e” depois de “mil”.`,
    },
    {
      q: "É “mil reais”, “um mil reais” ou “hum mil reais”?",
      a: "O certo é “mil reais”. O “hum mil” nasceu nos cheques para ninguém escrever algo antes de “mil”, mas não é a grafia correta. Para proteger o cheque, risque o espaço que sobrar na linha.",
    },
    {
      q: "Quando se usa “e” entre mil e o resto do número?",
      a: `Só quando o que vem depois de “mil” é menor que cem ou uma centena redonda: ${num("1100")}, ${num("1080")}, ${num("2026")}. Nos outros casos não se usa: ${num("1230")}, ${num("3999")}.`,
    },
    {
      q: "Como escrever centavos por extenso?",
      a: `Depois dos reais, com “e”: ${money("17,18")}. Abaixo de um real, só os centavos: ${money("0,50")}; alguns preferem “cinquenta centavos de real”, que também está certo. Sem centavos, não se escreve “e zero centavos”.`,
    },
    {
      q: "Como escrever um milhão de reais por extenso?",
      a: `Valor redondo leva “de”: ${money("1000000")}, ${money("2000000000")}. Com mais grupos depois, não: ${money("1500000")}.`,
    },
    {
      q: "Como escrever porcentagem por extenso no contrato?",
      a: `O costume é pôr o número e o extenso entre parênteses: multa de ${percent("2")}, juros de ${percent("1")} ao mês. Com casas decimais: ${percent("12,5")} ou, na forma mais formal, ${percent("12,5", "fracao")}.`,
    },
    {
      q: "Como se escrevem números com vírgula por extenso?",
      a: `Há duas formas. A mais comum lê a vírgula: 3,14 é ${num("3,14")}. A forma formal, usada em contratos e laudos, diz inteiros e décimos, centésimos ou milésimos: 3,14 é ${num("3,14", "fracao")}, e 0,5 é ${num("0,5", "fracao")}.`,
    },
    {
      q: "O valor por extenso vai em letra maiúscula ou minúscula?",
      a: "Nenhuma regra obriga. Em cheques e contratos é comum escrever em minúsculas; em notas promissórias e alguns formulários, em maiúsculas. O importante é que o extenso diga o mesmo que o número.",
    },
    {
      q: "Até que número o conversor funciona?",
      a: "Até 999 trilhões (15 algarismos antes da vírgula), com até 9 casas decimais nos modos “Só o número” e “Porcentagem”. Valores em dinheiro são arredondados para os centavos.",
    },
    {
      q: "Os números são enviados para algum servidor?",
      a: "Não. A conversão é feita no seu navegador, e nada é salvo ou enviado. É grátis e não precisa de cadastro.",
    },
  ],

  relatedTitle: "Outras ferramentas",
  related: [
    { href: "/pt/gerador-de-recibo", name: "Gerador de recibo", desc: "Recibo em PDF com o valor por extenso já escrito na declaração." },
    { href: "/pt/gerador-de-fatura", name: "Gerador de fatura", desc: "Cobre o cliente com vencimento e dados do Pix. Não é nota fiscal." },
    { href: "/pt/gerador-de-orcamento", name: "Gerador de orçamento", desc: "Orçamento ou proposta comercial com validade e espaço para aprovação." },
    { href: "/tools/number-to-words", name: "Number to words (em inglês)", desc: "Para cheques em inglês: dollars, euros e pounds." },
  ],
};
