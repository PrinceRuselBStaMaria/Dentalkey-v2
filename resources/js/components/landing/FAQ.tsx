import { ChevronDown } from 'lucide-react';

const questions = [
    {
        question: 'Do you accept dental insurance?',
        answer: 'We work as an out-of-network concierge provider for most major PPO plans. Our billing team files claims for you and gives you a written estimate before any treatment starts.',
    },
    {
        question: 'How do you keep treatment comfortable?',
        answer: 'Computerised wand anaesthesia, nitrous oxide where it helps, and calibrated micro-instruments. You keep a hand-signal stop protocol for the whole visit.',
    },
    {
        question: 'Can I book a same-day appointment?',
        answer: 'Yes. We reserve daily slots for cracked veneers, broken bridges, and acute pain. Call the concierge line and you will speak to someone on the clinical team.',
    },
    {
        question: 'What is your cancellation policy?',
        answer: 'Each clinician sees one patient per suite at a time, so we ask for 48 hours notice to move an appointment. Late cancellations are charged at half the visit fee.',
    },
];

export default function FAQ() {
    return (
        <section
            className="scroll-mt-20 bg-azure-surface"
            data-purpose="faq-section"
            id="faq"
        >
            <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
                <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
                    <h2 className="font-display text-3xl leading-[1.1] font-semibold tracking-[-0.01em] text-brand-950 sm:text-4xl lg:col-span-7">
                        Questions we get before booking
                    </h2>
                    <p className="max-w-sm text-base leading-relaxed text-slate-600 lg:col-span-5">
                        If yours is not here, the concierge line answers during
                        opening hours.
                    </p>
                </div>

                <div className="mt-12 border-t border-brand-200">
                    {questions.map((item, index) => (
                        <details
                            className="group border-b border-brand-200"
                            key={item.question}
                            open={index === 0}
                        >
                            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-base font-semibold text-brand-950 transition-colors hover:text-brand-700 [&::-webkit-details-marker]:hidden">
                                {item.question}
                                <ChevronDown
                                    aria-hidden="true"
                                    className="h-5 w-5 shrink-0 text-brand-600 transition-transform duration-200 group-open:rotate-180"
                                />
                            </summary>
                            <p className="max-w-[65ch] pb-5 text-sm leading-relaxed text-slate-600">
                                {item.answer}
                            </p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}
