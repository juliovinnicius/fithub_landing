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
    .email('Informe um e-mail válido.')
    .max(160),
  telefone: z
    .string()
    .trim()
    .min(10, 'Informe um telefone com DDD.')
    .max(20)
    .regex(/^[0-9()+\-\s]+$/, 'Use apenas números, espaços, parênteses e traços.'),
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

/**
 * Destino do lead.
 *
 * TODO: plugar o CRM / planilha / e-mail transacional real aqui.
 * Toda credencial deve vir de variavel de ambiente (veja .env.example),
 * nunca literal neste arquivo — ele vai versionado.
 *
 * Exemplo de implementacao futura:
 *   const url = process.env.LEADS_WEBHOOK_URL;
 *   if (!url) throw new Error('LEADS_WEBHOOK_URL nao configurada');
 *   await fetch(url, { method: 'POST', body: JSON.stringify(lead) });
 */
export async function deliverLead(lead: Lead): Promise<void> {
  // o honeypot nao segue adiante
  const payload = { ...lead, website: undefined };

  // Nao logamos telefone e e-mail em producao para nao vazar contato em log.
  console.info('[lead] recebido', {
    tipo: payload.tipo,
    organizacao: payload.organizacao,
    tamanho: payload.tamanho,
  });

  if (process.env.NODE_ENV !== 'production') {
    console.debug('[lead] payload completo (apenas em dev)', payload);
  }
}
