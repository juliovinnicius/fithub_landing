/**
 * Conteudo estruturado da landing.
 * Numeros e precos vem de docs/business/plano_empresa_fithub.html (fithub_atleta).
 * Ao mudar preco aqui, confira o plano — as duas fontes devem bater.
 */

export const NAV = [
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#empresas', label: 'Empresas' },
  { href: '#condominios', label: 'Condomínios' },
  { href: '#planos', label: 'Planos' },
] as const;

/** Por que o que existe hoje nao resolve. */
export const PROBLEMAS = [
  {
    titulo: 'A academia do prédio vive vazia',
    texto:
      'O espaço foi construído, os aparelhos foram comprados — e quase ninguém entra. Falta quem diga o que fazer com eles.',
  },
  {
    titulo: 'O benefício vira linha no holerite',
    texto:
      'Convênio com rede de academias parece generoso no papel. Na prática, a adesão é baixa e ninguém consegue medir o retorno.',
  },
  {
    titulo: 'Vídeo grátis não é acompanhamento',
    texto:
      'Treino genérico da internet ignora lesão, histórico e rotina. Sem alguém olhando, o abandono acontece na terceira semana.',
  },
] as const;

/** Fluxo real do usuario, do convite ao ajuste mensal. */
export type Etapa = {
  titulo: string;
  texto: string;
  /** Etapas em que o educador fisico atua diretamente. */
  destaque?: boolean;
};

export const ETAPAS: Etapa[] = [
  {
    titulo: 'Convite',
    texto: 'A pessoa recebe o convite da empresa ou do condomínio e cria a conta em minutos.',
  },
  {
    titulo: 'Anamnese',
    texto:
      'Questionário sobre histórico, lesões, rotina, disponibilidade e objetivo. É o que separa plano individual de treino genérico.',
  },
  {
    titulo: 'Aceite dos termos',
    texto: 'Consentimento explícito de uso dos dados de saúde, conforme a LGPD.',
  },
  {
    titulo: 'Análise do educador físico',
    texto:
      'Um profissional lê a anamnese, avalia restrições e decide a estratégia. Aqui não tem algoritmo decidindo sozinho.',
    destaque: true,
  },
  {
    titulo: 'Plano liberado',
    texto: 'O treino individualizado aparece no app, com séries, cargas, vídeos e progressão.',
  },
  {
    titulo: 'Primeiro treino',
    texto: 'Execução guiada passo a passo, com cronômetro de descanso e registro de carga.',
  },
  {
    titulo: 'Acompanhamento',
    texto:
      'Canal de dúvidas assíncrono com o educador. Dor no ombro, dúvida de execução, viagem na semana — tudo tem resposta.',
    destaque: true,
  },
  {
    titulo: 'Desafios em grupo',
    texto: 'Metas coletivas, ranking e streak. É o que traz a pessoa de volta na semana 4.',
  },
  {
    titulo: 'Ajuste mensal',
    texto:
      'Todo mês o plano é revisto com base no que foi executado. O treino evolui junto com a pessoa.',
  },
];

/** As duas frentes comerciais. */
export const TRILHAS = [
  {
    id: 'empresas',
    tipo: 'empresa' as const,
    eyebrow: 'FitHub Empresas',
    titulo: 'Para empresas',
    resumo:
      'Programa de saúde física corporativa com treinos individualizados, acompanhamento profissional e desafios internos.',
    comprador: 'Dono, RH, People ou gestor administrativo',
    dores: [
      'Oferecer um benefício de saúde simples e percebido como valioso',
      'Engajar o time em uma rotina saudável de verdade',
      'Criar uma ação de bem-estar que dá para medir',
      'Fortalecer a cultura interna sem depender de academia externa',
    ],
    cta: 'Quero para minha empresa',
  },
  {
    id: 'condominios',
    tipo: 'condominio' as const,
    eyebrow: 'FitHub Condomínios',
    titulo: 'Para condomínios',
    resumo:
      'Programa de treino personalizado para moradores, com orientação profissional e uso inteligente da academia do prédio.',
    comprador: 'Síndico, conselho, administradora ou incorporadora',
    dores: [
      'Fazer a academia do condomínio finalmente ser usada',
      'Dar orientação profissional sem morador pagar personal caro',
      'Entregar valor real sem elevar a taxa condominial',
      'Criar convivência e qualidade de vida entre moradores',
    ],
    cta: 'Quero para meu condomínio',
  },
] as const;

/** O que o atleta recebe no app. Espelha lib/features/ do fithub_atleta. */
export const FEATURES_APP = [
  {
    titulo: 'Treino individualizado',
    texto: 'Séries, cargas e progressão montadas para a sua anamnese — não para a média.',
  },
  {
    titulo: 'Execução guiada',
    texto: 'Passo a passo do treino, cronômetro de descanso e registro de carga a cada série.',
  },
  {
    titulo: 'Streak',
    texto: 'A sequência de dias ativos. Simples, viciante e o melhor previsor de retenção.',
  },
  {
    titulo: 'Metas',
    texto: 'Objetivo definido junto com o educador e acompanhado semana a semana.',
  },
  {
    titulo: 'Progresso',
    texto: 'Evolução de carga, volume e frequência em gráficos que a pessoa entende.',
  },
  {
    titulo: 'Desafios',
    texto: 'Competições internas por grupo, setor ou torre. O motor da adesão coletiva.',
  },
  {
    titulo: 'Comunidade',
    texto: 'Feed dos colegas que treinaram hoje. Treino em grupo funciona melhor.',
  },
  {
    titulo: 'Recap semanal',
    texto: 'Resumo do que foi feito na semana, entregue no domingo.',
  },
] as const;

/** O que o contratante recebe — sempre agregado. */
export const RELATORIOS = [
  'Convidados, cadastrados e ativos',
  'Treinos concluídos e minutos ativos',
  'Adesão por grupo, setor ou torre',
  'Retenção após 30 dias',
  'Participação nos desafios',
  'Satisfação declarada',
] as const;

export type Plano = {
  nome: string;
  atletas: string;
  preco: string;
  sufixo?: string;
  /**
   * Valor por atleta na capacidade cheia da faixa. Existe para o comprador
   * comparar com o que ele conhece (personal, convenio) e para o desconto por
   * volume ficar visivel. Precisa bater com preco / atletas.
   */
  porAtleta?: string;
  nota: string;
  destaque?: boolean;
};

export const PLANOS_EMPRESAS: Plano[] = [
  {
    nome: 'Start',
    atletas: 'Até 10 atletas',
    preco: 'R$ 1.000',
    sufixo: '/mês',
    porAtleta: 'R$ 100',
    nota: 'Ideal para o primeiro contrato e empresas pequenas.',
  },
  {
    nome: 'Team',
    atletas: 'Até 25 atletas',
    preco: 'R$ 2.250',
    sufixo: '/mês',
    porAtleta: 'R$ 90',
    nota: 'Desconto por volume, com gestão de grupos.',
    destaque: true,
  },
  {
    nome: 'Growth',
    atletas: 'Até 50 atletas',
    preco: 'R$ 4.000',
    sufixo: '/mês',
    porAtleta: 'R$ 80',
    nota: 'Operação padronizada e relatórios recorrentes.',
  },
  {
    nome: 'Scale',
    atletas: 'Até 100 atletas',
    preco: 'R$ 7.000',
    sufixo: '/mês',
    porAtleta: 'R$ 70',
    nota: 'Inclui gestão ativa de engajamento e campanhas.',
  },
  {
    nome: 'Enterprise',
    atletas: 'Mais de 100 atletas',
    preco: 'Sob proposta',
    nota: 'Dimensionado conforme capacidade de educadores e suporte.',
  },
];

/**
 * Preco de entrada do contrato corporativo, em BRL, para o JSON-LD de Offer.
 * Precisa bater com o plano Start acima — anunciar em rich result um preco que
 * nao existe na pagina e motivo de penalidade no Google.
 */
export const PRECO_ENTRADA_EMPRESAS = 1000;

/**
 * Redutores de risco da decisao de compra. Estavam so no FAQ, escondidos atras
 * de um accordion — a objecao aparece na hora de olhar preco, e a resposta
 * precisa estar ali.
 */
export const GARANTIAS = [
  { titulo: 'Sem fidelidade', texto: 'Contrato mensal, encerrável com aviso de 30 dias.' },
  { titulo: 'Sem taxa de implantação', texto: 'Do fechamento ao primeiro treino na mesma semana.' },
  { titulo: 'Adesão visível', texto: 'Relatório de uso desde a primeira semana, não no fim.' },
] as const;

export const FAQ = [
  {
    pergunta: 'Isso é só um aplicativo?',
    resposta:
      'Não. O app é a infraestrutura — o produto é o acompanhamento. Cada pessoa passa por uma anamnese que é lida por um educador físico, recebe um plano montado para o caso dela, tem um canal de dúvidas com esse profissional e tem o plano revisto todo mês. Sem o educador, seria mais um catálogo de vídeos.',
  },
  {
    pergunta: 'A empresa vai receber os dados de saúde dos colaboradores?',
    resposta:
      'Nunca. Dado individual de saúde pertence à pessoa e fica entre ela e o educador físico. O contratante recebe apenas relatórios agregados e anonimizados — quantos aderiram, quantos estão ativos, adesão por grupo, treinos concluídos. Não há como identificar uma pessoa a partir do relatório. Isso é uma exigência da LGPD e uma decisão de produto nossa.',
  },
  {
    pergunta: 'E se ninguém usar?',
    resposta:
      'Liberar acesso não é adesão — por isso o programa não termina no cadastro. Tem campanha de lançamento, convite nominal, desafios em grupo, streak e recap semanal. E você acompanha a adesão real no relatório desde a primeira semana, não no fim do contrato.',
  },
  {
    pergunta: 'Quem monta e assina os treinos?',
    resposta:
      'Educadores físicos registrados no CREF. A análise da anamnese, a prescrição inicial e os ajustes mensais são feitos por um profissional — o app organiza e entrega, não prescreve.',
  },
  {
    pergunta: 'Precisa ter academia no local?',
    resposta:
      'Não. O plano é montado a partir do que a pessoa tem acesso — academia do prédio, academia da empresa, rede externa ou treino em casa com pouco equipamento. A anamnese pergunta isso logo no início.',
  },
  {
    pergunta: 'Qual o prazo de implantação?',
    resposta:
      'Do fechamento ao primeiro treino, normalmente a mesma semana: configuramos a organização, disparamos os convites, e cada pessoa entra na fila de análise assim que envia a anamnese.',
  },
  {
    pergunta: 'Como funciona no condomínio: quem paga?',
    resposta:
      'No modelo de entrada, o morador assina direto a partir de R$ 100/mês e o condomínio atua como canal de acesso e divulgação, sem custo. Quando o condomínio quer presença recorrente, campanha e relatório, existe o modelo parceiro com taxa base a partir de R$ 500/mês e valor reduzido por morador.',
  },
  {
    pergunta: 'Existe fidelidade?',
    resposta:
      'O contrato corporativo é mensal e pode ser encerrado com aviso prévio de 30 dias. Preferimos renovar por resultado de adesão do que por multa contratual.',
  },
] as const;

/**
 * Contato — ajuste para os canais reais antes de publicar.
 * Campos vazios simplesmente nao renderizam; nada de placeholder no ar.
 */
export const CONTATO = {
  email: 'contato@fithub.com.br',
  /** Formato internacional so com digitos, ex.: 5511999999999. Vazio esconde o botao. */
  whatsapp: '',
  razaoSocial: 'FitHub',
  /** CNPJ formatado, ex.: 12.345.678/0001-90. Vazio esconde a linha no rodape. */
  cnpj: '',
} as const;
