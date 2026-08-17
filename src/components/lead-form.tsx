'use client';

import { useActionState, useEffect, useId, useRef, useState } from 'react';
import { useFormStatus } from 'react-dom';

import { CtaButton } from '@/components/ui/cta';
import { initialFormState, submitLead } from '@/lib/actions';
import { FAIXAS_TAMANHO, type TipoOrganizacao } from '@/lib/leads';

export function LeadForm() {
  const [state, formAction] = useActionState(submitLead, initialFormState);
  const [tipo, setTipo] = useState<TipoOrganizacao | ''>('');
  const sucessoRef = useRef<HTMLParagraphElement>(null);
  const id = useId();

  /**
   * CTAs espalhados pela pagina carregam data-tipo-preset. Ao clicar,
   * o formulario ja abre com empresa ou condominio selecionado — esse
   * campo e o dado mais valioso do lead.
   */
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const alvo = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        '[data-tipo-preset]',
      );
      const preset = alvo?.dataset.tipoPreset;
      if (preset === 'empresa' || preset === 'condominio') setTipo(preset);
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  useEffect(() => {
    if (state.status === 'success') sucessoRef.current?.focus();
  }, [state.status]);

  if (state.status === 'success') {
    return (
      <div className="rounded-card-lg border-2 border-accent bg-accent-bg p-8 text-center sm:p-10">
        <p
          ref={sucessoRef}
          tabIndex={-1}
          role="status"
          className="text-2xl font-extrabold tracking-tight text-fg"
        >
          Contato recebido
        </p>
        <p className="measure mx-auto mt-3 leading-relaxed text-fg-muted">{state.message}</p>
      </div>
    );
  }

  const erro = (campo: string) => state.errors?.[campo];

  return (
    <form action={formAction} noValidate className="flex flex-col gap-5">
      {state.status === 'error' && state.message ? (
        <p
          role="alert"
          className="rounded-card border-2 border-danger-soft/40 bg-danger-soft/10 px-4 py-3 text-sm font-semibold text-fg-inverse"
        >
          {state.message}
        </p>
      ) : null}

      <fieldset
        className="flex flex-col gap-3"
        {...erroProps(`${id}-tipo`, erro('tipo'))}
      >
        <legend className="mb-3 text-sm font-bold text-fg-inverse">
          Você representa uma…
        </legend>
        <div className="grid grid-cols-2 gap-3">
          {(
            [
              { valor: 'empresa', rotulo: 'Empresa' },
              { valor: 'condominio', rotulo: 'Condomínio' },
            ] as const
          ).map((opcao) => (
            <label
              key={opcao.valor}
              className={`cursor-pointer rounded-card border-2 px-4 py-3.5 text-center text-sm font-bold transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent ${
                tipo === opcao.valor
                  ? 'border-accent bg-accent text-accent-ink'
                  : 'border-fg-inverse/20 text-fg-inverse hover:border-fg-inverse/50'
              }`}
            >
              <input
                type="radio"
                name="tipo"
                value={opcao.valor}
                checked={tipo === opcao.valor}
                onChange={() => setTipo(opcao.valor)}
                className="sr-only"
              />
              {opcao.rotulo}
            </label>
          ))}
        </div>
        {erro('tipo') ? <FieldError id={`${id}-tipo-erro`}>{erro('tipo')}</FieldError> : null}
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={`${id}-nome`} label="Nome completo" erro={erro('nome')}>
          <input
            id={`${id}-nome`}
            name="nome"
            type="text"
            required
            autoComplete="name"
            {...erroProps(`${id}-nome`, erro('nome'))}
            className={inputClass(erro('nome'))}
          />
        </Field>

        <Field
          id={`${id}-organizacao`}
          label="Empresa ou condomínio"
          erro={erro('organizacao')}
        >
          <input
            id={`${id}-organizacao`}
            name="organizacao"
            type="text"
            required
            autoComplete="organization"
            {...erroProps(`${id}-organizacao`, erro('organizacao'))}
            className={inputClass(erro('organizacao'))}
          />
        </Field>

        <Field
          id={`${id}-email`}
          label="E-mail corporativo"
          erro={erro('email')}
        >
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            {...erroProps(`${id}-email`, erro('email'))}
            className={inputClass(erro('email'))}
          />
        </Field>

        <Field
          id={`${id}-telefone`}
          label="Telefone ou WhatsApp"
          opcional
          erro={erro('telefone')}
        >
          <input
            id={`${id}-telefone`}
            name="telefone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="(00) 00000-0000"
            {...erroProps(`${id}-telefone`, erro('telefone'))}
            className={inputClass(erro('telefone'))}
          />
        </Field>
      </div>

      <Field
        id={`${id}-tamanho`}
        label="Quantas pessoas seriam atendidas"
        erro={erro('tamanho')}
      >
        <select
          id={`${id}-tamanho`}
          name="tamanho"
          required
          defaultValue=""
          {...erroProps(`${id}-tamanho`, erro('tamanho'))}
          className={inputClass(erro('tamanho'))}
        >
          <option value="" disabled>
            Selecione uma faixa
          </option>
          {FAIXAS_TAMANHO.map((faixa) => (
            <option key={faixa} value={faixa}>
              {faixa}
            </option>
          ))}
        </select>
      </Field>

      <Field
        id={`${id}-mensagem`}
        label="Algo que a gente deva saber"
        opcional
        erro={erro('mensagem')}
      >
        <textarea
          id={`${id}-mensagem`}
          name="mensagem"
          rows={3}
          {...erroProps(`${id}-mensagem`, erro('mensagem'))}
          className={`${inputClass(erro('mensagem'))} resize-y`}
        />
      </Field>

      {/* Honeypot — invisivel para humanos, irresistivel para bots */}
      <div aria-hidden className="absolute left-[-9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${id}-website`}>Não preencha este campo</label>
        <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <SubmitButton />

      <p className="text-xs leading-relaxed text-fg-inverse/50">
        Ao enviar, você concorda que a FitHub entre em contato sobre o programa. Não usamos seus
        dados para outra finalidade e não repassamos a terceiros.
      </p>
    </form>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <CtaButton type="submit" disabled={pending} className="w-full">
      {pending ? 'Enviando…' : 'Quero uma demonstração'}
    </CtaButton>
  );
}

function inputClass(erro?: string) {
  return `w-full rounded-card border-2 bg-fg-inverse/6 px-4 py-3 text-base text-fg-inverse placeholder:text-fg-inverse/35 transition-colors focus:border-accent focus:outline-none ${
    erro ? 'border-danger-soft' : 'border-fg-inverse/20'
  }`;
}

/**
 * Liga o campo a mensagem de erro. Sem isso o erro aparece na tela mas o leitor
 * de tela nunca o anuncia — o usuario ouve so "campo invalido", sem o motivo.
 */
function erroProps(id: string, erro?: string) {
  return erro ? { 'aria-invalid': true, 'aria-describedby': `${id}-erro` } : {};
}

function Field({
  id,
  label,
  opcional,
  erro,
  children,
}: {
  id: string;
  label: string;
  opcional?: boolean;
  erro?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-bold text-fg-inverse">
        {label}
        {opcional ? (
          <span className="ml-2 font-medium text-fg-inverse/45">opcional</span>
        ) : null}
      </label>
      {children}
      {erro ? <FieldError id={`${id}-erro`}>{erro}</FieldError> : null}
    </div>
  );
}

function FieldError({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <p id={id} className="text-sm font-semibold text-danger-soft">
      {children}
    </p>
  );
}
