import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const width = searchParams.get('width') || '300';
  const height = searchParams.get('height') || '300';
  
  // Create a simple SVG placeholder
  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#E1B24B"/>
      <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="16" fill="#4A2C2A" text-anchor="middle" dominant-baseline="middle">
        ${width}x${height}
      </text>
      <text x="50%" y="65%" font-family="Arial, sans-serif" font-size="12" fill="#4A2C2A" text-anchor="middle" dominant-baseline="middle">
        Soul Brew Coffee
      </text>
    </svg>
  `;

  return new NextResponse(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}