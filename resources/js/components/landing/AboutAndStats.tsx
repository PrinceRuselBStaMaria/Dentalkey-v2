import { Award, CalendarCheck, Diamond, ShieldCheck } from 'lucide-react';

type Stat = {
    value: string;
    label: string;
    icon: React.ElementType;
};

const stats: Stat[] = [
    { value: '12+', label: 'Years of excellence', icon: Award },
    { value: '99%', label: 'Patient satisfaction', icon: ShieldCheck },
    { value: '4,741+', label: 'Smiles transformed', icon: Diamond },
    { value: '6', label: 'Certified specialists', icon: CalendarCheck },
];

export default function AboutAndStats() {
    return (
        <section
            className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
            data-purpose="about-section"
            id="about"
        >
            <div className="glass-navy-card relative overflow-hidden rounded-2xl p-8 text-white sm:p-12 lg:p-16">
                {/* Subtle background clinic graphic motif */}
                <div className="pointer-events-none absolute -right-20 -bottom-20 h-96 w-96 rounded-full bg-brand-500/10 blur-3xl"></div>
                <div className="relative z-10 grid gap-6 lg:grid-cols-12 lg:items-end">
                    <h2 className="font-display text-3xl leading-[1.1] font-semibold tracking-[-0.01em] text-white sm:text-4xl lg:col-span-8 lg:text-5xl">
                        Unveil excellence. Discover the{' '}
                        <span className="whitespace-nowrap">
                            Celestia Smiles
                        </span>{' '}
                        difference.
                    </h2>
                    <p className="max-w-md text-base leading-relaxed text-brand-200 lg:col-span-4 lg:col-start-9">
                        At Celestia Smiles, we believe that your smile deserves
                        more than just care — it deserves celebration. Our
                        board-certified experts offer a spa-like, comforting
                        experience paired with cutting-edge digital and
                        orthodontic treatments.
                    </p>
                </div>
                {/* 4-Column Stat Tiles */}
                <div className="relative z-10 mt-12 grid grid-cols-2 gap-x-6 gap-y-8 lg:mt-14 lg:grid-cols-4 lg:gap-8">
                    {stats.map((stat) => {
                        const Icon = stat.icon;
                        return (
                            <div
                                className="border-t border-white/15 pt-5"
                                key={stat.label}
                            >
                                <Icon
                                    aria-hidden="true"
                                    className="h-4 w-4 text-brand-300"
                                />
                                <div className="mt-4 font-display text-4xl font-semibold tracking-[-0.01em] text-white tabular-nums sm:text-5xl">
                                    {stat.value}
                                </div>
                                <div className="mt-2 text-xs font-medium tracking-wide text-brand-200 sm:text-sm">
                                    {stat.label}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
