/**
 * Brazilian Portuguese receipt generator: /pt/gerador-de-recibo.
 *
 * Facts checked on 2026-12-19:
 *  - Contents of a receipt and right to one: Código Civil, arts. 319 and 320
 *  - Itemised rent receipt: Lei 8.245/1991, art. 22, VI (planalto.gov.br)
 *  - How long to keep receipts: Código Civil, art. 206, § 3º I (rent) and § 5º I
 *  - Receita Saúde, compulsory since 1 Jan 2025: Receita Federal FAQ
 *  - gov.br signature, free with a silver or gold account: gov.br
 *  - MEI: LC 123/2006 art. 26 § 6º II. From 1 Jan 2027 a fiscal document is also
 *    required for consumers (LC 214/2025); the DASN-Simei may serve as one
 *    (Decreto 13.140/2026, gov.br/secom)
 *  - Individuals who owe CBS/IBS need a CNPJ and fiscal documents from 1 Jan 2027
 *    (Decreto 13.075/2026, Receita Federal); nanoempreendedores are exempt
 *  - Landlords who are individuals: Receita Federal booklet "Locação de imóveis"
 * The 2027 rules are new: re-check the table, the legal section and the FAQs in February 2027.
 */
import type { DocUi } from "@/lib/doc-ui";
import type { LocalizedDocPage } from "@/lib/es-docs";
import { PT_UI } from "@/lib/pt-docs";

export const PT_RECEIPT_UI: DocUi = {
  ...PT_UI,
  terms: "Local, data e assinatura",
  termsField: "Local, data e assinatura (preencha aqui ou à mão)",
  termsPlaceholder: "Ex.: Recife, 10 de janeiro de 2027",
  amountInWords: "Declaração de recebimento",
  amountInWordsToggle: "Escrever a declaração com o valor por extenso",
  statement: {
    singular: "Recebi de {payer} a quantia de {amount} ({words}){items}. Dou quitação do valor recebido.",
    plural: "Recebemos de {payer} a quantia de {amount} ({words}){items}. Damos quitação do valor recebido.",
    items: ", referente a: {items}",
    noPayer: "____________________",
  },
  variantQuestion: "Que tipo de recibo você precisa?",
  variants: [
    {
      id: "simples",
      label: "Simples",
      docTitle: "RECIBO",
      note: "Serve para qualquer pagamento. Na descrição, escreva o que está sendo pago.",
      lines: [""],
      placeholder: "Ex.: parcela 3 de 10 do empréstimo",
    },
    {
      id: "servico",
      label: "Prestação de serviço",
      docTitle: "RECIBO DE SERVIÇO",
      note: "Para quem presta serviço a uma pessoa física. Se o cliente for uma empresa, ela pode pedir nota fiscal ou fazer um RPA.",
      lines: [""],
      placeholder: "Ex.: pintura da sala e do corredor",
    },
    {
      id: "aluguel",
      label: "Aluguel",
      docTitle: "RECIBO DE ALUGUEL",
      note: "A lei pede que o recibo mostre cada valor separado. Confira o mês e apague as linhas que não usar.",
      lines: ["Aluguel de {month}", "Condomínio", "IPTU"],
      placeholder: "Ex.: aluguel, condomínio ou IPTU",
    },
    {
      id: "venda",
      label: "Venda",
      docTitle: "RECIBO DE VENDA",
      note: "Para a venda de um bem usado entre pessoas. Descreva marca, modelo e estado. No caso de veículos, o recibo não substitui a transferência no Detran.",
      lines: [""],
      placeholder: "Ex.: geladeira usada, 340 litros, funcionando",
    },
    {
      id: "parcial",
      label: "Entrada ou parcela",
      docTitle: "RECIBO DE PAGAMENTO PARCIAL",
      note: "Coloque o preço total na linha e o que você recebeu agora em “Valor recebido”. O saldo aparece no recibo.",
      lines: [""],
      placeholder: "Ex.: festa de 15 de março, preço total",
    },
  ],
};

export const PT_RECEIPT: LocalizedDocPage = {
  path: "/pt/gerador-de-recibo",
  config: {
    slug: "pt/gerador-de-recibo",
    kind: "receipt",
    name: "Gerador de recibo",
    shortDesc: "Faça um recibo numerado, com o valor por extenso, e baixe em PDF.",
    docTitle: "RECIBO",
    numberLabel: "Recibo n.º",
    numberPrefix: "R-",
    dateLabel: "Data do pagamento",
    dueLabel: null,
    dueDays: 0,
    fromLabel: "Recebedor",
    toLabel: "Pagador",
    showPrices: true,
    showPayment: true,
    paidStamp: true,
    taxIdProminent: false,
    defaultTaxLabel: "ISS",
    defaultTaxRate: 0,
    defaultCurrency: "BRL",
    defaultPaymentMethod: "Pix",
    defaultNotes: "",
    defaultTerms: "______________________________, ____ /____ /________\n\n\n____________________________________________\nAssinatura de quem recebeu",
    metaTitle: "Gerador de recibo online grátis em PDF, sem cadastro",
    metaDescription:
      "Faça um recibo online grátis com o valor por extenso: simples, de serviço, aluguel, venda ou entrada. Baixe em PDF, imprima e assine. Sem cadastro.",
    h1: "Gerador de recibo online grátis",
    intro:
      "Escolha o tipo de recibo, preencha quem pagou, quem recebeu e o motivo, e baixe um PDF pronto para assinar. O texto “Recebi de… a quantia de…” é escrito para você, com o valor por extenso. Funciona para serviço, aluguel, venda, entrada e qualquer outro pagamento.",
    keywords: [
      "gerador de recibo",
      "recibo online",
      "fazer recibo",
      "modelo de recibo",
      "recibo de aluguel",
      "recibo de prestação de serviço",
      "recibo com valor por extenso",
    ],
    mustInclude: [
      "Valor recebido, em números e por extenso.",
      "Motivo do pagamento. “Aluguel de janeiro de 2027, Rua das Flores, 120” protege muito mais do que só “Pagamento”.",
      "Nome de quem pagou ou de quem pagou em nome dessa pessoa. O CPF ou o CNPJ evita confusão entre pessoas com o mesmo nome.",
      "Data e lugar do pagamento.",
      "Assinatura de quem recebeu o dinheiro, ou de um representante.",
    ],
    faqs: [
      {
        q: "Recibo tem validade legal?",
        a: "Sim. O recibo assinado é prova de pagamento, e o Código Civil (art. 319) garante a quem paga o direito de receber a quitação. Se faltar algum dado, o recibo ainda pode valer, desde que o texto ou as circunstâncias mostrem que a dívida foi paga. Mesmo assim, um recibo completo evita discussão.",
      },
      {
        q: "Recibo substitui a nota fiscal?",
        a: "Não. O recibo prova que o dinheiro foi pago, e a nota fiscal registra a venda ou o serviço para o fisco. Quem é obrigado a emitir nota fiscal continua obrigado, mesmo que entregue também um recibo.",
      },
      {
        q: "MEI pode usar recibo em vez de nota fiscal?",
        a: "Para clientes com CNPJ, a regra é emitir nota fiscal. Para pessoa física, o MEI está dispensado até 31 de dezembro de 2026. A partir de 1º de janeiro de 2027, o documento fiscal passa a ser exigido também nessas vendas, e a declaração anual do MEI (DASN-Simei) poderá servir como esse documento quando o cliente for consumidor final pessoa física. O recibo continua útil como prova de pagamento. Confirme os detalhes com um contador ou no Portal do Empreendedor.",
      },
      {
        q: "Como fazer um recibo de aluguel?",
        a: "Escolha “Aluguel”. O locador vai em “Recebedor” e o inquilino, em “Pagador”. Use uma linha para o aluguel do mês e outras para condomínio, IPTU e demais cobranças, porque a Lei do Inquilinato exige recibo com os valores separados e proíbe a quitação genérica.",
      },
      {
        q: "O comprovante do Pix já vale como recibo?",
        a: "O comprovante mostra quem pagou, quem recebeu, o valor e a data, mas muitas vezes não mostra o motivo. O recibo completa essa informação: diz a que se refere o pagamento e traz a quitação de quem recebeu. Se quiser, copie o código da transação para o campo “Referência”.",
      },
      {
        q: "Posso assinar o recibo pelo celular?",
        a: "Sim. Baixe o PDF e assine com a Assinatura gov.br, que é gratuita e pede uma conta prata ou ouro. Envie o arquivo PDF assinado, e não uma foto ou impressão dele, para que a assinatura possa ser conferida. Se preferir papel, imprima duas vias e assine as duas.",
      },
      {
        q: "Por quanto tempo devo guardar os recibos?",
        a: "Cinco anos é uma boa regra geral, porque é o prazo para cobrar a maioria das dívidas registradas por escrito. Para aluguel, o prazo de cobrança é de três anos. Se o pagamento entra no seu Imposto de Renda, guarde o recibo junto com a declaração.",
      },
      {
        q: "É grátis mesmo? Vocês guardam meus recibos?",
        a: "É grátis, sem cadastro e sem marca-d’água. O PDF é criado no seu aparelho e o conteúdo não é enviado para nenhum servidor. Se você marcar “Lembrar meus dados”, o navegador guarda os dados do recebedor, mas não os recibos. Por isso, salve uma cópia de cada PDF.",
      },
    ],
    related: [],
  },
  badges: "Grátis · Sem cadastro · Valor por extenso automático · Funciona no celular",
  breadcrumbHome: "Início",
  howTo: {
    name: "Como fazer um recibo online",
    steps: [
      { name: "Escolha o tipo de recibo", text: "O título muda e, no aluguel, as linhas mais comuns já aparecem prontas." },
      { name: "Informe quem recebeu e quem pagou", text: "Quem recebe o dinheiro vai em “Recebedor” e quem paga, em “Pagador”. Com o CPF ou o CNPJ, o recibo fica mais completo." },
      { name: "Escreva o motivo e o valor", text: "Use uma linha para cada coisa que está sendo paga." },
      { name: "Confirme o que você recebeu", text: "Toque em “Recebi o valor total” para o recibo sair com o carimbo PAGO ou digite a quantia, se foi só uma parte." },
      { name: "Baixe, assine e envie", text: "Confira a declaração na prévia e baixe o PDF. Assine à mão ou pelo gov.br e mande por WhatsApp ou e-mail." },
    ],
  },
  mustIncludeTitle: "O que um recibo precisa ter",
  mustIncludeIntro: "O artigo 320 do Código Civil lista o que a quitação deve informar. Na prática, um bom recibo traz:",
  example: {
    title: "Exemplo de recibo de aluguel preenchido",
    intro: "A locadora Marta Lima recebeu de Paulo Reis o aluguel de janeiro, o condomínio e uma parcela do IPTU:",
    rows: [
      { label: "Aluguel de janeiro de 2027", value: "R$ 1.450,00" },
      { label: "Condomínio", value: "R$ 380,00" },
      { label: "IPTU (parcela 1 de 10)", value: "R$ 95,50" },
      { label: "Total recebido", value: "R$ 1.925,50", strong: true },
    ],
    after: [
      "O recibo sai com este texto: “Recebi de Paulo Reis a quantia de R$ 1.925,50 (mil novecentos e vinte e cinco reais e cinquenta centavos), referente a: Aluguel de janeiro de 2027; Condomínio; IPTU (parcela 1 de 10). Dou quitação do valor recebido.”",
      "Se Paulo tivesse pago só R$ 1.000,00, o texto falaria em mil reais e o recibo mostraria um saldo a pagar de R$ 925,50.",
    ],
  },
  countries: {
    title: "Recibo, nota fiscal ou RPA: qual usar",
    intro: "O recibo resolve os pagamentos entre pessoas. Quando há uma empresa ou uma atividade profissional, pode ser preciso outro documento:",
    headers: ["Situação", "Documento", "Quem emite", "Onde"],
    rows: [
      ["Venda de um bem usado entre pessoas físicas", "Recibo", "Quem vendeu", "Neste gerador"],
      ["Aluguel recebido por pessoa física", "Recibo com os valores separados", "O locador", "Neste gerador"],
      ["Autônomo sem CNPJ que presta serviço a uma empresa", "RPA ou nota fiscal de serviço, conforme o caso", "A empresa faz o RPA; a nota é do autônomo", "Sistema da empresa ou da prefeitura"],
      ["MEI que atende uma empresa", "Nota fiscal", "O MEI", "Emissor Nacional da NFS-e (serviços) ou Sefaz do estado (produtos)"],
      ["Consulta com médico, dentista, psicólogo, fisioterapeuta, fonoaudiólogo ou terapeuta ocupacional que atende como pessoa física", "Recibo eletrônico do Receita Saúde", "O profissional", "Aplicativo da Receita Federal"],
    ],
    note: "No RPA (Recibo de Pagamento a Autônomo), a empresa desconta o INSS e, quando for o caso, o Imposto de Renda e o ISS. Este gerador não calcula esses descontos e não substitui o RPA.",
  },
  legal: {
    title: "O que muda em 2027",
    paragraphs: [
      "Com a reforma tributária, quem trabalha como pessoa física e é contribuinte dos novos tributos (CBS e IBS) precisa, a partir de 1º de janeiro de 2027, de inscrição no CNPJ e de nota fiscal. Essa inscrição é só um cadastro: não transforma a pessoa em empresa. O nanoempreendedor, que fatura menos da metade do limite do MEI e cumpre os demais requisitos, fica dispensado, em regra.",
      "No aluguel, a pessoa física que não é contribuinte desses tributos não precisa abrir CNPJ nem emitir nota fiscal por causa deles, e o recibo continua sendo o documento do dia a dia. Empresas e pessoas físicas com vários imóveis e renda alta de aluguel seguem outras regras.",
      "O recibo não muda o imposto devido: quem recebe continua responsável por declarar o valor quando a lei exigir. Emita recibos só por dinheiro que você recebeu de verdade. Esta página traz informação geral e não substitui a orientação de um contador ou advogado.",
    ],
  },
  faqTitle: "Perguntas frequentes",
  relatedTitle: "Outros documentos",
  related: [
    { href: "/pt/gerador-de-orcamento", name: "Gerador de orçamento", desc: "Envie o preço e o prazo ao cliente antes de começar." },
    { href: "/pt/gerador-de-fatura", name: "Gerador de fatura", desc: "Cobre antes de receber, com vencimento e Pix. Não é nota fiscal." },
    { href: "/pt/valor-por-extenso", name: "Valor por extenso", desc: "Escreva qualquer valor em reais por extenso para cheques, contratos e notas promissórias." },
  ],
};
