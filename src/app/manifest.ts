import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: 'Slexium - AI Automation for Dental Practices',
        short_name: 'Slexium',
        description: 'The modern operating system for dental growth',
        start_url: '/',
        display: 'standalone',
        background_color: '#000000',
        theme_color: '#FCA311', // Your brand orange
        icons: [
            {
                src: '/icon-192.png',
                sizes: '192x192',
                type: 'image/png',
            },
            {
                src: '/icon-512.png',
                sizes: '512x512',
                type: 'image/png',
            },
        ],
    }
}
