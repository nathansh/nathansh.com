import { ImageResponse } from 'next/og';

export const alt = 'Nathan Shubert-Harbison, senior agentic product engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Share card: the hero headline on the page's ink ground. The in-page gradient is
// CSS-only, so the highlighted word uses the accent pink here.
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: '#040404',
          color: '#ececec',
          border: '2px solid #262626',
        }}
      >
        <div style={{ display: 'flex', fontSize: 30, color: '#9a9a9a' }}>
          nathansh.com
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              fontSize: 104,
              fontWeight: 600,
              letterSpacing: -3,
              lineHeight: 1.08,
            }}
          >
            Senior&nbsp;
            <span style={{ color: '#ff2d95' }}>agentic</span>
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 104,
              fontWeight: 600,
              letterSpacing: -3,
              lineHeight: 1.08,
            }}
          >
            product engineer.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 30,
            color: '#9a9a9a',
          }}
        >
          <div style={{ display: 'flex' }}>
            Nathan Shubert-Harbison · Berlin
          </div>
          <div style={{ display: 'flex' }}>
            frontend · design systems · agents
          </div>
        </div>
      </div>
    ),
    size,
  );
}
