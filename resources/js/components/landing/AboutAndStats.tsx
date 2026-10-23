import { ArrowRight, Check } from 'lucide-react';

const visitIncludes = [
    'A private suite and a single clinician for the whole visit',
    'Digital 3D scan, no putty impressions',
    'A written treatment plan with costs before anything starts',
];

export default function AboutAndStats() {
    return (
        <section
            className="scroll-mt-20 border-b border-brand-100"
            data-purpose="about-section"
            id="about"
        >
            <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
                <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
                    <div className="lg:col-span-7">
                        <h2 className="max-w-2xl font-display text-3xl leading-[1.1] font-semibold tracking-[-0.01em] text-brand-950 sm:text-4xl lg:text-5xl">
                            Dental care that treats the visit as part of the
                            treatment.
                        </h2>
                        <div className="mt-6 max-w-[65ch] space-y-4 text-base leading-relaxed text-slate-600">
                            <p>
                                Celestia Smiles is a board-certified orthodontic
                                and aesthetic studio in Manhattan. We work on
                                one patient at a time, in suites built for quiet
                                rather than turnover.
                            </p>
                            <p>
                                Every plan starts with a scan you can see, a
                                clinician who explains the trade-offs, and a
                                cost sheet you keep. No clipboards, no upsell,
                                no waiting room.
                            </p>
                        </div>
                        <a
                            className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-brand-700 underline decoration-brand-300 decoration-1 underline-offset-4 transition-colors hover:text-brand-900"
                            href="#services"
                        >
                            See what we treat
                            <ArrowRight
                                aria-hidden="true"
                                className="h-4 w-4"
                            />
                        </a>
                    </div>

                    <div className="lg:col-span-4 lg:col-start-9">
                        <h3 className="text-sm font-semibold text-brand-950">
                            Every visit includes
                        </h3>
                        <ul className="mt-4 divide-y divide-brand-100 border-y border-brand-100">
                            {visitIncludes.map((item) => (
                                <li
                                    className="flex items-start gap-3 py-4 text-sm leading-relaxed text-slate-600"
                                    key={item}
                                >
                                    <Check
                                        aria-hidden="true"
                                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                                    />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
