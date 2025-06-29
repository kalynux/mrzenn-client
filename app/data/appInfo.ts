export const appInfo = {
    name: 'MrZenn',
    logo: '/logo.png',
    favicon: '/favicon.ico',
    alt: 'MrZenn-logo',
    title: 'MrZenn WhatsApp Bot',
    version: '1.1',
    type: 'website' as
        | 'website'
        | 'article'
        | 'book'
        | 'profile'
        | 'music.song'
        | 'music.album'
        | 'music.playlist'
        | 'music.radio_station'
        | 'video.movie'
        | 'video.episode'
        | 'video.tv_show'
        | 'video.other',
    botTel: '237652705926',
    description: 'Connect with your customers instantly through our whatsapp bot.',
    supportEmails: ['mrzennbot@gmail.com'],
    whatsappSupportNumbers: ['237621236023'],
    appLink:
        process.env.NODE_ENV === 'production'
            ? process.env.NEXT_PUBLIC_PROD_APP_URL || ''
            : process.env.NEXT_PUBLIC_APP_URL || '',
    link:
        process.env.NODE_ENV === 'production'
            ? process.env.NEXT_PUBLIC_PROD_APP_LINK_URL || ''
            : process.env.NEXT_PUBLIC_APP_LINK_URL || '',
};
