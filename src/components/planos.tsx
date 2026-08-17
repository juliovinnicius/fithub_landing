import { CtaLink } from '@/components/ui/cta';
import { Section, SectionHeading } from '@/components/ui/section';
import { GARANTIAS, PLANOS_EMPRESAS } from '@/lib/content';

export function Planos() {
  return (
    <Section id="planos">
      <SectionHeading
        eyebrow="Planos"
        titulo="Preço na mesa, sem “fale conosco”"
        descricao="Empresas contratam por faixa de atletas ativos. Condomínios entram pelo morador, com o prédio como canal."
      />

      {/* Empresas */}
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {PLANOS_EMPRESAS.map((plano) => (
          <article
            key={plano.nome}
            className={`flex flex-col gap-5 rounded-card-lg p-7 ${
              plano.destaque
                ? 'border-2 border-accent bg-accent-bg'
                : 'border border-line bg-surface'
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-xl">{plano.nome}</h3>
              {plano.destaque ? (
                <span className="rounded-full bg-accent px-3 py-1 text-[10px] font-black uppercase tracking-wider text-accent-ink">
                  Mais contratado
                </span>
              ) : null}
            </div>

            <p className="text-sm font-semibold text-fg-muted">{plano.atletas}</p>

            <div>
              <p className="flex items-baseline gap-1">
                <span className="text-3xl font-extrabold tracking-tight">{plano.preco}</span>
                {plano.sufixo ? (
                  <span className="text-sm font-semibold text-fg-muted">{plano.sufixo}</span>
                ) : null}
              </p>
              {plano.porAtleta ? (
                <p className="mt-1 text-sm text-fg-subtle">
                  {plano.porAtleta} por atleta na faixa cheia
                </p>
              ) : null}
            </div>

            <p className="text-sm leading-relaxed text-fg-muted">{plano.nota}</p>

            <CtaLink
              href="#contato"
              data-tipo-preset="empresa"
              variant={plano.destaque ? 'accent' : 'outline'}
              className="mt-auto w-full px-5 py-3 text-sm"
            >
              Pedir proposta
            </CtaLink>
          </article>
        ))}
      </div>

      <p className="mt-6 text-sm text-fg-subtle">
        Valores mensais por organização, para atletas ativos. A empresa pode custear integralmente
        ou subsidiar parte do valor para o colaborador. Para comparação: acompanhamento individual
        com personal trainer costuma custar de R$ 300 a R$ 600 por pessoa, por mês.
      </p>

      {/* Redutores de risco na altura da decisao, nao escondidos no FAQ */}
      <dl className="mt-8 grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
        {GARANTIAS.map((item) => (
          <div key={item.titulo}>
            <dt className="text-sm font-bold text-fg">{item.titulo}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-fg-muted">{item.texto}</dd>
          </div>
        ))}
      </dl>

      {/* Condominios */}
      <div className="mt-10 grid gap-6 rounded-card-lg border border-line bg-page-sunken p-8 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
        <div className="flex flex-col gap-4">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-primary">
            FitHub Condomínios
          </span>
          <h3 className="text-2xl">Morador assina, condomínio abre a porta</h3>
          <div className="flex flex-col gap-3 sm:flex-row sm:gap-8">
            <div>
              <p className="flex items-baseline gap-1">
                <span className="text-sm font-semibold text-fg-muted">a partir de</span>
                <span className="text-2xl font-extrabold tracking-tight">R$ 100</span>
                <span className="text-sm font-semibold text-fg-muted">/mês</span>
              </p>
              <p className="mt-1 text-sm text-fg-muted">
                por morador, sem custo para o condomínio
              </p>
            </div>
            <div className="sm:border-l sm:border-line-strong sm:pl-8">
              <p className="flex items-baseline gap-1">
                <span className="text-sm font-semibold text-fg-muted">ou</span>
                <span className="text-2xl font-extrabold tracking-tight">R$ 500</span>
                <span className="text-sm font-semibold text-fg-muted">/mês</span>
              </p>
              <p className="mt-1 text-sm text-fg-muted">
                modelo parceiro, com campanha e relatório
              </p>
            </div>
          </div>
        </div>

        <CtaLink
          href="#contato"
          data-tipo-preset="condominio"
          variant="primary"
          className="w-full lg:w-auto"
        >
          Falar sobre meu condomínio
        </CtaLink>
      </div>
    </Section>
  );
}
