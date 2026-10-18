import { ImageResponse } from 'next/og';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

// Favicon: the profile's "n" followed by the hero's gradient caret, on the page's ink
// ground. Sized for a 16px tab, so the caret is a narrow solid bar rather than a hairline.
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 3,
          background: '#040404',
          border: '1px solid #262626',
        }}
      >
        <div
          style={{
            display: 'flex',
            color: '#f2f4f7',
            fontSize: 22,
            fontWeight: 700,
          }}
        >
          n
        </div>
        <div
          style={{
            width: 4,
            height: 18,
            marginTop: 2,
            background: 'linear-gradient(135deg, #ff2d95, #b23cf0, #4f5bff)',
          }}
        />
      </div>
    ),
    size,
  );
}
