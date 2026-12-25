/**
 * Brazilian Portuguese invoice generator: /pt/gerador-de-fatura.
 *
 * A "fatura" is a commercial billing document, not the "nota fiscal" (NF-e,
 * NFS-e), which only government-authorised systems issue. The page and the
 * default terms on the PDF say so clearly. Tax fields stay hidden (PT_UI).
 *
 * Facts checked on 2026-12-22:
 *  - Fatura compulsory in domestic sales with a term of 30 days or more, listing
 *    the goods or the numbers and values of the partial notas: Lei 5.474/1968,
 *    art. 1º and § 1º (planalto.gov.br)
 *  - Duplicata drawn from the fatura: art. 2º. Service providers may issue a
 *    fatura that describes the nature of the services: art. 20 and § 1º.
 *    Liberal professionals and one-off services: art. 22 (planalto.gov.br)
 *  - Legal interest rate when none was agreed: Selic minus IPCA, Código Civil
 *    art. 406 as amended by Lei 14.905/2024, in force since 30 Aug 2024
 *    (planalto.gov.br, TJRJ note on Resolução CMN 5.171/2024)
 *  - Late fee of at most 2% in consumer credit sales: CDC art. 52, § 1º
 *  - No ISS on exported services whose result is abroad: LC 116/2003, art. 2º, I
 *    and sole paragraph (several legal and accounting sites)
 *  - 2027 CNPJ duty for some individuals: see the notes in src/lib/pt-receipt.ts
 */
import type { DocUi } from "@/lib/doc-ui";
import type { LocalizedDocPage } from "@/lib/es-docs";
import { PT_UI } from "@/lib/pt-docs";

export const PT_INVOICE_UI: DocUi = {
  ...PT_UI,
  items: "Serviços e produtos cobrados",
  moneyLegend: "Moeda e pagamento",
  amountPaid: "Valor já pago",
  terms: "Pagamento e condições",
  termsField: "Dados para pagamento e condições",
  termsPlaceholder: "Ex.: chave Pix, banco, agência e conta, ou o link do boleto",
  credit: "Feito com ToolMint.tools – faturas em PDF grátis",
  conversions: {
    invoice: [{ slug: "pt/gerador-de-recibo", href: "/pt/gerador-de-recibo", label: "Fazer o recibo" }],
  },
  variantQuestion: "O que você vai cobrar?",
  variants: [
    {
      id: "servicos",
      label: "Serviços",
      docTitle: "FATURA DE SERVIÇOS",
      note: "Descreva a natureza de cada serviço, em linhas separadas. Se já emitiu a nota fiscal, escreva o número dela em “Referência”.",
      lines: [""],
      placeholder: "Ex.: manutenção do site, dezembro de 2026",
    },
    {
      id: "produtos",
      label: "Venda a prazo",
      docTitle: "FATURA",
      note: "Liste os produtos vendidos, com quantidade e preço por unidade. O frete e outros acréscimos têm um campo próprio em “Moeda e pagamento”.",
      lines: [""],
      placeholder: "Ex.: 20 caixas de papel A4",
    },
    {
      id: "fechamento",
      label: "Fechamento do mês",
      docTitle: "FATURA",
      note: "Junte em uma fatura só as compras ou os serviços do período. A lei permite listar apenas o número e o valor de cada nota fiscal, uma por linha.",
      lines: [""],
      placeholder: "Ex.: NF-e n.º 1.234, de 05/01/2027",
    },
    {
      id: "mensalidade",
      label: "Mensalidade",
      docTitle: "FATURA",
      note: "Para cobranças que se repetem todo mês, como aulas, consultoria ou suporte. Confira o mês na linha e o vencimento ao lado da data.",
      lines: ["Mensalidade de {month}"],
      placeholder: "Ex.: aulas de inglês, 8 encontros",
    },
    {
      id: "exterior",
      label: "Cliente no exterior",
      docTitle: "FATURA / INVOICE",
      note: "Troque a moeda para dólar ou euro em “Moeda e pagamento”. Se o cliente não lê português, use a versão em inglês desta página (link English no topo).",
      lines: [""],
      placeholder: "Ex.: website design, 3 pages",
    },
  ],
};

export const PT_INVOICE: LocalizedDocPage = {
  path: "/pt/gerador-de-fatura",
  config: {
    slug: "pt/gerador-de-fatura",
    kind: "invoice",
    name: "Gerador de fatura",
    shortDesc: "Cobre serviços e vendas com vencimento e Pix, e baixe a fatura em PDF.",
    docTitle: "FATURA",
    numberLabel: "Fatura n.º",
    numberPrefix: "FAT-",
    dateLabel: "Data de emissão",
    dueLabel: "Vencimento",
    dueDays: 15,
    fromLabel: "Emitente",
    toLabel: "Cliente",
    showPrices: true,
    showPayment: true,
    paidStamp: false,
    taxIdProminent: true,
    defaultTaxLabel: "ISS",
    defaultTaxRate: 0,
    defaultCurrency: "BRL",
    defaultPaymentMethod: "Pix",
    defaultNotes: "Obrigado pela preferência.",
    defaultTerms:
      "Pagamento até a data de vencimento.\n\nChave Pix: ________________________________\nBanco: ________  Agência: ________  Conta: ______________\n\nDocumento de cobrança. Não substitui a nota fiscal.",
    metaTitle: "Gerador de fatura online grátis: faça e baixe em PDF",
    metaDescription:
      "Faça uma fatura online grátis para serviços, vendas a prazo, mensalidades ou clientes no exterior. Com vencimento, Pix e seu logo. PDF sem cadastro.",
    h1: "Gerador de fatura online grátis",
    intro:
      "Liste o que você está cobrando, informe o vencimento e como o cliente deve pagar, e baixe uma fatura em PDF para mandar por WhatsApp ou e-mail. A fatura serve para cobrar, mas não é nota fiscal: quem é obrigado a emitir NF-e ou NFS-e continua obrigado. Quando o cliente pagar, os mesmos dados viram um recibo com um clique.",
    keywords: [
      "gerador de fatura",
      "fatura online",
      "fazer fatura",
      "modelo de fatura",
      "fatura de serviço",
      "fatura em pdf",
      "invoice em português",
    ],
    mustInclude: [
      "A palavra “Fatura”, o número e a data de emissão. Use uma numeração em sequência, sem pular nem repetir.",
      "Seu nome ou o da empresa, CPF ou CNPJ, endereço e contato. Os mesmos dados do cliente.",
      "O que está sendo cobrado. Em serviços, a natureza de cada um. Em vendas, os produtos ou o número e o valor de cada nota fiscal do período.",
      "Quantidade, valor unitário, descontos e o total.",
      "A data de vencimento.",
      "Como pagar: chave Pix, dados bancários ou o boleto.",
      "O número do pedido, do contrato ou da nota fiscal, se houver. Use o campo “Referência”.",
      "Multa e juros por atraso, só quando foram combinados antes com o cliente.",
    ],
    faqs: [
      {
        q: "Fatura é a mesma coisa que nota fiscal?",
        a: "Não. A nota fiscal (NF-e para produtos, NFS-e para serviços, NFC-e no varejo) é o documento fiscal: só sai de um sistema autorizado e fica registrada no fisco. A fatura é um documento comercial de cobrança, que diz o que foi vendido, quanto custa e quando vence. Uma nota fiscal pode trazer também os dados da fatura, a chamada nota fiscal-fatura, mas a fatura sozinha nunca substitui a nota. Este gerador faz só a fatura.",
      },
      {
        q: "Quando a fatura é obrigatória?",
        a: "Pela Lei das Duplicatas (Lei 5.474/1968), o vendedor deve emitir fatura nas vendas mercantis entre partes no Brasil com prazo de pagamento de 30 dias ou mais, contado da entrega. Quem presta serviços pode emitir fatura também. Nos outros casos ela é opcional, mas deixa a cobrança organizada. Muitas empresas colocam esses dados na própria NF-e, que tem campos para fatura e duplicatas.",
      },
      {
        q: "Posso emitir fatura sem CNPJ?",
        a: "Sim. Um autônomo pode mandar uma fatura ao cliente com o próprio CPF, e a Lei das Duplicatas prevê isso para profissionais liberais e serviços eventuais. Isso não muda as obrigações fiscais: uma empresa que contrata um autônomo pode fazer um RPA, e, a partir de 1º de janeiro de 2027, algumas pessoas físicas que prestam serviço passam a precisar de inscrição no CNPJ e de nota fiscal. Confirme o seu caso com um contador.",
      },
      {
        q: "Como cobrar multa e juros de uma fatura atrasada?",
        a: "Só cobre o que foi combinado antes, no contrato, no orçamento aprovado ou nas condições da fatura. Em vendas a prazo para consumidores, a multa por atraso não pode passar de 2% (Código de Defesa do Consumidor, art. 52). Se as partes não combinaram uma taxa de juros, vale a taxa legal do Código Civil, que desde agosto de 2024 é a Selic menos o IPCA. Para cobrar, faça uma nova fatura e coloque a multa e os juros no campo de acréscimos.",
      },
      {
        q: "Qual é a diferença entre fatura e duplicata?",
        a: "A duplicata é um título de crédito tirado da fatura. Com ela, o vendedor pode antecipar o dinheiro em um banco ou levar uma dívida a protesto. A fatura é só o documento que mostra a venda e a cobrança. Este gerador não emite duplicatas.",
      },
      {
        q: "Como fazer uma fatura para um cliente no exterior?",
        a: "Escolha “Cliente no exterior”: o título sai como “FATURA / INVOICE”. Troque a moeda para dólar ou euro e, se quiser, escreva a descrição em inglês. O banco ou a plataforma de câmbio pode pedir essa fatura como comprovante. Em regra, não incide ISS sobre serviço exportado quando o resultado acontece fora do Brasil, mas quem tem CNPJ pode precisar emitir nota fiscal mesmo assim. Pergunte ao seu contador. Se o cliente não lê português, use a versão em inglês desta página.",
      },
      {
        q: "O cliente pagou. E agora?",
        a: "Toque em “Fazer o recibo”. O gerador de recibo abre com os mesmos dados e com o número da fatura em “Referência”. Isso funciona enquanto a página estiver aberta, porque as faturas não ficam salvas no navegador. Se o cliente pagou só uma parte, digite o valor em “Valor já pago” na fatura, e o saldo a pagar aparece no PDF.",
      },
      {
        q: "É grátis mesmo? Vocês guardam minhas faturas?",
        a: "É grátis, sem cadastro e sem marca-d’água. O PDF é criado no seu aparelho, e nada do que você digita é enviado para nenhum servidor. Se você marcar “Lembrar meus dados”, o navegador guarda os dados do emitente e o próximo número, mas não as faturas. Por isso, salve uma cópia de cada PDF.",
      },
    ],
    related: [],
  },
  badges: "Grátis · Sem cadastro · Sem marca-d’água · Funciona no celular",
  breadcrumbHome: "Início",
  howTo: {
    name: "Como fazer uma fatura online",
    steps: [
      { name: "Escolha o que você vai cobrar", text: "Serviços, venda a prazo, fechamento do mês, mensalidade ou cliente no exterior. O título impresso muda conforme a escolha." },
      { name: "Preencha os dados", text: "Os seus vão em “Emitente” e os do cliente, em “Cliente”. Se quiser, envie seu logo e escolha a cor." },
      { name: "Liste os itens", text: "Coloque uma linha para cada serviço, produto ou nota fiscal, com quantidade e valor. Desconto e acréscimos têm campos próprios." },
      { name: "Informe o vencimento e o pagamento", text: "Confira a data de vencimento e complete a chave Pix ou os dados bancários nas condições." },
      { name: "Baixe e envie o PDF", text: "Confira a prévia, baixe a fatura e mande por WhatsApp ou e-mail. Quando o cliente pagar, faça o recibo com um clique." },
    ],
  },
  mustIncludeTitle: "O que uma fatura precisa ter",
  mustIncludeIntro:
    "Não existe um modelo oficial de fatura comercial. A Lei das Duplicatas pede que ela discrimine as mercadorias vendidas ou a natureza dos serviços. Para cobrar sem confusão, uma boa fatura traz:",
  example: {
    title: "Exemplo de fatura de serviços preenchida",
    intro: "Uma social media que é MEI cobra de uma loja o trabalho de janeiro:",
    rows: [
      { label: "Gestão de redes sociais, janeiro de 2027", value: "R$ 1.800,00" },
      { label: "Vídeos curtos (4 × R$ 150,00)", value: "R$ 600,00" },
      { label: "Total", value: "R$ 2.400,00", strong: true },
    ],
    after: [
      "Nas condições, ela escreve: “Vencimento em 10/02/2027. Pix: financeiro@exemplo.com.br. Após o vencimento, multa e juros conforme o contrato”. Como a cliente é uma empresa, ela também emite a NFS-e no Emissor Nacional e anota o número da nota em “Referência”.",
      "Se a loja tivesse adiantado R$ 1.200,00, bastaria digitar esse valor em “Valor já pago” para a fatura mostrar um saldo a pagar de R$ 1.200,00.",
    ],
  },
  countries: {
    title: "Fatura, nota fiscal, duplicata, boleto ou recibo?",
    intro: "Os nomes se misturam no dia a dia, mas cada documento tem uma função diferente:",
    headers: ["Documento", "O que é", "Quem emite e onde"],
    rows: [
      ["Fatura", "Documento comercial com o que foi vendido ou prestado, o total e o vencimento", "Quem vende ou presta o serviço, neste gerador ou no sistema da empresa"],
      ["Nota fiscal (NF-e, NFS-e, NFC-e)", "Documento fiscal que registra a operação no fisco", "Quem é obrigado, em sistema autorizado (Sefaz, prefeitura ou Emissor Nacional)"],
      ["Nota fiscal-fatura", "Nota fiscal que também traz os dados da fatura, como vencimentos e duplicatas", "O mesmo sistema da nota fiscal"],
      ["Duplicata", "Título de crédito tirado da fatura, que pode ser negociado ou protestado", "O vendedor, a partir da fatura"],
      ["Boleto ou cobrança por Pix", "Meio de pagamento da fatura", "O banco ou a instituição de pagamento"],
      ["Recibo", "Prova de que o pagamento foi feito", "Quem recebeu o dinheiro"],
    ],
    note: "Na exportação de mercadorias, a fatura comercial (commercial invoice) segue regras próprias de comércio exterior. Este gerador não foi feito para o despacho aduaneiro.",
  },
  legal: {
    title: "O que a lei diz sobre fatura",
    paragraphs: [
      "A Lei 5.474/1968 obriga o vendedor a emitir fatura nas vendas mercantis com prazo de pagamento de 30 dias ou mais. A fatura pode listar as mercadorias ou só o número e o valor das notas fiscais de cada entrega (art. 1º). Quem presta serviços também pode emitir fatura, que deve discriminar a natureza dos serviços (art. 20).",
      "Multa e juros por atraso dependem do que foi combinado. Em vendas a prazo para consumidores, a multa tem limite de 2% (Código de Defesa do Consumidor, art. 52, § 1º). Sem taxa combinada, os juros seguem a taxa legal do art. 406 do Código Civil, que é a Selic menos o IPCA desde a Lei 14.905/2024.",
      "A fatura não muda o imposto devido nem substitui a nota fiscal quando ela é exigida. Com a reforma tributária, as regras de documentos fiscais mudam a partir de 2027. Esta página traz informação geral e não substitui a orientação de um contador ou advogado.",
    ],
  },
  faqTitle: "Perguntas frequentes",
  relatedTitle: "Outros documentos",
  related: [
    { href: "/pt/gerador-de-recibo", name: "Gerador de recibo", desc: "Confirme que o cliente pagou a fatura, com o valor por extenso." },
    { href: "/pt/gerador-de-orcamento", name: "Gerador de orçamento", desc: "Envie o preço e o prazo antes de começar o trabalho." },
    { href: "/tools/invoice-generator", name: "Invoice em inglês", desc: "Para clientes no exterior que não leem português." },
  ],
};
