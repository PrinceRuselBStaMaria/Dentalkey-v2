export default function Services() {
    return (
        <section className="py-20 lg:py-28" data-purpose="services-section" id="services">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-14">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-600">SERVICES &amp; TREATMENTS</span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-950 mt-3 tracking-tight">
                    Expert care for every smile
                </h2>
                <p className="text-slate-600 mt-4 max-w-2xl mx-auto text-base">
                    We offer a full spectrum of treatments — each tailored to elevate your health, confidence, and natural organic beauty.
                </p>
            </div>
            {/* 5-Card Service Showcase */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-5">
                    {/* Service Card 1 */}
                    <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-premium flex flex-col justify-between hover:border-brand-300 hover:-translate-y-1 transition-all duration-300 group">
                        <div>
                            <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center mb-5 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
                                </svg>
                            </div>
                            <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Aesthetics</div>
                            <h3 className="text-lg font-bold text-slate-900 group-hover:text-brand-600 transition-colors">Porcelain Veneers &amp; Bonding</h3>
                            <p className="text-xs text-slate-500 mt-3 leading-relaxed">
                                Ultra-thin handcrafted ceramic laminates designed digitally to correct contour, spacing, and permanent shade.
                            </p>
                        </div>
                        <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between text-[11px] font-semibold text-slate-600">
                            <span>Duration: 2 Visits</span>
                            <span className="text-brand-700 bg-brand-50 px-2 py-0.5 rounded">Custom Plan</span>
                        </div>
                    </div>

                    {/* Service Card 2 */}
                    <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-premium flex flex-col justify-between hover:border-brand-300 hover:-translate-y-1 transition-all duration-300 group">
                        <div>
                            <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center mb-5 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
                                </svg>
                            </div>
                            <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Alignment</div>
                            <h3 className="text-lg font-bold text-slate-900 group-hover:text-brand-600 transition-colors">Orthodontics &amp; Clear Aligners</h3>
                            <p className="text-xs text-slate-500 mt-3 leading-relaxed">
                                Discrete transparent aligners engineered with 3D virtual movement tracking for seamless daily lifestyle alignment.
                            </p>
                        </div>
                        <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between text-[11px] font-semibold text-slate-600">
                            <span>Free 3D Scan</span>
                            <span className="text-brand-700 bg-brand-50 px-2 py-0.5 rounded">Flexible Plans</span>
                        </div>
                    </div>

                    {/* Service Card 3 (Signature Featured) */}
                    <div className="bg-gradient-to-b from-brand-900 to-brand-950 text-white rounded-2xl p-6 shadow-xl relative ring-2 ring-cyan-400/50 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 group">
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-cyan-400 to-brand-500 text-brand-950 font-black text-[9px] uppercase tracking-widest px-3 py-0.5 rounded-full shadow-md">
                            SIGNATURE
                        </div>
                        <div>
                            <div className="w-12 h-12 rounded-xl bg-white/10 text-cyan-300 flex items-center justify-center mb-5 group-hover:bg-cyan-400 group-hover:text-brand-950 transition-colors">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
                                </svg>
                            </div>
                            <div className="text-[10px] uppercase font-bold tracking-wider text-cyan-300 mb-1">Restoration</div>
                            <h3 className="text-lg font-bold text-white">Precision Implantology</h3>
                            <p className="text-xs text-slate-300 mt-3 leading-relaxed font-light">
                                3D guided navigated surgery restoring full bite strength and lifelike ceramic crown aesthetics with lifetime warranty.
                            </p>
                        </div>
                        <div className="pt-6 border-t border-white/10 mt-6 flex items-center justify-between text-[11px] font-medium text-cyan-200">
                            <span>Sedation Ready</span>
                            <span className="text-white font-bold underline decoration-cyan-400 underline-offset-4">Consultation →</span>
                        </div>
                    </div>

                    {/* Service Card 4 */}
                    <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-premium flex flex-col justify-between hover:border-brand-300 hover:-translate-y-1 transition-all duration-300 group">
                        <div>
                            <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center mb-5 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
                                </svg>
                            </div>
                            <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Enamel Polish</div>
                            <h3 className="text-lg font-bold text-slate-900 group-hover:text-brand-600 transition-colors">Laser Teeth Whitening</h3>
                            <p className="text-xs text-slate-500 mt-3 leading-relaxed">
                                Non-invasive gentle photothermal illumination lifting up to 8 shades of deep stains in a single 60-minute relaxing session.
                            </p>
                        </div>
                        <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between text-[11px] font-semibold text-slate-600">
                            <span>Duration: 60 min</span>
                            <span className="text-brand-700 font-bold">From $199</span>
                        </div>
                    </div>

                    {/* Service Card 5 */}
                    <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-premium flex flex-col justify-between hover:border-brand-300 hover:-translate-y-1 transition-all duration-300 group">
                        <div>
                            <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center mb-5 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
                                </svg>
                            </div>
                            <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Gentle Endodontics</div>
                            <h3 className="text-lg font-bold text-slate-900 group-hover:text-brand-600 transition-colors">Pain-Free Root Canal</h3>
                            <p className="text-xs text-slate-500 mt-3 leading-relaxed">
                                Preserve your natural tooth with 3D high-magnification microscope precision and instant tranquilizing anesthesia.
                            </p>
                        </div>
                        <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between text-[11px] font-semibold text-slate-600">
                            <span>Instant Relief</span>
                            <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Ins. Covered</span>
                        </div>
                    </div>
                </div>

                {/* Center CTA Button */}
                <div className="mt-12 text-center">
                    <a className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-bold text-white bg-brand-600 hover:bg-brand-700 shadow-md shadow-brand-600/30 hover:scale-105 transition-all" href="#specialists">
                        <span>Schedule Specialist Evaluation</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    );
}
