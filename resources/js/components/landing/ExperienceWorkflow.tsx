const steps = [
    {
        title: 'Book the scan',
        description:
            'Choose a clinician and a time online. The form takes about a minute, and you get the estimate before you confirm.',
    },
    {
        title: 'See the plan',
        description:
            'Your 3D scan is reviewed with you on screen. You leave with a written plan, the timeline, and the full cost.',
    },
    {
        title: 'Start treatment',
        description:
            'One clinician, one suite, for every visit. Aftercare is a direct line to the person who did the work.',
    },
];

export default function ExperienceWorkflow() {
    return (
        <section
            className="border-y border-brand-100 bg-white"
            data-purpose="workflow-section"
        >
            <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
                <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
                    <h2 className="font-display text-3xl leading-[1.1] font-semibold tracking-[-0.01em] text-brand-950 sm:text-4xl lg:col-span-6 lg:text-5xl">
                        Three steps, no paperwork
                    </h2>
                    <p className="max-w-md text-base leading-relaxed text-slate-600 lg:col-span-5 lg:col-start-8">
                        Nothing about booking should feel like a dental office.
                        This part takes ten minutes of your time.
                    </p>
                </div>

                <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
                    {steps.map((step, index) => (
                        <li
                            className="border-t border-brand-200 pt-6"
                            key={step.title}
                        >
                            <span className="text-sm font-semibold text-brand-700 tabular-nums">
                                0{index + 1}
                            </span>
                            <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.01em] text-brand-950">
                                {step.title}
                            </h3>
                            <p className="mt-3 max-w-[42ch] text-sm leading-relaxed text-slate-600">
                                {step.description}
                            </p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
