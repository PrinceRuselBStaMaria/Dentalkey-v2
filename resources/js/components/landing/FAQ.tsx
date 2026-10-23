export default function FAQ() {
    return (
        <section className="py-20 bg-slate-50 border-t border-slate-200/70" data-purpose="faq-section">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <span className="text-xs font-bold uppercase tracking-widest text-brand-600">GOT QUESTIONS?</span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-950 mt-2">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-slate-600 mt-2 text-sm">
                        Transparent answers on dental insurance coverage, pain-free sedation, and our office guarantees.
                    </p>
                </div>
                {/* FAQ Items Container */}
                <div className="space-y-4">
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                        <details className="group" open>
                            <summary className="flex justify-between items-center font-bold text-sm text-slate-900 cursor-pointer list-none">
                                <span>Do you accept dental insurance plans?</span>
                                <span className="transition group-open:rotate-180 text-brand-600">▾</span>
                            </summary>
                            <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed">
                                Yes. We work as an out-of-network concierge provider for most major PPO insurances (Delta Dental, MetLife, Cigna, Guardian, Aetna). Our billing team handles all claim submissions for direct reimbursement and provides 100% upfront, transparent fee estimates before starting any procedure.
                            </p>
                        </details>
                    </div>
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                        <details className="group">
                            <summary className="flex justify-between items-center font-bold text-sm text-slate-900 cursor-pointer list-none">
                                <span>How do you guarantee pain-free dental treatments?</span>
                                <span className="transition group-open:rotate-180 text-brand-600">▾</span>
                            </summary>
                            <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed">
                                We combine computerized wand-delivery anesthesia (no needle pinch sensation), nitrous oxide relaxation, and calibrated micro-instruments. You remain relaxed and in complete control with hand-signal stop protocols throughout your visit.
                            </p>
                        </details>
                    </div>
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                        <details className="group">
                            <summary className="flex justify-between items-center font-bold text-sm text-slate-900 cursor-pointer list-none">
                                <span>Can I book emergency or same-day appointments?</span>
                                <span className="transition group-open:rotate-180 text-brand-600">▾</span>
                            </summary>
                            <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed">
                                Yes. We reserve daily priority slots for aesthetic and acute tooth trauma (cracked veneers, acute discomfort, or broken bridges). Call our direct concierge line at +1 (800) 555-CARE for immediate intake.
                            </p>
                        </details>
                    </div>
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                        <details className="group">
                            <summary className="flex justify-between items-center font-bold text-sm text-slate-900 cursor-pointer list-none">
                                <span>What is your cancellation and rescheduling policy?</span>
                                <span className="transition group-open:rotate-180 text-brand-600">▾</span>
                            </summary>
                            <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed">
                                Because we assign our doctors exclusively to one patient per penthouse suite at a time, we respectfully request at least 48 hours notice for schedule adjustments.
                            </p>
                        </details>
                    </div>
                </div>
            </div>
        </section>
    );
}
