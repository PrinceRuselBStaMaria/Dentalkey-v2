export default function Testimonials() {
    return (
        <section className="py-20 lg:py-28" data-purpose="testimonials-section" id="testimonials">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-xl mx-auto mb-16">
                    <span className="text-xs font-bold uppercase tracking-widest text-brand-600">REAL STORIES, REAL SMILES</span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-950 mt-2">
                        Witness the transformation
                    </h2>
                    <p className="text-slate-600 mt-2 text-sm">
                        Nothing speaks louder than the words and radiating smiles of patients who once dreaded the dental chair.
                    </p>
                </div>
                {/* Featured Case: Christina's Transformation */}
                <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-premium mb-12">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                        <div className="lg:col-span-5 space-y-4">
                            <span className="text-[11px] font-bold text-brand-600 uppercase tracking-widest bg-brand-50 px-2.5 py-1 rounded-md">
                                Aesthetic Dentistry Case #1042
                            </span>
                            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-snug">
                                Christina’s smile, completely transformed
                            </h3>
                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                “Christina felt self-conscious about gaps and uneven enamel edges. She wanted a natural, luminous radiance that still felt authentically like her own — just more confident and balanced.”
                            </p>
                            <div className="space-y-1.5 pt-2">
                                <div className="text-xs font-bold text-slate-800">WHAT WE PERFORMED:</div>
                                <ul className="text-xs text-slate-500 space-y-1">
                                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-brand-500" /> Digital smile design with 3D virtual simulation</li>
                                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-brand-500" /> Zero-drilling micro enamel smoothing</li>
                                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-brand-500" /> Placement of 8 bespoke ultra-thin porcelain veneers</li>
                                </ul>
                            </div>
                            <div className="pt-4 text-xs text-slate-400">
                                Timeframe: <span className="font-bold text-slate-700">2 Visits</span> • Lead: <span className="font-bold text-slate-700">Dr. David Wilson</span>
                            </div>
                        </div>
                        {/* Before & After Comparison Showcase */}
                        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {/* Before / After Smile Split */}
                            <div className="relative rounded-2xl overflow-hidden shadow-md bg-slate-100 group">
                                <img
                                    alt="Before and after dental veneer alignment"
                                    className="w-full h-64 object-cover"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHBijgE-j3EfBmltYEh-VQdKpHb-tRceZITeEEmq0dR1TaLRjknFCYh-CO-tWQKdrxi9eiux2Ie20XG2siMunmQWIZVOt0d9JdBd93SBwUDthrSTz1inYeFV9839IHgHfL2ywVozP-Ia9XimblbBBefAClvY8phxli_bbdqczLbOKWvt1ifY6LK_Opqpxdzga66rEJOAgQckCziVZx4F2WSPNDvA8etaIlQeA5-arU7__djHVa0b8nzw"
                                />
                                <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded">
                                    BEFORE
                                </div>
                                <div className="absolute top-3 right-3 bg-brand-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                                    AFTER
                                </div>
                                <div className="absolute inset-y-0 left-1/2 w-0.5 bg-white/80 shadow-md" />
                                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white/90 text-[10px] font-bold px-2 py-0.5 rounded-full text-slate-800 shadow">
                                    Interactive Result
                                </div>
                            </div>
                            {/* Portrait After Transformation */}
                            <div className="relative rounded-2xl overflow-hidden shadow-md bg-slate-100">
                                <img
                                    alt="Smiling happy patient Christina"
                                    className="w-full h-64 object-cover object-top"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDN4o8ftH6BIr6TtJ7jrpuSxac1oVbIBRNkTLft3PvRYDckODHCx1Q42conZCUugeZ0E3JV2Qrv9Vqv9oJ42m7uW79NRA9h9XQQCXeRKY4tmFK83qNmdYqlwcl3AMJHddVMioNH9iW7o0uU0ixxKRXTv1Upgsoyc45Olx9hczDWCwb2tU_UtoP5ySnc9zZG7vyk_r03cK40RLDNuDz8-KM5IFt968IU6PEZg1FG7iO92BUJ484ZrHipjA"
                                />
                                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-4 text-white">
                                    <p className="text-xs font-medium italic">“I finally smile without covering my mouth. It changed my life.”</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* 3 Patient Testimonial Quote Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-3">
                        <div className="flex text-amber-400 text-sm">★★★★★</div>
                        <p className="text-xs text-slate-600 leading-relaxed italic">
                            “I avoided the dentist for 7 years out of sheer dread. Dr. Chen and the Celestia team completely rewrote that trauma. No lectures, zero pain during deep laser cleaning, and Netflix with noise-canceling headphones!”
                        </p>
                        <div className="pt-3 border-t border-slate-100 flex items-center gap-2.5">
                            <div className="w-7 h-7 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-bold text-xs">KL</div>
                            <div>
                                <div className="text-xs font-bold text-slate-900">Kendra Lawson</div>
                                <div className="text-[10px] text-emerald-600 font-semibold">Verified Patient • Invisalign</div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-3">
                        <div className="flex text-amber-400 text-sm">★★★★★</div>
                        <p className="text-xs text-slate-600 leading-relaxed italic">
                            “Booking was unbelievably easy. I cracked a front molar on Sunday night, saw Dr. Wilson Monday morning, and had chipped teeth restored under 45 minutes with perfect shade color matching.”
                        </p>
                        <div className="pt-3 border-t border-slate-100 flex items-center gap-2.5">
                            <div className="w-7 h-7 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-bold text-xs">DM</div>
                            <div>
                                <div className="text-xs font-bold text-slate-900">David Miller</div>
                                <div className="text-[10px] text-emerald-600 font-semibold">Verified Patient • Cosmetic Bonding</div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-3">
                        <div className="flex text-amber-400 text-sm">★★★★★</div>
                        <p className="text-xs text-slate-600 leading-relaxed italic">
                            “Their clinic feels like an upscale boutique spa rather than a medical office. Zero waiting room delays. The root canal was 100% pain-free — I genuinely almost fell asleep in the chair!”
                        </p>
                        <div className="pt-3 border-t border-slate-100 flex items-center gap-2.5">
                            <div className="w-7 h-7 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-bold text-xs">AR</div>
                            <div>
                                <div className="text-xs font-bold text-slate-900">Alisha Ramos</div>
                                <div className="text-[10px] text-emerald-600 font-semibold">Verified Patient • Endodontics</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
