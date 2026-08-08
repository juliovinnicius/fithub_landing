import type { Metadata } from 'next';

import { LegalLayout } from '@/components/legal-layout';

export const metadata: Metadata = {
  title: 'Política de Privacidade',
  robots: { index: false, follow: true },
};

export default function Privacidade() {
  return (
    <LegalLayout titulo="Política de Privacidade">
      <p>
        <strong>Documento em rascunho.</strong> O conteúdo abaixo descreve a intenção de produto da
        FitHub quanto ao tratamento de dados, mas ainda não foi revisado juridicamente. Substitua
        por uma versão validada por advogado antes de publicar.
      </p>

      <h2>Quais dados tratamos</h2>
      <p>
        Dados de cadastro (nome, e-mail, telefone, organização) e dados de saúde informados na
        anamnese (histórico, lesões, restrições, objetivo, disponibilidade), além do registro de
        execução dos treinos no app.
      </p>

      <h2>Quem acessa os dados de saúde</h2>
      <p>
        Dados de saúde são acessados exclusivamente pelo educador físico responsável pelo
        acompanhamento e pela equipe técnica da FitHub estritamente necessária à operação do
        serviço. <strong>A empresa contratante ou o condomínio nunca acessa dados individuais.</strong>
      </p>

      <h2>O que o contratante recebe</h2>
      <p>
        Apenas indicadores agregados e anonimizados de adesão e engajamento — número de convidados,
        cadastrados e ativos, treinos concluídos, minutos ativos, adesão por grupo e retenção.
        Grupos com poucos participantes são agregados a grupos maiores para impedir
        reidentificação.
      </p>

      <h2>Base legal e consentimento</h2>
      <p>
        O tratamento de dados de saúde depende de consentimento específico e destacado, coletado no
        aceite dos termos antes da anamnese. O consentimento pode ser revogado a qualquer momento.
      </p>

      <h2>Seus direitos</h2>
      <p>
        Você pode solicitar acesso, correção, portabilidade, anonimização ou exclusão dos seus
        dados, bem como a revogação do consentimento, escrevendo para o canal de contato indicado
        no rodapé.
      </p>

      <h2>Retenção</h2>
      <p>
        Dados são mantidos enquanto durar o vínculo com o programa e pelo prazo legal aplicável após
        o encerramento. Após esse período, são excluídos ou anonimizados.
      </p>
    </LegalLayout>
  );
}
