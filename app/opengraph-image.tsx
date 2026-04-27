import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Corestone Outdoor Living — Orlando, FL'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#1A1D1B',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        {/* Brass hairline top */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '3px',
            background: '#B08D57',
          }}
        />

        {/* Brand name */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          <div
            style={{
              fontSize: '72px',
              fontFamily: 'serif',
              color: '#F4EFE6',
              letterSpacing: '-0.02em',
              lineHeight: 1,
            }}
          >
            Corestone
          </div>
          <div
            style={{
              fontSize: '14px',
              color: '#B08D57',
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
            }}
          >
            Outdoor Living
          </div>
          <div
            style={{
              width: '48px',
              height: '1px',
              background: '#B08D57',
              margin: '8px 0',
            }}
          />
          <div
            style={{
              fontSize: '20px',
              color: '#E8DFC9',
              opacity: 0.7,
              letterSpacing: '0.02em',
            }}
          >
            Orlando, Florida
          </div>
        </div>

        {/* Bottom tagline */}
        <div
          style={{
            position: 'absolute',
            bottom: '48px',
            fontSize: '16px',
            color: '#6B6660',
            letterSpacing: '0.08em',
          }}
        >
          Custom pools · precision pavers · professional turf
        </div>
      </div>
    ),
    { ...size }
  )
}
