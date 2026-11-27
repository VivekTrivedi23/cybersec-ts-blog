import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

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
          padding: '64px',
          backgroundColor: '#070B14',
          color: '#f1f5f9',
          fontFamily: 'monospace',
          border: '2px solid #1e293b',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              padding: '10px 18px',
              borderRadius: '12px',
              border: '2px solid #06b6d4',
              backgroundColor: 'rgba(6, 182, 212, 0.15)',
              color: '#22d3ee',
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            &gt;_
          </div>
          <span style={{ fontSize: 32, fontWeight: 700, color: '#22d3ee' }}>
            SecVault.ts
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ fontSize: 56, fontWeight: 800, lineHeight: 1.15 }}>
            Cybersecurity, DFIR &amp; Systems Engineering Writeups
          </div>
          <div style={{ fontSize: 24, color: '#94a3b8' }}>
            Deep-dives on Digital Forensics, AI Guardrails, Post-Quantum Crypto &amp; eBPF
          </div>
        </div>

        <div style={{ fontSize: 20, color: '#38bdf8' }}>
          cybersec-ts-blog.vercel.app
        </div>
      </div>
    ),
    { ...size }
  );
}