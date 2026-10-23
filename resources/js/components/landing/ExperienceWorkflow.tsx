export default function ExperienceWorkflow() {
    return (
        <section className="py-20 bg-gradient-to-b from-white to-brand-50/40 border-y border-brand-100/50" data-purpose="workflow-section">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="text-xs font-bold uppercase tracking-widest text-brand-600">THE SEAMLESS EXPERIENCE</span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-950 mt-2">
                        How simple luxury dental care should be
                    </h2>
                    <p className="text-slate-600 mt-3 text-sm">
                        No endless phone menus, paperwork clipboards, or sterile dread. Reserve your penthouse chair in 3 easy steps.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Step 1 */}
                    <div className="bg-white p-8 rounded-2xl border border-brand-100 shadow-sm relative">
                        <span className="inline-block px-3 py-1 rounded-lg bg-brand-50 text-brand-700 font-extrabold text-sm mb-4">01</span>
                        <h3 className="text-lg font-bold text-slate-900 mb-2">Digital Consultation &amp; Booking</h3>
                        <p className="text-xs text-slate-500 leading-relaxed">
                            Create your patient profile under 60 seconds online. Select your preferred doctor, time slot, and transparent self-pay or insurance estimate.
                        </p>
                        <div className="mt-6 flex items-center text-xs font-semibold text-brand-600 gap-1.5">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                            </svg>
                            <span>Takes under 1 minute</span>
                        </div>
                    </div>

                    {/* Step 2 */}
                    <div className="bg-white p-8 rounded-2xl border border-brand-100 shadow-sm relative">
                        <span className="inline-block px-3 py-1 rounded-lg bg-brand-50 text-brand-700 font-extrabold text-sm mb-4">02</span>
                        <h3 className="text-lg font-bold text-slate-900 mb-2">Relax in Spa-Level Comfort</h3>
                        <p className="text-xs text-slate-500 leading-relaxed">
                            Step into our aromatherapy lounge. Enjoy ceiling entertainment displays, noise-cancelling headphones, and completely gentle, needle-free micro-numbing.
                        </p>
                        <div className="mt-6 flex items-center text-xs font-semibold text-brand-600 gap-1.5">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                            </svg>
                            <span>Zero clinic anxiety guarantee</span>
                        </div>
                    </div>

                    {/* Step 3 */}
                    <div className="bg-white p-8 rounded-2xl border border-brand-100 shadow-sm relative">
                        <span className="inline-block px-3 py-1 rounded-lg bg-brand-50 text-brand-700 font-extrabold text-sm mb-4">03</span>
                        <h3 className="text-lg font-bold text-slate-900 mb-2">Walk Out Radiating Confidence</h3>
                        <p className="text-xs text-slate-500 leading-relaxed">
                            Instant digital review of your 3D before-and-after scans. Receive direct WhatsApp/SMS access to your personal clinical concierge and aftercare kit.
                        </p>
                        <div className="mt-6 flex items-center text-xs font-semibold text-brand-600 gap-1.5">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                            </svg>
                            <span>Direct 24/7 doctor follow-up</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
