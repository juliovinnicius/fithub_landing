# FitHub · Landing page

Landing de captação de leads B2B (empresas e condomínios) para a FitHub.

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Zod.
Todas as rotas são estáticas (SSG).

## Rodando

```bash
npm install
cp .env.example .env.local   # preencha NEXT_PUBLIC_SITE_URL
npm run dev                  # http://localhost:3000
```

Outros comandos: `npm run build`, `npm start`, `npm run lint`, `npx tsc --noEmit`.

## Onde mexer

| Quero mudar | Arquivo |
|---|---|
| Textos, preços, FAQ, etapas | `src/lib/content.ts` |
| Cores, tipografia, raio | `src/app/globals.css` (bloco `@theme`) |
| Campos e validação do formulário | `src/lib/leads.ts` |
| O que acontece com o lead enviado | `src/lib/leads.ts` → `deliverLead()` |
| Ordem das seções | `src/app/page.tsx` |
| Imagem de compartilhamento | `src/app/opengraph-image.tsx` |

### Tokens de cor

O tema **Pulse** em `globals.css` replica
`lib/design_system/tokens/fh_colors.dart` do app Flutter (`fithub_atleta`).
Ao alterar um token aqui, altere lá também — landing e produto precisam parecer
a mesma empresa.

Duas regras que sustentam o visual:

- **Lima (`--color-accent`) é escassa.** Só no CTA primário e em no máximo um
  destaque por seção. Se aparecer em tudo, deixa de significar "clique aqui".
- **Texto sobre lima é sempre `--color-accent-ink`**, nunca branco — lima com
  branco não passa contraste.

## Formulário de lead

O CTA de cada seção carrega `data-tipo-preset="empresa" | "condominio"`.
`LeadForm` escuta o clique e já abre o formulário com o tipo selecionado — esse
campo é o que segmenta o lead entre as duas frentes comerciais.

`deliverLead()` hoje só registra no log do servidor. **Plugue o destino real
(CRM, planilha, e-mail transacional) naquele ponto.** Credencial só via variável
de ambiente listada no `.env.example`; nunca literal no código.

Proteção contra bot: campo honeypot `website`, invisível para humanos. Se vier
preenchido, a submissão é descartada com resposta de sucesso.

## Antes de publicar

- [ ] Trocar a ilustração do app no hero por screenshots reais do `fithub_atleta`
      (`src/components/hero.tsx`, função `AppPreview`)
- [ ] Preencher razão social e CNPJ no rodapé (`src/components/site-footer.tsx`)
- [ ] Confirmar o e-mail de contato em `src/lib/content.ts` (`CONTATO`)
- [ ] Revisar juridicamente `/privacidade` e `/termos` — hoje são rascunhos
- [ ] Plugar o destino do lead em `deliverLead()`
- [ ] Conferir se os preços ainda batem com
      `docs/business/plano_empresa_fithub.html` do repo `fithub_atleta`

**Sem prova social inventada.** A operação está em piloto — não há depoimentos,
logos de cliente nem métricas de uso na página, e não devem ser adicionados
antes de existirem de fato.
