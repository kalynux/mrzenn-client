import EnhancedFeatures from './components/enhanced-features/enhanced-features';
import Features from './components/features/features';
import Hero from './components/hero/hero';
import Pricing from './components/pricing/pricing';

export default function Home() {
    return (
        <>
            <Hero />
            <Features />
            <EnhancedFeatures />
            <Pricing />
        </>
    );
}
