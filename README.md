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

`deliverLead()` faz `POST` de JSON em `LEADS_WEBHOOK_URL` — aponte para n8n,
Zapier, Make ou o webhook do CRM. Credencial só via variável de ambiente listada
no `.env.example`; nunca literal no código.

Duas garantias no caminho do lead:

- **Sem `LEADS_WEBHOOK_URL` em produção, o submit falha** e o usuário vê o
  e-mail de contato como alternativa. Nunca respondemos "recebemos seu contato"
  sem ter entregado — lead perdido em silêncio é pior que erro visível.
- **Se o destino cair**, o `catch` em `src/lib/actions.ts` registra o lead
  completo no log do servidor. Esse é o único ponto que loga contato; no caminho
  de sucesso o log não tem PII.

Proteção contra bot: campo honeypot `website`, invisível para humanos. Se vier
preenchido, a submissão é descartada com resposta de sucesso.

## Antes de publicar

- [ ] Configurar `LEADS_WEBHOOK_URL` no ambiente de produção
- [ ] Preencher `CONTATO.cnpj` e `CONTATO.razaoSocial` em `src/lib/content.ts` —
      enquanto estiverem vazios, a linha do CNPJ simplesmente não renderiza
- [ ] Preencher `CONTATO.whatsapp` (formato `5511999999999`) — ainda **não há
      componente consumindo esse campo**, veja "Pendente" abaixo
- [ ] Trocar a ilustração do app no hero por screenshots reais do `fithub_atleta`
      (`src/components/hero.tsx`, função `AppPreview`)
- [ ] Confirmar o e-mail de contato em `src/lib/content.ts` (`CONTATO`)
- [ ] Revisar juridicamente `/privacidade` e `/termos` — hoje são rascunhos
- [ ] Conferir se os preços ainda batem com
      `docs/business/plano_empresa_fithub.html` do repo `fithub_atleta`, incluindo
      `porAtleta` de cada plano e `PRECO_ENTRADA_EMPRESAS` (usado no JSON-LD)

## Pendente

Não implementado, em ordem de impacto:

1. **Analytics.** Não há nenhuma medição de tráfego ou conversão. Sem isso não
   dá para saber se o gargalo é tráfego, hero, preço ou formulário.
2. **Canal de WhatsApp.** `CONTATO.whatsapp` existe mas nada o consome. Para
   síndico e dono de PME, costuma converter mais que formulário.
3. **Agendamento real.** O CTA diz "Agendar demonstração" mas o formulário só
   promete retorno em um dia útil. Ou embutir um calendário, ou ajustar a copy.
4. **Rotas separadas** `/empresas` e `/condomínios`. Hoje o hero fala só de
   empresa; o síndico não se reconhece. Também renderia SEO de cauda longa.

**Sem prova social inventada.** A operação está em piloto — não há depoimentos,
logos de cliente nem métricas de uso na página, e não devem ser adicionados
antes de existirem de fato.
