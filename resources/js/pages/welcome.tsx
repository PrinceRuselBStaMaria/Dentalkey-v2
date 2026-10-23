import { Head } from '@inertiajs/react';
import Navbar from '@/components/landing/Navbar';
import Hero from '@/components/landing/Hero';
import AboutAndStats from '@/components/landing/AboutAndStats';
import Services from '@/components/landing/Services';
import ExperienceWorkflow from '@/components/landing/ExperienceWorkflow';
import Specialists from '@/components/landing/Specialists';
import Testimonials from '@/components/landing/Testimonials';
import FAQ from '@/components/landing/FAQ';
import LocationMap from '@/components/landing/LocationMap';
import Footer from '@/components/landing/Footer';

export default function Welcome() {
    return (
        <>
            <Head title="Celestia Smiles — Luxury Orthodontic & Aesthetic Dental Studio">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Inter:wght@300;400;500;600;700&display=swap"
                    rel="stylesheet"
                />
            </Head>

            <style>{`
                body {
                    font-feature-settings: 'cv02', 'cv03', 'cv04', 'cv11';
                    -webkit-font-smoothing: antialiased;
                }
                .watermark-text {
                    user-select: none;
                    pointer-events: none;
                }
                .glass-nav {
                    backdrop-filter: blur(16px);
                    -webkit-backdrop-filter: blur(16px);
                    background: rgba(255, 255, 255, 0.88);
                }
                .glass-navy-card {
                    background: linear-gradient(135deg, rgba(14, 46, 88, 0.95) 0%, rgba(8, 30, 60, 0.98) 100%);
                    box-shadow: 0 25px 50px -12px rgba(8, 35, 70, 0.45);
                }
                .crystalline-glow {
                    filter: drop-shadow(0 0 35px rgba(56, 189, 248, 0.5));
                }
                .crystal-gradient-mesh {
                    background: radial-gradient(circle at 50% 50%, rgba(186, 224, 255, 0.28) 0%, rgba(255, 255, 255, 0) 70%);
                }
            `}</style>

            <div className="bg-[#F8FAFD] text-slate-800 font-sans selection:bg-brand-500 selection:text-white min-h-screen">
                <Navbar />
                <main>
                    <Hero />
                    <AboutAndStats />
                    <Services />
                    <ExperienceWorkflow />
                    <Specialists />
                    <Testimonials />
                    <FAQ />
                    <LocationMap />
                </main>
                <Footer />
            </div>
        </>
    );
}
