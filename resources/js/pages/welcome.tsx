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
            <Head title="Celestia Smiles — Luxury Orthodontic & Aesthetic Dental Studio" />

            <div className="min-h-screen bg-azure-surface font-sans text-brand-950">
                <a
                    href="#main"
                    className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-brand-950 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
                >
                    Skip to content
                </a>

                <Navbar />

                <main id="main">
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
