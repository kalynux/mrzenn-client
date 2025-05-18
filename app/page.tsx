import EnhancedFeatures from './components/enhanced-features/enhanced-features';
import Features from './components/features/features';
import Footer from './components/footer/footer';
import Header from './components/header/header';
import Hero from './components/hero/hero';
import Pricing from './components/pricing/pricing';

export default function Home() {
    return (
        <>
            <Header />
            <Hero />
            <Features />
            <EnhancedFeatures />
            <Pricing />
            <Footer />
        </>
    );
}
