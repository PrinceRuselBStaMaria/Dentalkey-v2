import { Link } from '@inertiajs/react';

export default function LocationMap() {
    return (
        <section className="py-20 lg:py-24" data-purpose="location-map-section" id="location">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-brand-950 text-white rounded-3xl overflow-hidden shadow-2xl border border-brand-800 grid grid-cols-1 lg:grid-cols-12">
                    {/* Location Info Column */}
                    <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between space-y-8">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/10 text-cyan-300 text-xs font-bold mb-4">
                                <span className="w-2 h-2 rounded-full bg-cyan-400" /> Flagship Aesthetic Penthouse
                            </div>
                            <h2 className="text-3xl font-extrabold text-white tracking-tight">Celestia Smiles Studio</h2>
                            <p className="text-slate-300 text-xs sm:text-sm mt-3 leading-relaxed">
                                Equipped with underground valet validation parking, fully ADA-accessible facilities, private treatment suites, and a calming rooftop garden lounge.
                            </p>
                            <div className="mt-8 space-y-4 text-xs">
                                <div className="flex items-start gap-3">
                                    <div className="w-7 h-7 rounded-lg bg-white/10 text-cyan-300 flex items-center justify-center shrink-0 mt-0.5">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                                        </svg>
                                    </div>
                                    <div>
                                        <strong className="text-white block">Physical Address</strong>
                                        <span className="text-slate-300">450 Avenue of the Americas, Penthouse Suite 700<br />New York, NY 10011</span>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="w-7 h-7 rounded-lg bg-white/10 text-cyan-300 flex items-center justify-center shrink-0 mt-0.5">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                                        </svg>
                                    </div>
                                    <div>
                                        <strong className="text-white block">Opening Hours</strong>
                                        <span className="text-slate-300">
                                            Monday - Friday: 8:00 AM - 7:00 PM<br />
                                            Saturday: 9:00 AM - 4:00 PM<br />
                                            <em className="text-cyan-300 not-italic">Sunday: Reserved for VIP surgical appointments</em>
                                        </span>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="w-7 h-7 rounded-lg bg-white/10 text-cyan-300 flex items-center justify-center shrink-0 mt-0.5">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                                        </svg>
                                    </div>
                                    <div>
                                        <strong className="text-white block">VIP Direct Concierge</strong>
                                        <span className="text-cyan-200">+1 (800) 555-CARE • hello@celestiasmiles.com</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <Link
                                href="/login"
                                className="inline-block w-full text-center py-3.5 px-6 rounded-xl font-bold text-xs uppercase tracking-wider text-brand-950 bg-gradient-to-r from-cyan-300 via-sky-300 to-brand-300 hover:brightness-110 shadow-lg transition"
                            >
                                Reserve VIP Suite Visit
                            </Link>
                        </div>
                    </div>
                    {/* Stylized Architectural Map Container */}
                    <div className="lg:col-span-7 bg-slate-900 relative min-h-[380px] flex items-center justify-center overflow-hidden border-t lg:border-t-0 lg:border-l border-white/10">
                        {/* Simulated Stylized Dark Map Grid */}
                        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:20px_20px]" />
                        <svg className="absolute inset-0 w-full h-full text-slate-800" xmlns="http://www.w3.org/2000/svg">
                            {/* Simulated NYC Manhattan Street Grid Lines */}
                            <line stroke="#1e293b" strokeWidth="2" x1="0" x2="100%" y1="20%" y2="20%" />
                            <line stroke="#1e293b" strokeWidth="2" x1="0" x2="100%" y1="40%" y2="40%" />
                            <line stroke="#334155" strokeWidth="3" x1="0" x2="100%" y1="60%" y2="60%" />
                            <line stroke="#1e293b" strokeWidth="2" x1="0" x2="100%" y1="80%" y2="80%" />
                            <line stroke="#1e293b" strokeWidth="2" x1="25%" x2="25%" y1="0" y2="100%" />
                            <line stroke="#334155" strokeWidth="3" x1="50%" x2="50%" y1="0" y2="100%" />
                            <line stroke="#1e293b" strokeWidth="2" x1="75%" x2="75%" y1="0" y2="100%" />
                        </svg>
                        {/* Location Marker Pin */}
                        <div className="relative z-10 flex flex-col items-center">
                            <div className="flex items-center gap-2 bg-brand-900/95 border border-cyan-400 text-white px-4 py-2 rounded-xl shadow-2xl backdrop-blur-md animate-bounce">
                                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                                <span className="text-xs font-bold">Celestia Smiles Studio</span>
                                <span className="text-[10px] text-cyan-200 border-l border-white/20 pl-2">Free 2-Hour Garage Valet Available</span>
                            </div>
                            <div className="w-3 h-3 bg-cyan-400 rotate-45 -mt-1.5 shadow-md" />
                            <div className="w-8 h-2 bg-black/50 rounded-full blur-[2px] mt-2" />
                        </div>
                        {/* Compass Motif */}
                        <div className="absolute bottom-4 right-4 text-slate-500 font-mono text-[10px] tracking-widest flex items-center gap-1">
                            <span>LAT 40.7381° N</span> • <span>LONG 73.9984° W</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
