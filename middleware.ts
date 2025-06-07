import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Check if the route is protected
    const protectedRoutes = ['/dashboard', '/agent-dashboard'];
    const isProtectedRoute = protectedRoutes.some((route) => pathname.startsWith(route));

    if (isProtectedRoute) {
        // Check for authentication token
        const token =
            request.headers.get('cookie') ||
            request.headers.get('Authorization')?.replace('Bearer ', '');

        if (!token) {
            // Redirect to connect page with the original URL as redirect parameter
            const connectUrl = new URL('/connect', request.url);
            connectUrl.searchParams.set('redirect', pathname);
            connectUrl.searchParams.set(
                'role',
                pathname.startsWith('/agent') ? 'DELIVERY_AGENT' : 'VENDOR'
            );
            return NextResponse.redirect(connectUrl);
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/dashboard/:path*', '/agent-dashboard/:path*'],
};
