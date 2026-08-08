import { ImageResponse } from 'next/og';

export const alt =
  'FitHub — treino personalizado com educador físico para empresas e condomínios';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/**
 * Imagem de compartilhamento gerada em build.
 * O halter e desenhado com divs porque o Satori nao renderiza o SVG da marca
 * com stroke-linecap. As proporcoes seguem fithub-mark-reverse.svg.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #134F3A 0%, #0B3022 100%)',
          padding: 72,
        }}
      >
        <Halter />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div
            style={{
              display: 'flex',
              fontSize: 60,
              fontWeight: 800,
              letterSpacing: -2,
              color: '#FAFAF7',
              lineHeight: 1.1,
            }}
          >
            Treino personalizado com
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 60,
              fontWeight: 800,
              letterSpacing: -2,
              color: '#E8FF4D',
              lineHeight: 1.1,
            }}
          >
            educador físico de verdade.
          </div>
          <div
            style={{
              display: 'flex',
              marginTop: 12,
              fontSize: 28,
              color: 'rgba(250,250,247,0.7)',
            }}
          >
            Para empresas e condomínios · fithub.com.br
          </div>
        </div>
      </div>
    ),
    size,
  );
}

function Halter() {
  const barra = (largura: number, altura: number, cor: string) => ({
    display: 'flex',
    width: largura,
    height: altura,
    borderRadius: largura / 2,
    background: cor,
  });

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={barra(13, 48, '#FAFAF7')} />
      <div style={barra(21, 96, '#E8FF4D')} />
      <div style={{ display: 'flex', width: 44, height: 13, background: '#FAFAF7' }} />
      <div style={barra(21, 96, '#E8FF4D')} />
      <div style={barra(13, 48, '#FAFAF7')} />
    </div>
  );
}
