import { ImageResponse } from 'next/og';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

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
          backgroundColor: '#070B14',
          border: '2px solid #06b6d4',
          borderRadius: '8px',
          color: '#22d3ee',
          fontSize: 16,
          fontWeight: 800,
          fontFamily: 'monospace',
        }}
      >
        &gt;_
      </div>
    ),
    { ...size }
  );
}