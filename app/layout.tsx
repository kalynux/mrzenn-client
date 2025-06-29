import type React from 'react';
import Head from 'next/head';
import './globals.css';
import { ThemeProvider } from './components/theme-provider';
import { LanguageProvider } from './components/language-provider';
import { appInfo } from './data/appInfo';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: appInfo.title,
    description: appInfo.description,
    openGraph: {
        title: appInfo.title,
        description: appInfo.description,
        url: appInfo.link,
        type: appInfo.type,
        images: [
            {
                url: appInfo.link + appInfo.favicon,
                width: 1200,
                height: 630,
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: appInfo.title,
        description: appInfo.description,
        images: [appInfo.link + appInfo.favicon],
    },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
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
