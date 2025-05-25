// 'use client';
import DeliveryForm from '@/app/components/delivery/delivery-form';
import Header from '@/app/components/header/header';
import styles from './delivery-page.module.css';
import { useLanguage } from '@/app/components/language-provider';
import { Language } from '@/app/types/language';
import Footer from "@/app/components/footer/footer";

interface DeliveryPageProps {
    params: Promise<{
        productId: string;
    }>;
    searchParams: Promise<{
        code?: string;
        tel?: string;
        name?: string;
        lang?: Language;
    }>;
}

export default async function DeliveryPage({ params, searchParams }: DeliveryPageProps) {
    const { productId } = await params;
    const { code, tel, name, lang } = await searchParams;
    return (
        <div className={styles.container}>
            <Header />
            <div className={styles.wrapper}>
                <DeliveryForm
                    productId={productId}
                    initialData={{
                        code: code || '',
                        tel: tel || '',
                        name: name || '',
                        lang: lang,
                    }}
                />
            </div>
            <Footer />
        </div>
    );
}
