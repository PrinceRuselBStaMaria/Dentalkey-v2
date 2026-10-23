import { Link } from '@inertiajs/react';

export default function Hero() {
    return (
        <section className="relative pt-12 pb-24 lg:pt-20 lg:pb-32 overflow-hidden crystal-gradient-mesh" data-purpose="hero-section">
            {/* Background Giant Watermark Typography */}
            <div className="watermark-text absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[7rem] sm:text-[11rem] lg:text-[14rem] font-black text-brand-500/[0.035] tracking-tight whitespace-nowrap z-0">
                Celestia Smiles — Soft. Defined.
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    {/* Left Column: Bold Headline & Ethos */}
                    <div className="lg:col-span-4 text-left space-y-6">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-100/70 border border-brand-200 text-brand-800 text-xs font-semibold">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                            Manhattan Flagship Penthouse
                        </div>
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-brand-950 leading-[1.08]">
                            Not all smiles need fixing, some need <span className="bg-gradient-to-r from-brand-600 to-cyan-500 bg-clip-text text-transparent">vision</span>
                        </h1>
                        <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-md">
                            We’re a premium orthodontic and aesthetic studio crafting confident smiles for those who settle for nothing ordinary.
                        </p>
                    </div>
                    {/* Center Column: Holographic 3D Tooth Artwork */}
                    <div className="lg:col-span-4 flex justify-center items-center py-6 lg:py-0">
                        <div className="relative w-72 h-80 sm:w-80 sm:h-96 flex items-center justify-center">
                            {/* Radial background aura */}
                            <div className="absolute inset-0 bg-gradient-to-b from-cyan-300/30 via-brand-400/20 to-transparent rounded-full blur-3xl transform scale-90" />
                            {/* Crystalline Tooth Visual Render */}
                            <div className="relative z-10 w-full h-full flex items-center justify-center crystalline-glow group">
                                <svg className="w-64 sm:w-72 h-auto drop-shadow-2xl transition-transform duration-700 ease-out group-hover:scale-105" fill="none" viewBox="0 0 320 380" xmlns="http://www.w3.org/2000/svg">
                                    <defs>
                                        <linearGradient gradientUnits="userSpaceOnUse" id="toothGrad" x1="50" x2="280" y1="20" y2="360">
                                            <stop offset="0%" stopColor="#E1F4FF" stopOpacity="0.95" />
                                            <stop offset="35%" stopColor="#70C5FF" stopOpacity="0.75" />
                                            <stop offset="65%" stopColor="#2589EB" stopOpacity="0.85" />
                                            <stop offset="100%" stopColor="#084E96" stopOpacity="0.92" />
                                        </linearGradient>
                                        <linearGradient gradientUnits="userSpaceOnUse" id="facetHighlight" x1="90" x2="210" y1="40" y2="280">
                                            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
                                            <stop offset="50%" stopColor="#a8e2ff" stopOpacity="0.3" />
                                            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.1" />
                                        </linearGradient>
                                        <filter height="140%" id="innerGlow" width="140%" x="-20%" y="-20%">
                                            <feGaussianBlur result="blur" stdDeviation="8" />
                                            <feComposite in2="SourceAlpha" k2="-1" k3="1" operator="arithmetic" />
                                        </filter>
                                    </defs>
                                    {/* Outer Anatomical Tooth Crown & Roots */}
                                    <path d="M70 120 C50 60, 110 30, 140 38 C155 42, 165 42, 180 38 C210 30, 270 60, 250 120 C240 160, 245 200, 235 260 C230 290, 215 350, 195 350 C180 350, 175 300, 168 250 C162 210, 158 210, 152 250 C145 300, 140 350, 125 350 C105 350, 90 290, 85 260 C75 200, 80 160, 70 120 Z" fill="url(#toothGrad)" stroke="#B3E5FC" strokeLinejoin="round" strokeWidth="2.5" />
                                    {/* Crystalline Optical Inner Refraction Lines */}
                                    <path d="M100 110 C120 70, 145 75, 160 90 C175 75, 200 70, 220 110 C205 160, 195 240, 185 300 M135 300 C125 240, 115 160, 100 110" fill="none" opacity="0.65" stroke="url(#facetHighlight)" strokeLinecap="round" strokeWidth="2.2" />
                                    <path d="M125 55 C145 90, 175 90, 195 55" opacity="0.75" stroke="#FFFFFF" strokeLinecap="round" strokeWidth="3" />
                                    <path d="M140 130 Q160 170 180 130" fill="none" opacity="0.5" stroke="#7FE0FF" strokeWidth="1.8" />
                                    <circle cx="120" cy="115" fill="#FFFFFF" opacity="0.9" r="3.5" />
                                    <circle cx="205" cy="105" fill="#FFFFFF" opacity="0.8" r="2.5" />
                                    <circle cx="160" cy="190" fill="#E1F7FF" opacity="0.6" r="2" />
                                </svg>
                            </div>
                        </div>
                    </div>
                    {/* Right Column: Micro Tagline & Schedule Pill */}
                    <div className="lg:col-span-4 flex flex-col items-start lg:items-end text-left lg:text-right space-y-6">
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-brand-950 leading-[1.12]">
                            Luxury care made personal
                        </h2>
                        <div className="flex flex-col sm:flex-row items-center gap-3">
                            <Link
                                href="/login"
                                className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full text-base font-semibold text-white bg-gradient-to-r from-brand-600 via-brand-500 to-sky-600 hover:shadow-xl hover:shadow-brand-500/30 transition-all duration-200"
                            >
                                <svg className="w-5 h-5 text-sky-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                                </svg>
                                <span>Schedule a visit</span>
                            </Link>
                        </div>
                        <p className="text-xs text-slate-500 tracking-wide font-medium">
                            Private Penthouse Suites • Zero Waiting Room • Complimentary Valet
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
