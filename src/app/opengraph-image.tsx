import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const alt = 'Pague Simples - Infraestrutura Financeira para Empresas'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          backgroundColor: '#FAF6F3',
          padding: '80px',
          position: 'relative',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        {/* Background decoration */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: '400px',
            height: '400px',
            background: 'linear-gradient(135deg, rgba(1, 169, 45, 0.1) 0%, transparent 70%)',
            borderRadius: '50%',
          }}
        />

        {/* Logo */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '48px',
          }}
        >
          <div
            style={{
              width: '48px',
              height: '48px',
              backgroundColor: '#01A92D',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '16px',
            }}
          >
            <span
              style={{
                color: 'white',
                fontSize: '24px',
                fontWeight: 'bold',
              }}
            >
              P
            </span>
          </div>
          <span
            style={{
              fontSize: '28px',
              fontWeight: 'bold',
              color: '#141414',
            }}
          >
            pague
            <span style={{ color: '#01A92D' }}>simples</span>
          </span>
        </div>

        {/* Headline */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            maxWidth: '900px',
          }}
        >
          <span
            style={{
              fontSize: '64px',
              fontWeight: 'bold',
              color: '#141414',
              lineHeight: 1.1,
              marginBottom: '8px',
            }}
          >
            Sua empresa processa pagamentos.
          </span>
          <span
            style={{
              fontSize: '64px',
              fontWeight: 'bold',
              color: '#01A92D',
              lineHeight: 1.1,
            }}
          >
            Mas quem captura a margem?
          </span>
        </div>

        {/* Subheadline */}
        <p
          style={{
            fontSize: '24px',
            color: '#737373',
            marginTop: '32px',
            maxWidth: '800px',
            lineHeight: 1.5,
          }}
        >
          Estruturamos operações de Embedded Finance para empresas que desejam
          internalizar serviços financeiros e capturar receita própria.
        </p>

        {/* Badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            marginTop: '40px',
            padding: '12px 24px',
            backgroundColor: 'rgba(1, 169, 45, 0.1)',
            borderRadius: '100px',
          }}
        >
          <div
            style={{
              width: '8px',
              height: '8px',
              backgroundColor: '#01A92D',
              borderRadius: '50%',
              marginRight: '12px',
            }}
          />
          <span
            style={{
              fontSize: '18px',
              color: '#01A92D',
              fontWeight: '600',
            }}
          >
            Embedded Finance & Banking as a Service
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
