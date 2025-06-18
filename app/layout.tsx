import type React from 'react';
import Head from 'next/head';
import './globals.css';
import { ThemeProvider } from './components/theme-provider';
import { LanguageProvider } from './components/language-provider';
import { appInfo } from './data/appInfo';

// export const metadata = {
//   title: "MrZenn WhatsApp Bot",
//   description: "Connect with your customers instantly through WhatsApp",
// }

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <Head>
                {/* Standard Meta Tags */}
                <title>{appInfo.title}</title>
                <meta name="description" content={appInfo.description} />

                {/* Open Graph / Facebook Meta Tags */}
                <meta property="og:title" content={appInfo.title} />
                <meta property="og:description" content={appInfo.description} />
                <meta property="og:url" content={appInfo.link} />
                <meta property="og:type" content={appInfo.type} />
                <meta property="og:image" content={appInfo.link + '/favicon.ico'} />
                <meta property="og:image:width" content="1200" />
                <meta property="og:image:height" content="630" />

                {/* Twitter Meta Tags */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={appInfo.title} />
                <meta name="twitter:description" content={appInfo.description} />
                <meta name="twitter:image" content={appInfo.link + '/favicon.ico'} />
            </Head>
            <body>
                <ThemeProvider>
                    <LanguageProvider>
                        <main>{children}</main>
                    </LanguageProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}
