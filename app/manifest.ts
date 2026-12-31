import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Skyscape Photography',
    short_name: 'Skyscape',
    description:
      'Fine art aerial landscape photography across India, flown between 30 and 299 metres above ground level by Kshitiz Bathwal.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0B0D0F',
    theme_color: '#0B0D0F',
    icons: [
      {
        src: '/icons/pwa/android-chrome-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icons/pwa/android-chrome-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/icons/pwa/maskable-icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}
