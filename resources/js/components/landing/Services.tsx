import {
    ArrowUpRight,
    Smile,
    Sparkles,
    Stethoscope,
    Wand2,
    Wind,
} from 'lucide-react';

type Treatment = {
    name: string;
    category: string;
    description: string;
    meta: string;
    icon: React.ElementType;
    featured?: boolean;
};

const treatments: Treatment[] = [
    {
        name: 'Porcelain veneers & bonding',
        category: 'Aesthetics',
        description:
            'Hand-layered ceramic laminates mapped to your bite before they are ever placed, so shade and contour match from the first fitting.',
        meta: 'Two visits',
        icon: Sparkles,
    },
    {
        name: 'Clear aligner therapy',
        category: 'Alignment',
        description:
            'Invisible trays engineered in-house with 3D movement tracking, keeping your daily routine uninterrupted while your smile shifts.',
        meta: 'Scan included',
        icon: Smile,
    },
    {
        name: 'Precision implantology',
        category: 'Restoration',
        description:
            'Guided 3D surgery anchored to your exact bone anatomy, restoring full bite strength with a crown no one will clock as a crown.',
        meta: 'Signature experience',
        icon: Stethoscope,
        featured: true,
    },
    {
        name: 'Laser teeth whitening',
        category: 'Enamel polish',
        description:
            'Photothermal light lifts years of deep staining in a single one-hour session, zero downtime, zero sensitivity hangover.',
        meta: '60 min · One session',
        icon: Wand2,
    },
    {
        name: 'Gentle endodontics',
        category: 'Root canals',
        description:
            'Microscope-guided treatment under micro-anaesthesia keeps the natural tooth intact and the entire procedure painless.',
        meta: 'Insurance friendly',
        icon: Wind,
    },
];

export default function Services() {
    return (
        <section
            className="mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
            data-purpose="services-section"
            id="services"
        >
            <div className="mx-auto mb-14 max-w-3xl text-center">
                <span className="text-xs font-bold tracking-widest text-brand-600 uppercase">
                    WHAT WE DO
                </span>
                <h2 className="mt-3 font-display text-3xl leading-tight font-semibold tracking-tight text-brand-950 sm:text-4xl lg:text-5xl">
                    Expert care for every smile
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                    A full spectrum of treatments, each built around your
                    natural features, budget, and lifestyle.
                </p>
            </div>

            {/* 5-Card Service Showcase with Editorial Balance */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:grid-cols-5">
                {treatments.map((treatment) => {
                    const Icon = treatment.icon;
                    return (
                        <div
                            key={treatment.name}
                            className={
                                treatment.featured
                                    ? 'group relative flex flex-col justify-between rounded-2xl bg-brand-950 p-6 text-white shadow-xl ring-2 ring-cyan-400/40 transition-all duration-300 hover:-translate-y-1'
                                    : 'group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-premium transition-all duration-300 hover:-translate-y-1 hover:border-brand-300'
                            }
                        >
                            {treatment.featured && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-cyan-400 px-3 py-0.5 text-xs font-extrabold tracking-widest text-brand-950 uppercase shadow-md">
                                    Signature
                                </div>
                            )}
                            <div>
                                <div
                                    className={
                                        treatment.featured
                                            ? 'mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-cyan-300 transition-colors group-hover:bg-cyan-400 group-hover:text-brand-950'
                                            : 'mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white'
                                    }
                                >
                                    <Icon
                                        className="h-6 w-6"
                                        aria-hidden="true"
                                    />
                                </div>
                                <div
                                    className={
                                        treatment.featured
                                            ? 'mb-1 text-xs font-bold tracking-wider text-cyan-300 uppercase'
                                            : 'mb-1 text-xs font-bold tracking-wider text-slate-600 uppercase'
                                    }
                                >
                                    {treatment.category}
                                </div>
                                <h3
                                    className={
                                        treatment.featured
                                            ? 'font-display text-lg font-semibold text-white'
                                            : 'font-display text-lg font-semibold text-slate-900 transition-colors group-hover:text-brand-600'
                                    }
                                >
                                    {treatment.name}
                                </h3>
                                <p
                                    className={
                                        treatment.featured
                                            ? 'mt-3 max-w-[38ch] text-xs leading-relaxed text-slate-200'
                                            : 'mt-3 text-xs leading-relaxed text-slate-600'
                                    }
                                >
                                    {treatment.description}
                                </p>
                            </div>
                            <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-6 text-xs font-semibold text-slate-600">
                                <span
                                    className={
                                        treatment.featured
                                            ? 'text-cyan-200'
                                            : ''
                                    }
                                >
                                    {treatment.meta}
                                </span>
                                {treatment.featured ? (
                                    <span className="font-bold text-white underline decoration-cyan-400 underline-offset-4">
                                        Book consult
                                    </span>
                                ) : (
                                    <span className="rounded-full bg-brand-50 px-2 py-0.5 text-brand-700">
                                        {treatment.meta === 'Scan included'
                                            ? 'Flexible'
                                            : 'Custom plan'}
                                    </span>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Center CTA Button */}
            <div className="mt-12 text-center">
                <a
                    className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-600 px-8 py-3.5 text-sm font-bold text-white shadow-md shadow-brand-600/30 transition-all hover:scale-105 hover:bg-brand-700"
                    href="#specialists"
                >
                    <span>Schedule a specialist evaluation</span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
            </div>
        </section>
    );
}
