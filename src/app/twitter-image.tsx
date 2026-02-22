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
          backgroundColor: '#141414',
          padding: '80px',
          position: 'relative',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        {/* Background decoration */}
        <div
          style={{
            position: 'absolute',
            top: -100,
            right: -100,
            width: '500px',
            height: '500px',
            background: 'radial-gradient(circle, rgba(1, 169, 45, 0.2) 0%, transparent 70%)',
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
              color: 'white',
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
              fontSize: '56px',
              fontWeight: 'bold',
              color: 'white',
              lineHeight: 1.15,
              marginBottom: '8px',
            }}
          >
            Sua empresa processa pagamentos.
          </span>
          <span
            style={{
              fontSize: '56px',
              fontWeight: 'bold',
              color: '#01A92D',
              lineHeight: 1.15,
            }}
          >
            Mas quem captura a margem?
          </span>
        </div>

        {/* Stats bar */}
        <div
          style={{
            display: 'flex',
            gap: '60px',
            marginTop: '48px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '36px', fontWeight: 'bold', color: '#01A92D' }}>
              R$ 2B+
            </span>
            <span style={{ fontSize: '16px', color: '#9A9A9A' }}>
              Volume estruturado
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '36px', fontWeight: 'bold', color: '#01A92D' }}>
              45+
            </span>
            <span style={{ fontSize: '16px', color: '#9A9A9A' }}>
              Operações ativas
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '36px', fontWeight: 'bold', color: '#01A92D' }}>
              98%
            </span>
            <span style={{ fontSize: '16px', color: '#9A9A9A' }}>
              Taxa de retenção
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
