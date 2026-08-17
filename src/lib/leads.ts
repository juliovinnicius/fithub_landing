import { z } from 'zod';

export const TIPOS_ORGANIZACAO = ['empresa', 'condominio'] as const;
export type TipoOrganizacao = (typeof TIPOS_ORGANIZACAO)[number];

export const FAIXAS_TAMANHO = [
  'Até 10 pessoas',
  '11 a 25 pessoas',
  '26 a 50 pessoas',
  '51 a 100 pessoas',
  'Mais de 100 pessoas',
] as const;

export const leadSchema = z.object({
  nome: z.string().trim().min(2, 'Informe seu nome completo.').max(120),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .pipe(z.email('Informe um e-mail válido.').max(160)),
  /**
   * Opcional de proposito: telefone obrigatorio derruba a conversao do topo de
   * funil e o numero pode ser pedido na conversa. Se vier preenchido, validamos.
   */
  telefone: z
    .string()
    .trim()
    .max(20)
    .refine(
      (valor) => valor === '' || /^[0-9()+\-\s]{10,}$/.test(valor),
      'Informe um telefone com DDD (só números, espaços, parênteses e traços) ou deixe em branco.',
    )
    .optional(),
  organizacao: z.string().trim().min(2, 'Informe o nome da organização.').max(160),
  tipo: z.enum(TIPOS_ORGANIZACAO, {
    message: 'Selecione empresa ou condomínio.',
  }),
  tamanho: z.enum(FAIXAS_TAMANHO, {
    message: 'Selecione o tamanho aproximado.',
  }),
  mensagem: z.string().trim().max(1000).optional().or(z.literal('')),
  /** Honeypot: bot preenche, humano nao ve. */
  website: z.string().max(0).optional().or(z.literal('')),
});

export type Lead = z.infer<typeof leadSchema>;

/** Quanto esperamos pelo destino antes de desistir — o submit do usuario fica parado nesse tempo. */
const TIMEOUT_MS = 8_000;

/**
 * Entrega o lead no destino configurado em `LEADS_WEBHOOK_URL`.
 *
 * Webhook generico de proposito: aponta para n8n, Zapier, Make ou CRM sem
 * mexer no codigo. A credencial mora na URL e vem do ambiente — nunca literal
 * aqui, este arquivo vai versionado.
 *
 * Lanca em caso de falha. Quem chama precisa tratar: responder sucesso sem ter
 * entregado significa perder o lead sem ninguem saber.
 */
export async function deliverLead(lead: Lead): Promise<void> {
  // o honeypot nao segue adiante
  const { website: _honeypot, ...dados } = lead;

  const url = process.env.LEADS_WEBHOOK_URL;

  if (!url) {
    // Em dev, seguir sem destino mantem o formulario testavel.
    if (process.env.NODE_ENV !== 'production') {
      console.warn('[lead] LEADS_WEBHOOK_URL nao configurada — lead so logado (dev)', dados);
      return;
    }
    // Em producao, falhar alto: o usuario ve o fallback de e-mail em vez de um
    // "recebemos seu contato" mentiroso.
    throw new Error('LEADS_WEBHOOK_URL nao configurada: o lead nao tem destino.');
  }

  const resposta = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      ...dados,
      origem: 'landing',
      recebidoEm: new Date().toISOString(),
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
    cache: 'no-store',
  });

  if (!resposta.ok) {
    throw new Error(`webhook de leads respondeu ${resposta.status}`);
  }

  // Log de sucesso sem dado de contato: serve para medir volume, nao para reter PII.
  console.info('[lead] entregue', {
    tipo: dados.tipo,
    organizacao: dados.organizacao,
    tamanho: dados.tamanho,
  });
}
