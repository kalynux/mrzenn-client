import type { MetadataRoute } from 'next';
import { appInfo } from './data/appInfo';

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        {
            url: appInfo.appLink,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 1,
            images: [appInfo.appLink + appInfo.logo],
        },
        {
            url: appInfo.link,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 1,
            images: [appInfo.link + appInfo.logo],
        },
        {
            url: `${appInfo.appLink}/#pricing`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${appInfo.appLink}/help`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.7,
        },
        {
            url: `${appInfo.appLink}/#features`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.5,
        },
    ];
}
