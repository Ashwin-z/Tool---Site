/**
 * Brazilian Portuguese quote generator: /pt/gerador-de-orcamento.
 *
 * One page for "orçamento" and "proposta comercial": the last button changes
 * the printed title. Do not add a separate "proposta comercial" page.
 *
 * Facts checked on 2026-12-20:
 *  - Contents, 10-day default validity, binding effect once approved, and
 *    third-party costs: CDC (Lei 8.078/1990), art. 40 and §§ 1º to 3º
 *  - No work without a quote and express authorisation: CDC art. 39, VI
 *  - Used spare parts need the consumer's authorisation: CDC art. 70
 *  - A proposal binds whoever makes it; late or changed acceptance is a new
 *    proposal: Código Civil, arts. 427 and 431
 *  - Charging for a quote: opinions differ. Idec and Procon Goiás accept it when
 *    announced beforehand; Decon (MPCE) accepts it only for travel or complex analysis
 */
import type { DocUi } from "@/lib/doc-ui";
import type { LocalizedDocPage } from "@/lib/es-docs";
import { PT_UI } from "@/lib/pt-docs";

export const PT_QUOTE_UI: DocUi = {
  ...PT_UI,
  items: "Serviços, materiais e produtos",
  moneyLegend: "Moeda e valores",
  shippingField: "Frete ou deslocamento",
  shipping: "Frete ou deslocamento",
  amountPaid: "Sinal já pago",
  amountAlreadyPaid: "Sinal já pago",
  terms: "Condições e aprovação",
  termsField: "Prazos, pagamento e aprovação (preencha aqui ou à mão)",
  termsPlaceholder: "Ex.: início em 12/01/2027, término em 16/01/2027, 30% de sinal e o restante na entrega",
  credit: "Feito com ToolMint.tools – orçamentos em PDF grátis",
  conversions: {
    quote: [
      { slug: "pt/gerador-de-fatura", href: "/pt/gerador-de-fatura", label: "Passar para fatura" },
      { slug: "pt/gerador-de-recibo", href: "/pt/gerador-de-recibo", label: "Fazer o recibo" },
    ],
  },
  variantQuestion: "O que você vai orçar?",
  variants: [
    {
      id: "servico",
      label: "Serviço",
      docTitle: "ORÇAMENTO",
      note: "Use uma linha para cada tarefa. Se o material é por sua conta, coloque em outra linha, separado da mão de obra.",
      lines: [""],
      placeholder: "Ex.: instalação de 3 ventiladores de teto",
    },
    {
      id: "obra",
      label: "Obra ou reforma",
      docTitle: "ORÇAMENTO DE OBRA",
      note: "Separe mão de obra e materiais e informe as datas de início e término. O consumidor tem direito a essas informações.",
      lines: ["Mão de obra", "Materiais"],
      placeholder: "Ex.: assentamento de piso, 24 m²",
    },
    {
      id: "conserto",
      label: "Conserto",
      docTitle: "ORÇAMENTO DE CONSERTO",
      note: "Anote o aparelho ou veículo e o defeito encontrado. Só comece depois da autorização do cliente, que também precisa concordar se você for usar peças usadas.",
      lines: ["Mão de obra", "Peças"],
      placeholder: "Ex.: troca da bomba da lava-louças",
    },
    {
      id: "produtos",
      label: "Produtos",
      docTitle: "ORÇAMENTO",
      note: "Informe modelo, quantidade e preço por unidade. O frete tem um campo próprio em “Moeda e valores”.",
      lines: [""],
      placeholder: "Ex.: cadeira de escritório preta, com braços",
    },
    {
      id: "projeto",
      label: "Projeto ou freelance",
      docTitle: "PROPOSTA COMERCIAL",
      note: "O título muda para “Proposta comercial”, nome comum em design, marketing, tecnologia e consultoria. Diga quantas rodadas de ajustes estão incluídas.",
      lines: [""],
      placeholder: "Ex.: criação de logotipo, com 2 rodadas de ajustes",
    },
  ],
};

export const PT_QUOTE: LocalizedDocPage = {
  path: "/pt/gerador-de-orcamento",
  config: {
    slug: "pt/gerador-de-orcamento",
    kind: "quote",
    name: "Gerador de orçamento",
    shortDesc: "Envie o preço, o prazo e a validade antes de começar o trabalho.",
    docTitle: "ORÇAMENTO",
    numberLabel: "N.º",
    numberPrefix: "ORC-",
    dateLabel: "Data",
    dueLabel: "Válido até",
    dueDays: 15,
    fromLabel: "De",
    toLabel: "Cliente",
    showPrices: true,
    showPayment: false,
    paidStamp: false,
    taxIdProminent: false,
    defaultTaxLabel: "ISS",
    defaultTaxRate: 0,
    defaultCurrency: "BRL",
    defaultNotes: "Obrigado pelo contato. Fico à disposição para tirar dúvidas.",
    defaultTerms:
      "Início: ____ /____ /________     Término: ____ /____ /________\n\nForma de pagamento: ________________________________________\n\nServiços e materiais que não estão na lista acima são orçados à parte.\n\n\nAprovado por (nome, assinatura e data): ________________________________________",
    metaTitle: "Gerador de orçamento online grátis: faça e baixe em PDF",
    metaDescription:
      "Faça um orçamento online grátis para serviço, obra, conserto, produtos ou projeto. Com seu logo, validade e espaço para aprovação. PDF sem cadastro.",
    h1: "Gerador de orçamento online grátis",
    intro:
      "Liste o que está incluído, coloque seus preços e baixe um orçamento em PDF para mandar por WhatsApp ou e-mail. Ele já vem com data de validade, espaço para os prazos e um campo para o cliente aprovar. Enquanto a página estiver aberta, os mesmos dados também viram um recibo com um clique.",
    keywords: [
      "gerador de orçamento",
      "orçamento online",
      "fazer orçamento",
      "modelo de orçamento",
      "orçamento de serviço",
      "orçamento de obra",
      "modelo de proposta comercial",
      "orçamento em pdf",
    ],
    mustInclude: [
      "Número e data, para ficar claro qual versão o cliente aprovou.",
      "Seu nome ou o da empresa, contato e CPF ou CNPJ, além dos dados do cliente.",
      "O que será feito, em linhas separadas. “Pintura de 2 quartos, duas demãos, com lixamento” evita muito mais discussão do que só “Pintura”.",
      "Valor da mão de obra, dos materiais e dos equipamentos.",
      "O que não está incluído: entulho, frete, taxas, ajustes extras.",
      "Forma de pagamento: sinal, parcelas, Pix, cartão.",
      "Datas de início e de término do serviço.",
      "Validade do preço.",
      "Espaço para o cliente aprovar com nome, assinatura e data.",
    ],
    faqs: [
      {
        q: "Qual é o prazo de validade de um orçamento?",
        a: "É o que você escrever nele. Se um orçamento de serviço para consumidor não disser nada, valem os dez dias do Código de Defesa do Consumidor, contados de quando o cliente recebe o documento. O gerador sugere 15 dias, e você pode mudar a data. Use um prazo menor se o preço do seu material varia muito.",
      },
      {
        q: "Posso mudar o preço depois que o cliente aprovou?",
        a: "Só se o cliente concordar. O orçamento aprovado obriga os dois lados. Se aparecer um serviço que ninguém previu, pare, mande um orçamento complementar e espere a aprovação antes de continuar.",
      },
      {
        q: "A aprovação do orçamento pelo WhatsApp vale?",
        a: "A lei pede autorização expressa do consumidor, mas não exige papel assinado. Uma resposta como “Aprovo o orçamento ORC-0012, de R$ 1.100,00” ajuda a provar o acordo. Para valores altos, prefira o PDF assinado à mão ou com a Assinatura gov.br.",
      },
      {
        q: "Posso cobrar para fazer um orçamento?",
        a: "Os órgãos de defesa do consumidor não dizem todos a mesma coisa. Alguns aceitam a cobrança quando o cliente é avisado do valor antes. Outros só a consideram justificada quando há deslocamento ou uma análise mais complexa, como desmontar um aparelho. Se for cobrar, informe o valor e o motivo antes da visita. Muitos profissionais descontam essa taxa quando o serviço é fechado.",
      },
      {
        q: "Qual é a diferença entre orçamento e proposta comercial?",
        a: "O orçamento vai direto ao ponto: itens, preços, prazos e pagamento. A proposta comercial costuma trazer também a apresentação da empresa e a explicação do projeto. Na prática, os dois informam o preço antes da contratação. Escolha “Projeto ou freelance” para o PDF sair com o título “Proposta comercial”.",
      },
      {
        q: "Preciso colocar os impostos no orçamento?",
        a: "O cliente precisa saber quanto vai pagar no total, então inclua os impostos no preço de cada item. Quem é MEI paga um valor fixo por mês no DAS e não soma imposto ao preço. Empresas de outros regimes devem perguntar ao contador como mostrar os tributos, porque as regras começam a mudar em 2027 com a reforma tributária.",
      },
      {
        q: "Posso pedir um sinal para começar?",
        a: "Sim, desde que isso esteja combinado no orçamento. Escreva o valor, a data e o que acontece com o sinal se um dos dois desistir. Quando receber, entregue um recibo de entrada.",
      },
      {
        q: "É grátis mesmo? Vocês guardam meus orçamentos?",
        a: "É grátis, sem cadastro e sem marca-d’água. O PDF é criado no seu aparelho, e nada do que você digita é enviado para nenhum servidor. O navegador pode lembrar os seus dados, mas não guarda os orçamentos. Salve o PDF e, se quiser aproveitar os dados no recibo, use “Fazer o recibo” antes de fechar a página.",
      },
    ],
    related: [],
  },
  badges: "Grátis · Sem cadastro · Sem marca-d’água · Funciona no celular",
  breadcrumbHome: "Início",
  howTo: {
    name: "Como fazer um orçamento online",
    steps: [
      { name: "Escolha o tipo de trabalho", text: "Para obra e conserto, as linhas de mão de obra e materiais ou peças já aparecem. Para projetos, o título vira “Proposta comercial”." },
      { name: "Preencha os dados", text: "Os seus vão em “De” e os do cliente, em “Cliente”. Se quiser, envie seu logo e escolha a cor." },
      { name: "Liste os itens e os preços", text: "Coloque quantidade e valor de cada item. Desconto e deslocamento têm campos próprios." },
      { name: "Defina a validade, os prazos e o pagamento", text: "Confira a data em “Válido até” e complete as condições: início, término, sinal e o que fica de fora." },
      { name: "Baixe e envie o PDF", text: "Confira a prévia, baixe o arquivo e mande por WhatsApp ou e-mail. Peça a aprovação por escrito antes de começar." },
    ],
  },
  mustIncludeTitle: "O que um orçamento precisa ter",
  mustIncludeIntro:
    "Em serviços para consumidores, o Código de Defesa do Consumidor exige que o orçamento separe mão de obra, materiais e equipamentos e informe as condições de pagamento e as datas de início e término. Um orçamento completo traz:",
  example: {
    title: "Exemplo de orçamento de serviço preenchido",
    intro: "Um eletricista faz um orçamento para trocar as tomadas e o quadro de disjuntores de um apartamento:",
    rows: [
      { label: "Troca de tomadas (8 × R$ 45,00)", value: "R$ 360,00" },
      { label: "Troca do quadro de disjuntores, mão de obra", value: "R$ 280,00" },
      { label: "Materiais: fios, tomadas e disjuntores", value: "R$ 415,00" },
      { label: "Deslocamento", value: "R$ 45,00" },
      { label: "Total", value: "R$ 1.100,00", strong: true },
    ],
    after: [
      "Nas condições, ele escreve: “Início: 12/01/2027. Término: 13/01/2027. Sinal de 30% (R$ 330,00) por Pix na aprovação e R$ 770,00 na entrega. Não inclui pintura nem reparo de parede”.",
      "A última frase é a que mais evita problema. Se o cliente esperava a parede pintada, é melhor descobrir agora do que no fim do serviço.",
    ],
  },
  countries: {
    title: "Orçamento, proposta, ordem de serviço ou contrato?",
    intro: "Cada documento entra em um momento do trabalho. Serviços pequenos podem precisar só do orçamento aprovado e do recibo:",
    headers: ["Documento", "Quando usar", "Para que serve"],
    rows: [
      ["Orçamento", "Antes de fechar", "Informa itens, preço, prazos e pagamento para o cliente aprovar"],
      ["Proposta comercial", "Antes de fechar um projeto maior", "Além do preço, explica a solução e apresenta a empresa"],
      ["Ordem de serviço", "Depois da aprovação", "Orienta e registra a execução: quem faz, onde, quando e em que estado o aparelho chegou"],
      ["Contrato", "Em trabalhos longos ou de valor alto", "Define multas, cancelamento, garantias e responsabilidades"],
      ["Nota fiscal", "Na venda ou na prestação do serviço", "Registra a operação para o fisco"],
      ["Recibo", "Quando o dinheiro entra", "Prova que o cliente pagou"],
    ],
    note: "O orçamento não substitui a nota fiscal. Quem é obrigado a emitir nota continua obrigado, mesmo com o orçamento assinado.",
  },
  legal: {
    title: "O que a lei diz sobre orçamento",
    paragraphs: [
      "Quem presta serviço a um consumidor deve entregar o orçamento antes e só pode começar com a autorização expressa dele (Código de Defesa do Consumidor, arts. 39 e 40). Há uma exceção para o que já é costume entre as duas partes, como um cliente antigo com quem você sempre trabalhou assim.",
      "O consumidor também não responde por custos de serviços de terceiros que não estavam no orçamento. Se você vai contratar um ajudante, um guincho ou um laboratório, inclua esse valor desde o início.",
      "Entre empresas, vale principalmente o que foi combinado. Em regra, o Código Civil (art. 427) obriga quem fez a proposta a cumpri-la. Uma resposta fora do prazo, ou que muda o preço ou o serviço, conta como uma nova proposta (art. 431). Esta página traz informação geral e não substitui a orientação de um advogado.",
    ],
  },
  faqTitle: "Perguntas frequentes",
  relatedTitle: "Outros documentos",
  related: [
    { href: "/pt/gerador-de-recibo", name: "Gerador de recibo", desc: "Confirme o sinal ou o pagamento final, com o valor por extenso." },
    { href: "/pt/gerador-de-fatura", name: "Gerador de fatura", desc: "Cobre o trabalho aprovado, com vencimento e Pix. Não é nota fiscal." },
  ],
};
