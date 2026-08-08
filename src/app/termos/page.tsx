import type { Metadata } from 'next';

import { LegalLayout } from '@/components/legal-layout';

export const metadata: Metadata = {
  title: 'Termos de Uso',
  robots: { index: false, follow: true },
};

export default function Termos() {
  return (
    <LegalLayout titulo="Termos de Uso">
      <p>
        <strong>Documento em rascunho.</strong> Os pontos abaixo registram as regras de operação já
        definidas, mas o texto ainda não foi revisado juridicamente. Substitua por uma versão
        validada por advogado antes de publicar.
      </p>

      <h2>O serviço</h2>
      <p>
        A FitHub oferece um programa de acompanhamento físico composto por anamnese, análise e
        prescrição por educador físico registrado no CREF, plano de treino individualizado
        disponibilizado em aplicativo, canal de dúvidas assíncrono e revisão periódica do plano.
      </p>

      <h2>Condições de saúde</h2>
      <p>
        O programa não substitui avaliação médica. O usuário declara estar apto à prática de
        atividade física e se compromete a informar, na anamnese, condições de saúde, lesões e
        limitações. Recomenda-se liberação médica prévia em caso de condição crônica ou histórico
        cardiovascular.
      </p>

      <h2>Contratação e cancelamento</h2>
      <p>
        Contratos corporativos são mensais, cobrados por faixa de atletas ativos, e podem ser
        encerrados mediante aviso prévio de 30 dias. Assinaturas individuais de morador seguem
        renovação mensal, canceláveis a qualquer momento com efeito ao fim do ciclo vigente.
      </p>

      <h2>Uso do aplicativo</h2>
      <p>
        A conta é pessoal e intransferível. É vedado compartilhar credenciais ou redistribuir os
        planos de treino recebidos.
      </p>

      <h2>Alterações</h2>
      <p>
        Estes termos podem ser atualizados. Mudanças relevantes serão comunicadas com antecedência
        razoável pelos canais de contato cadastrados.
      </p>
    </LegalLayout>
  );
}
