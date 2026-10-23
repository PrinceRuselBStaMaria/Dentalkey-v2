export default function AboutAndStats() {
    return (
        <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" data-purpose="about-section" id="about">
            <div className="glass-navy-card rounded-3xl p-8 sm:p-12 lg:p-16 text-white relative overflow-hidden">
                {/* Subtle background clinic graphic motif */}
                <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="relative z-10 max-w-3xl space-y-5 mb-14">
                    <div className="inline-block text-xs uppercase font-extrabold tracking-widest text-cyan-300 bg-white/10 px-3 py-1 rounded-md">
                        ABOUT US
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white">
                        Unveil excellence. Discover the Celestia Smiles difference.
                    </h2>
                    <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-light">
                        At Celestia Smiles, we believe that your smile deserves more than just care — it deserves celebration. Our board-certified experts offer a spa-like, comforting experience paired with cutting-edge digital and orthodontic treatments.
                    </p>
                </div>
                {/* 4-Column Stat Tiles */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 relative z-10">
                    {/* Stat 1 */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:bg-white/10 transition-colors">
                        <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-2">12+</div>
                        <div className="text-xs sm:text-sm text-cyan-200 font-medium tracking-wide">Years of excellence</div>
                    </div>
                    {/* Stat 2 */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:bg-white/10 transition-colors">
                        <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-2">99%</div>
                        <div className="text-xs sm:text-sm text-cyan-200 font-medium tracking-wide">Patient satisfaction rate</div>
                    </div>
                    {/* Stat 3 */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:bg-white/10 transition-colors">
                        <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-2">4,741 +</div>
                        <div className="text-xs sm:text-sm text-cyan-200 font-medium tracking-wide">Smiles transformed</div>
                    </div>
                    {/* Stat 4 */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:bg-white/10 transition-colors">
                        <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-2">6</div>
                        <div className="text-xs sm:text-sm text-cyan-200 font-medium tracking-wide">Certified specialists</div>
                    </div>
                </div>
            </div>
        </section>
    );
}
