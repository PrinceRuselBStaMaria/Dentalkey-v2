import { ArrowRight } from 'lucide-react';

type Treatment = {
    name: string;
    category: string;
    description: string;
    meta: string;
    featured?: boolean;
};

const treatments: Treatment[] = [
    {
        name: 'Porcelain veneers & bonding',
        category: 'Aesthetics',
        description:
            'Hand-layered ceramic laminates designed digitally to correct contour, spacing, and permanent shade.',
        meta: 'Two visits',
    },
    {
        name: 'Orthodontics & clear aligners',
        category: 'Alignment',
        description:
            'Transparent aligners tracked in 3D, so movement is planned visit by visit instead of guessed.',
        meta: 'Free 3D scan',
    },
    {
        name: 'Precision implantology',
        category: 'Restoration',
        description:
            '3D-guided placement that restores full bite strength under a ceramic crown matched to the neighbouring teeth.',
        meta: 'Signature treatment',
        featured: true,
    },
    {
        name: 'Laser whitening',
        category: 'Enamel',
        description:
            'A single 60-minute photothermal session that lifts deep staining without touching enamel structure.',
        meta: '60 minutes',
    },
    {
        name: 'Root canal therapy',
        category: 'Endodontics',
        description:
            'Microscope-guided work under micro-anaesthesia, so the tooth is kept and the visit stays calm.',
        meta: 'Single visit where possible',
    },
];

export default function Services() {
    return (
        <section
            className="scroll-mt-20"
            data-purpose="services-section"
            id="services"
        >
            <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
                <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
                    <h2 className="font-display text-3xl leading-[1.1] font-semibold tracking-[-0.01em] text-brand-950 sm:text-4xl lg:col-span-6 lg:text-5xl">
                        The treatments we actually do
                    </h2>
                    <p className="max-w-md text-base leading-relaxed text-slate-600 lg:col-span-5 lg:col-start-8">
                        Five specialties, one team. Each plan is quoted in
                        writing before treatment begins.
                    </p>
                </div>

                <ul className="mt-14 border-t border-brand-100">
                    {treatments.map((treatment) => (
                        <li key={treatment.name}>
                            <div
                                className={
                                    treatment.featured
                                        ? 'grid gap-4 border-b border-brand-100 bg-brand-950 px-6 py-8 text-white md:grid-cols-12 md:items-start md:gap-8'
                                        : 'grid gap-4 border-b border-brand-100 py-8 md:grid-cols-12 md:items-start md:gap-8'
                                }
                            >
                                <div className="md:col-span-4">
                                    <h3
                                        className={
                                            treatment.featured
                                                ? 'font-display text-xl font-semibold tracking-[-0.01em] text-white'
                                                : 'font-display text-xl font-semibold tracking-[-0.01em] text-brand-950'
                                        }
                                    >
                                        {treatment.name}
                                    </h3>
                                    <p
                                        className={
                                            treatment.featured
                                                ? 'mt-1 text-sm text-cyan-300'
                                                : 'mt-1 text-sm text-slate-600'
                                        }
                                    >
                                        {treatment.category}
                                    </p>
                                </div>
                                <p
                                    className={
                                        treatment.featured
                                            ? 'max-w-[60ch] text-sm leading-relaxed text-brand-100 md:col-span-5'
                                            : 'max-w-[60ch] text-sm leading-relaxed text-slate-600 md:col-span-5'
                                    }
                                >
                                    {treatment.description}
                                </p>
                                <p
                                    className={
                                        treatment.featured
                                            ? 'text-sm font-medium text-cyan-200 md:col-span-3 md:text-right'
                                            : 'text-sm font-medium text-slate-600 md:col-span-3 md:text-right'
                                    }
                                >
                                    {treatment.meta}
                                </p>
                            </div>
                        </li>
                    ))}
                </ul>

                <a
                    className="mt-10 inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-600 px-6 text-sm font-bold text-white transition-colors hover:bg-brand-700"
                    href="#specialists"
                >
                    Book a specialist evaluation
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
            </div>
        </section>
    );
}
