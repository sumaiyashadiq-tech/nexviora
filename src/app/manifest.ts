import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Nexviora',
    short_name: 'Nexviora',
    description:
      'Non-coding career skills, AI education, voice-first lessons, Tanglish guides, and domain-specific aptitude practice.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FAF9F6',
    theme_color: '#1C2839',
    icons: [
      {
        src: '/images/nexviora-penguin.webp',
        sizes: '512x512',
        type: 'image/webp',
      },
    ],
  };
}
