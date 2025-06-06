import EnhancedFeatures from './components/enhanced-features/enhanced-features';
import Features from './components/features/features';
import Footer from './components/footer/footer';
import Header from './components/header/header';
import Hero from './components/hero/hero';
import Pricing from './components/pricing/pricing';

interface HomePageProps {
    searchParams: Promise<{ planId?: string }>;
}

export default async function Home({ searchParams }: HomePageProps) {
    const { planId } = await searchParams;
    return (
        <>
            <Header />
            <Hero />
            <Features />
            <EnhancedFeatures />
            <Pricing planId={planId} />
            <Footer />
        </>
    );
}
