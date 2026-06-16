import { ImageResponse } from 'next/og'

const LOGO_WHITE =
  'https://res.cloudinary.com/dtwyxgcb2/image/upload/e_colorize:100,co_white/v1781571211/logo_mhws1c.png'

const SIZE = { width: 1200, height: 630 }

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const title = (searchParams.get('title') || 'Fowz Furniture & Finishing').slice(0, 120)
  const eyebrow = (searchParams.get('eyebrow') || 'Furniture & Finishing').slice(0, 60).toUpperCase()

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#3a2a1b',
          backgroundImage:
            'radial-gradient(1100px 500px at 100% 0%, #59432c 0%, rgba(89,67,44,0) 60%)',
          padding: '72px',
          color: '#faf6f0',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={LOGO_WHITE} height={60} alt="" style={{ objectFit: 'contain' }} />

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              fontSize: 26,
              letterSpacing: 8,
              color: '#d8c1a3',
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 74,
              fontWeight: 600,
              lineHeight: 1.05,
              marginTop: 18,
              maxWidth: 960,
            }}
          >
            {title}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 40, height: 3, backgroundColor: '#d8c1a3' }} />
          <div style={{ display: 'flex', fontSize: 26, color: '#d8c1a3' }}>fowzfurniture.com</div>
        </div>
      </div>
    ),
    SIZE,
  )
}
