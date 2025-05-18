import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    async redirects() {
        return [
            {
                source: '/dashboard',
                destination: '/dashboard/products',
                permanent: true, // HTTP 308 (permanent redirect)
            },
            // Optional: Add other redirects here
        ];
    },
    /* config options here */
};

export default nextConfig;
