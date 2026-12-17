import type { QuizAnswers } from "../quiz/quiz-data";

type KnowledgeCopy = {
  headline: string;
  subtitle: string;
  mapsIntro: string;
};

type ConcernCopy = {
  headline: string;
  detail: string;
};

type AreaCopy = {
  label: string;
  calculatorIntro: string;
};

const defaultKnowledge: KnowledgeCopy = {
  headline: "O que muda para o MEI em 2027? Veja em 60+ mapas visuais.",
  subtitle: "Respostas simples, no celular, para consultar quando quiser.",
  mapsIntro: "Encontre a resposta para uma dúvida de cada vez, sem precisar procurar em vários lugares.",
};

const knowledgeCopy: Record<string, KnowledgeCopy> = {
  "Já estou por dentro das mudanças": {
    headline: "Você já conhece as mudanças. Tenha os detalhes à mão quando precisar.",
    subtitle: "Confira rapidamente uma regra sobre DAS, nota fiscal ou limite sem reler uma explicação inteira.",
    mapsIntro: "Vá direto à pergunta que apareceu no seu dia e confirme o detalhe antes de tomar uma decisão.",
  },
  "Sei um pouco, mas ainda tenho dúvidas": {
    headline: "Ouviu falar das mudanças, mas ainda ficou com perguntas?",
    subtitle: "Os mapas ajudam a ligar cada regra a uma situação real do seu MEI, sem informação solta.",
    mapsIntro: "Quando bater uma dúvida sobre DAS, nota fiscal ou faturamento, abra o assunto no celular e confira.",
  },
  "Sei muito pouco sobre o assunto": {
    headline: "Novas regras do MEI sem precisar aprender tudo de uma vez.",
    subtitle: "Se você sabe muito pouco sobre as mudanças, comece pelas dúvidas que afetam sua rotina. Os mapas ficam no celular para consultar quando quiser.",
    mapsIntro: "Cada mapa responde uma pergunta em linguagem simples. Você pode voltar a ele sempre que a dúvida aparecer.",
  },
  "Não sei praticamente nada": {
    headline: "MEI em 2027: comece pelo que muda no seu dia a dia.",
    subtitle: "Se o assunto ainda é novo para você, veja primeiro o que acontece com DAS, nota fiscal e faturamento. Depois, consulte os mapas no seu ritmo.",
    mapsIntro: "Não precisa decorar siglas ou regras: escolha uma pergunta, entenda a resposta e volte quando precisar.",
  },
};

const concernCopy: Record<string, ConcernCopy> = {
  "Pagar mais impostos": {
    headline: "Receio de pagar mais imposto por causa das mudanças?",
    detail: "Antes de mudar seus preços por causa de uma manchete, confira nos mapas o que entra no DAS do MEI e o que as novas siglas significam para o seu caso.",
  },
  "Não cumprir alguma obrigação": {
    headline: "O problema é deixar passar uma obrigação sem perceber.",
    detail: "Uma nota para cliente com CNPJ, o DAS mensal e a declaração anual pedem cuidados diferentes. Consulte os guias para saber o que conferir e use o calendário para ver o próximo vencimento do DAS.",
  },
  "Não entender as novas regras": {
    headline: "Regra nova só ajuda quando dá para entender o que fazer.",
    detail: "Em vez de começar pelas siglas, comece por perguntas concretas: 'IBS e CBS mudam meu DAS?' ou 'quando preciso emitir nota?'. Os mapas explicam cada ponto em linguagem simples.",
  },
  "Ultrapassar o limite de faturamento": {
    headline: "Uma venda boa não deveria virar surpresa no limite.",
    detail: "Antes de fechar um pedido maior, informe o que já faturou e simule a venda na calculadora. Você vê quanto ainda caberia no limite escolhido sem alterar o valor que informou.",
  },
  "Não conseguir manter meu MEI organizado": {
    headline: "DAS, notas e faturamento não precisam ficar só na memória.",
    detail: "Veja a data do próximo DAS no calendário, consulte os mapas quando surgir uma dúvida sobre nota e refaça a conta do faturamento na calculadora sempre que precisar.",
  },
};

const defaultArea: AreaCopy = {
  label: "Para a sua rotina",
  calculatorIntro: "Entre serviços e vendas, o faturamento do ano pode crescer sem você perceber. Informe o total que já entrou e simule o próximo negócio antes de fechar.",
};

const areaCopy: Record<string, AreaCopy> = {
  "Beleza e estética": {
    label: "Para quem trabalha com beleza e estética",
    calculatorIntro: "No salão, na barbearia ou na agenda de manicure, atendimentos e produtos vendidos entram na conta do faturamento. Some o que já entrou no ano e simule aquele pacote de serviços antes de fechar.",
  },
  "Comércio e vendas": {
    label: "Para quem vive de vendas",
    calculatorIntro: "Balcão, WhatsApp e loja online podem render várias vendas no mesmo dia. Some o faturamento do ano e teste o impacto de um pedido maior antes de confirmá-lo.",
  },
  "Alimentação": {
    label: "Para quem trabalha com alimentação",
    calculatorIntro: "Marmitas do dia, pedidos no balcão e encomendas de fim de semana entram na mesma conta. Veja o total do ano e simule aquela encomenda grande antes de fechar.",
  },
  "Construção e manutenção": {
    label: "Para quem fecha serviços e obras",
    calculatorIntro: "Um único orçamento de reforma pode mudar bastante o faturamento do mês. Informe o que já faturou e simule o próximo serviço antes de fechar.",
  },
  "Transporte e entregas": {
    label: "Para quem trabalha com transporte e entregas",
    calculatorIntro: "Se você é MEI comum, corridas, entregas e fretes se acumulam ao longo do ano. Some o faturamento e teste o próximo serviço. O MEI Caminhoneiro tem limite próprio, explicado nos mapas.",
  },
  "Outra área": defaultArea,
};

function fromAnswer<T>(options: Record<string, T>, answer: string | undefined, fallback: T): T {
  return answer && Object.hasOwn(options, answer) ? options[answer] : fallback;
}

export function getOfferCopy(answers: QuizAnswers) {
  return {
    knowledge: fromAnswer(knowledgeCopy, answers.conhecimento, defaultKnowledge),
    concern: fromAnswer<ConcernCopy | null>(concernCopy, answers.preocupacao, null),
    area: fromAnswer(areaCopy, answers.area, defaultArea),
  };
}
