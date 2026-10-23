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
            className="mx-auto max-w-7xl scroll-mt-20 px-4 py-12 sm:px-6 lg:px-8"
            data-purpose="about-section"
            id="about"
        >
            <div className="glass-navy-card relative overflow-hidden rounded-3xl p-8 text-white sm:p-12 lg:p-16">
                {/* Subtle background clinic graphic motif */}
                <div className="pointer-events-none absolute -right-20 -bottom-20 h-96 w-96 rounded-full bg-brand-500/10 blur-3xl"></div>
                <div className="relative z-10 mb-14 max-w-3xl space-y-5">
                    <div className="inline-block rounded-md bg-white/10 px-3 py-1 text-xs font-extrabold tracking-widest text-cyan-300 uppercase">
                        ABOUT US
                    </div>
                    <h2 className="font-display text-3xl leading-tight font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                        Unveil excellence. Discover the Celestia Smiles
                        difference.
                    </h2>
                    <p className="max-w-[62ch] text-base leading-relaxed text-brand-200 sm:text-lg">
                        At Celestia Smiles, we believe that your smile deserves
                        more than just care — it deserves celebration. Our
                        board-certified experts offer a spa-like, comforting
                        experience paired with cutting-edge digital and
                        orthodontic treatments.
                    </p>
                </div>
                {/* 4-Column Stat Tiles */}
                <div className="relative z-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
                    {stats.map((stat) => {
                        const Icon = stat.icon;
                        return (
                            <div
                                className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors hover:bg-white/10"
                                key={stat.label}
                            >
                                <Icon
                                    aria-hidden="true"
                                    className="mb-4 h-5 w-5 text-cyan-300"
                                />
                                <div className="mb-2 text-3xl font-black tracking-tight text-white tabular-nums sm:text-4xl lg:text-5xl">
                                    {stat.value}
                                </div>
                                <div className="text-xs font-medium tracking-wide text-brand-200 sm:text-sm">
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
