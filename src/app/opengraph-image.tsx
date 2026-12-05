import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

// The default share image for every page (Open Graph and X). Rendered once at build time.
export const alt =
  'Devin Pearson, platform engineer, open source developer and speaker'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  let portrait = await readFile(join(process.cwd(), 'src/images/portrait.jpg'))
  let portraitSrc = `data:image/jpeg;base64,${portrait.toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          background: '#18181b',
          padding: '72px',
          gap: '64px',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
            color: '#fafafa',
          }}
        >
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.1 }}>
            Devin Pearson
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 36,
              lineHeight: 1.35,
              color: '#d4d4d8',
            }}
          >
            Platform engineer, open source developer and speaker
          </div>
          <div
            style={{
              marginTop: 48,
              fontSize: 28,
              color: '#2dd4bf',
            }}
          >
            devinpearson.me
          </div>
        </div>
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <img
          src={portraitSrc}
          width={380}
          height={440}
          style={{
            objectFit: 'cover',
            borderRadius: 32,
            border: '6px solid #3f3f46',
          }}
        />
      </div>
    ),
    size,
  )
}
