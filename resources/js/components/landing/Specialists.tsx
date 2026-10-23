export default function Specialists() {
    return (
        <section className="py-20 lg:py-28" data-purpose="specialists-section" id="specialists">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
                    <div>
                        <span className="text-xs font-bold uppercase tracking-widest text-brand-600">MEET OUR CLINICIANS</span>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-950 mt-2">
                            The minds behind your smile
                        </h2>
                        <p className="text-slate-600 mt-2 text-sm max-w-xl">
                            Our team brings together Ivy-league training, empathetic care, and cutting-edge digital dentistry to ensure a soothing journey.
                        </p>
                    </div>
                    <div className="mt-6 md:mt-0">
                        <a className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 hover:text-brand-800" href="#location">
                            <span>View all 8 specialists</span>
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                            </svg>
                        </a>
                    </div>
                </div>
                {/* Clinicians Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Specialist 1: Dr. David Wilson */}
                    <div className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-premium flex flex-col justify-between group hover:shadow-xl transition-all">
                        <div>
                            <div className="relative h-64 overflow-hidden bg-slate-100">
                                <img
                                    alt="Dr. David Wilson, DMD"
                                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvhf3bhyE1Mng4atabN1yBJvpPFsW4Y9WQhvfN1swZF7MD6lsgp2-2-XwYcM8Ks6MnpPpPqdi4k9LuCgeX5RHFSo8MLsxqMgyTkXjgrmzQvQI67x6rZ3usW3jUD3pl2CbsS8HF2_G6VBAGfbMTaiOOMkkNu7q053GXdbtCwJfEBGjCRymCzA69lIR-Wz02C5Qw1elQTwXA0RZ4qsfMKJxvra068gJ92ph8ZJNutuiobg5G8L83lEFw5g"
                                />
                                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-md text-[11px] font-bold text-slate-800 shadow-sm">
                                    Orthodontist &amp; Surgeon
                                </div>
                                <div className="absolute top-3 right-3 bg-brand-900/90 text-cyan-300 backdrop-blur-md px-2 py-0.5 rounded text-[11px] font-bold flex items-center gap-1">
                                    <span>★</span> 4.98
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-lg font-bold text-slate-900">Dr. David Wilson, DMD</h3>
                                <p className="text-xs text-brand-600 font-semibold mb-3">Harvard School of Dental Medicine</p>
                                <p className="text-xs text-slate-500 leading-relaxed">
                                    Specialist in 3D-guided implant restoration and minimally-invasive porcelain veneer smile rejuvenations. Practicing since 2014.
                                </p>
                            </div>
                        </div>
                        <div className="px-6 pb-6 pt-2 border-t border-slate-100 flex items-center justify-between">
                            <span className="text-[11px] text-slate-400">Next Slot: <strong className="text-slate-700">Today, 3:30 PM</strong></span>
                            <a className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-brand-600 text-white hover:bg-brand-700 transition" href="#location">Book Visit</a>
                        </div>
                    </div>

                    {/* Specialist 2: Dr. Sarah Chen */}
                    <div className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-premium flex flex-col justify-between group hover:shadow-xl transition-all">
                        <div>
                            <div className="relative h-64 overflow-hidden bg-slate-100">
                                <img
                                    alt="Dr. Sarah Chen, DDS"
                                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOl4K-GlKN14qVn1fkKoZzynJw8picfKn2czleTzzqhsdZBoAPeqsHNkOUrrVXKCar18zs1fLDIckTQ-5t6ExvzSTrjYDWTkJfhqXGQ2Z_X4m4xyzqjN1elz7d1A8KfGSnRGnTmIoX15E-zlIbgDupu19GlStKyfEa43s6YHerkH4VT9qazAeK3KS-iCNYgEYmADqRMZc6VHVbSdmxvnDpLRg0yax31qa09IFO-yPKBAbOJ_tvEG2Fpg"
                                />
                                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-md text-[11px] font-bold text-slate-800 shadow-sm">
                                    Clear Aligner Lead
                                </div>
                                <div className="absolute top-3 right-3 bg-brand-900/90 text-cyan-300 backdrop-blur-md px-2 py-0.5 rounded text-[11px] font-bold flex items-center gap-1">
                                    <span>★</span> 4.99
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-lg font-bold text-slate-900">Dr. Sarah Chen, DDS</h3>
                                <p className="text-xs text-brand-600 font-semibold mb-3">Columbia University College of Dentistry</p>
                                <p className="text-xs text-slate-500 leading-relaxed">
                                    Over 11+ years guiding children and adults to balanced, symmetrical smiles using predictive aligner mechanics.
                                </p>
                            </div>
                        </div>
                        <div className="px-6 pb-6 pt-2 border-t border-slate-100 flex items-center justify-between">
                            <span className="text-[11px] text-slate-400">Next Slot: <strong className="text-slate-700">Tomorrow, 10:00 AM</strong></span>
                            <a className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-brand-600 text-white hover:bg-brand-700 transition" href="#location">Book Visit</a>
                        </div>
                    </div>

                    {/* Specialist 3: Dr. Elena Rostova */}
                    <div className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-premium flex flex-col justify-between group hover:shadow-xl transition-all">
                        <div>
                            <div className="relative h-64 overflow-hidden bg-slate-100">
                                <img
                                    alt="Dr. Elena Rostova, DDS"
                                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDesVHnifQVzp4sef68IOxuULiXbZb69vJNkQX0w9juhR5kIrxxkcZUMx6KUUNHsJTLrMi_LDcBi1D_Fr6g-uDKFgk4XnQmG5XvbJB92pOI1PWwU0unxVWsYvbk3fUYsnyQiiss73cIMGYTr7zOxt0Ip1QF2rtgds1bBarq8SRU09nYgdd_0ACH_jRO6APAYp5ifxhG3UmtrWVB_XKtuoQ1ILRcYJZFPbdozQ0kqZ7O6Ican_NsoGyaMw"
                                />
                                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-md text-[11px] font-bold text-slate-800 shadow-sm">
                                    Endodontist &amp; Microsurgeon
                                </div>
                                <div className="absolute top-3 right-3 bg-brand-900/90 text-cyan-300 backdrop-blur-md px-2 py-0.5 rounded text-[11px] font-bold flex items-center gap-1">
                                    <span>★</span> 4.97
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-lg font-bold text-slate-900">Dr. Elena Rostova, DDS, MS</h3>
                                <p className="text-xs text-brand-600 font-semibold mb-3">UCSF Dental Microsurgery Fellow</p>
                                <p className="text-xs text-slate-500 leading-relaxed">
                                    Pioneer in gentle ultrasonic root preservation and single-visit restorations with over 6,000 successful pain-free procedures.
                                </p>
                            </div>
                        </div>
                        <div className="px-6 pb-6 pt-2 border-t border-slate-100 flex items-center justify-between">
                            <span className="text-[11px] text-slate-400">Next Slot: <strong className="text-slate-700">Thursday, 1:15 PM</strong></span>
                            <a className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-brand-600 text-white hover:bg-brand-700 transition" href="#location">Book Visit</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
