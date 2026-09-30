import { ImageResponse } from 'next/og';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

// Favicon: the profile's "n." on the page's ink ground, in the accent pink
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
          background: '#040507',
          border: '1px solid #232932',
          color: '#ff2d95',
          fontSize: 22,
          fontWeight: 700,
        }}
      >
        n.
      </div>
    ),
    size,
  );
}
