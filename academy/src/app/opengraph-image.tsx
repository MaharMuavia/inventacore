import { ImageResponse } from 'next/og';
import { academy } from '@/lib/site';

export const dynamic = 'force-static';
export const alt = academy.name;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', width: '100%', padding: 86, background: '#161128', color: '#fff' }}>
      <div style={{ display: 'flex', color: '#d1b8ff', fontSize: 28, marginBottom: 26 }}>{academy.name}</div>
      <div style={{ display: 'flex', fontSize: 78, fontWeight: 700, maxWidth: 1010, lineHeight: 1.1 }}>{academy.tagline}</div>
    </div>,
    size,
  );
}
