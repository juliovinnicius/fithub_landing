'use server';

import { deliverLead, leadSchema } from './leads';

export type FormState = {
  status: 'idle' | 'success' | 'error';
  message?: string;
  errors?: Record<string, string>;
};

export const initialFormState: FormState = { status: 'idle' };

export async function submitLead(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = leadSchema.safeParse({
    nome: formData.get('nome') ?? '',
    email: formData.get('email') ?? '',
    telefone: formData.get('telefone') ?? '',
    organizacao: formData.get('organizacao') ?? '',
    tipo: formData.get('tipo') ?? '',
    tamanho: formData.get('tamanho') ?? '',
    mensagem: formData.get('mensagem') ?? '',
    website: formData.get('website') ?? '',
  });

  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0] ?? 'form');
      errors[field] ??= issue.message;
    }

    return {
      status: 'error',
      message: 'Confira os campos destacados e envie de novo.',
      errors,
    };
  }

  // Honeypot preenchido: responde sucesso para o bot e descarta.
  if (parsed.data.website) {
    return { status: 'success', message: 'Recebemos seu contato.' };
  }

  try {
    await deliverLead(parsed.data);
  } catch (error) {
    console.error('[lead] falha ao entregar', error);
    return {
      status: 'error',
      message:
        'Não conseguimos registrar seu contato agora. Tente de novo em instantes ou escreva para contato@fithub.com.br.',
    };
  }

  return {
    status: 'success',
    message: 'Recebemos seu contato. Retornamos em até um dia útil.',
  };
}
