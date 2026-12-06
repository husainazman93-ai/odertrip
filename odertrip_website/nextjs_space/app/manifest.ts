import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'ODERTRIP.MY - Personal Shopper Malaysia',
    short_name: 'ODERTRIP',
    description: 'Barang Luar Negara, Kami Tolong Orderkan.',
    start_url: '/',
    display: 'standalone',
    background_color: '#1A2B4A',
    theme_color: '#1A2B4A',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    ],
  };
}
