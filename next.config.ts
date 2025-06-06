import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    images: {
        domains: ['picsum.photos', 'firebasestorage.googleapis.com'],
        // remotePatterns: [
        //     {
        //         protocol: 'https',
        //         hostname: 'picsum.photos',
        //         port: '',
        //         pathname: '/**',
        //     },
        //     {
        //         protocol: 'https',
        //         hostname: 'firebasestorage.googleapis.com',
        //         port: '',
        //         pathname: '/**',
        //     },
        // ],
        // unoptimized: true,
    },
    async redirects() {
        return [
            {
                source: '/dashboard',
                destination: '/dashboard/products',
                permanent: true, // HTTP 308 (permanent redirect)
            },
            {
                source: '/agent-dashboard',
                destination: '/agent-dashboard/profile',
                permanent: true, // HTTP 308 (permanent redirect)
            },
            // Optional: Add other redirects here
        ];
    },
    /* config options here */
};

export default nextConfig;
