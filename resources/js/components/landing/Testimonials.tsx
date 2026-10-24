const stories = [
    {
        quote: '“I avoided the dentist for seven years. Nobody lectured me about it. We just looked at the scan and started.”',
        name: 'Kendra Lawson',
        treatment: 'Clear aligners',
    },
    {
        quote: '“I cracked a molar on a Sunday night and was in a chair on Monday morning. The shade match is invisible.”',
        name: 'David Miller',
        treatment: 'Bonding',
    },
    {
        quote: '“It feels calm and personal, not like a clinic. No waiting room, no queue, and the root canal genuinely did not hurt.”',
        name: 'Alisha Ramos',
        treatment: 'Endodontics',
    },
];

export default function Testimonials() {
    return (
        <section
            className="scroll-mt-20 border-y border-brand-100 bg-white"
            data-purpose="testimonials-section"
            id="testimonials"
        >
            <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
                <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
                    <h2 className="font-display text-3xl leading-[1.1] font-semibold tracking-[-0.01em] text-brand-950 sm:text-4xl lg:col-span-6 lg:text-5xl">
                        What patients say afterwards
                    </h2>
                    <p className="max-w-md text-base leading-relaxed text-slate-600 lg:col-span-5 lg:col-start-7">
                        Illustrative patient stories. Ask us for current
                        references before you book.
                    </p>
                </div>

                <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:gap-8">
                    <figure className="lg:col-span-5">
                        <div className="overflow-hidden rounded-xl bg-brand-100">
                            <img
                                alt="Illustrative photograph of a patient's restored front teeth"
                                className="aspect-[512/279] w-full object-cover"
                                decoding="async"
                                height={800}
                                loading="lazy"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHBijgE-j3EfBmltYEh-VQdKpHb-tRceZITeEEmq0dR1TaLRjknFCYh-CO-tWQKdrxi9eiux2Ie20XG2siMunmQWIZVOt0d9JdBd93SBwUDthrSTz1inYeFV9839IHgHfL2ywVozP-Ia9XimblbBBefAClvY8phxli_bbdqczLbOKWvt1ifY6LK_Opqpxdzga66rEJOAgQckCziVZx4F2WSPNDvA8etaIlQeA5-arU7__djHVa0b8nzw"
                                width={800}
                            />
                        </div>
                        <figcaption className="mt-4 max-w-[60ch] text-sm leading-relaxed text-slate-600">
                            Case 1042, before and after: eight ultra-thin
                            veneers and micro enamel smoothing across two
                            visits.
                        </figcaption>
                    </figure>

                    <div className="lg:col-span-6 lg:col-start-7">
                        <ul className="divide-y divide-brand-100 border-y border-brand-100">
                            {stories.map((story) => (
                                <li className="py-6" key={story.name}>
                                    <blockquote className="max-w-[58ch] text-base leading-relaxed text-brand-950">
                                        {story.quote}
                                    </blockquote>
                                    <p className="mt-3 text-sm text-slate-600">
                                        <span className="font-semibold text-brand-950">
                                            {story.name}
                                        </span>{' '}
                                        · {story.treatment}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
