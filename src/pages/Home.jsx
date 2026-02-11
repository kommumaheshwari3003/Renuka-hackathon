import ThreeBackground from '../components/ThreeBackground';
import HeroSection from '../components/HeroSection';
import Features from '../components/Features';
import HowItWorks from '../components/HowItWorks';
import CTA from '../components/CTA';
import Navbar from '../components/Navbar';

const Home = () => {
    return (
        <main className="relative w-full min-h-screen bg-black overflow-x-hidden text-white selection:bg-cyan-500/30">
            <Navbar />
            <ThreeBackground />

            <div className="relative z-10 w-full">
                <HeroSection />
                <Features />
                <HowItWorks />
                <CTA />
            </div>
        </main>
    );
};

export default Home;
