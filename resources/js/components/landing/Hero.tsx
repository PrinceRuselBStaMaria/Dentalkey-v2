import { Link } from '@inertiajs/react';
import { CalendarDays } from 'lucide-react';

function ToothGlyph({
    idPrefix,
    className,
}: {
    idPrefix: string;
    className?: string;
}) {
    const glass = `${idPrefix}-glass`;
    const deep = `${idPrefix}-deep`;
    const glow = `${idPrefix}-glow`;
    const blur7 = `${idPrefix}-blur7`;
    const blur12 = `${idPrefix}-blur12`;
    const blur16 = `${idPrefix}-blur16`;
    const soft = `${idPrefix}-soft`;
    const shadow = `${idPrefix}-shadow`;
    const clip = `${idPrefix}-clip`;

    return (
        <svg
            viewBox="0 0 240 290"
            fill="none"
            aria-hidden="true"
            className={className}
        >
            <defs>
                <linearGradient id={glass} x1="0.15" y1="0" x2="0.45" y2="1">
                    <stop offset="0" stopColor="#f4fcff" stopOpacity="0.97" />
                    <stop
                        offset="0.22"
                        stopColor="#c9e9fc"
                        stopOpacity="0.96"
                    />
                    <stop
                        offset="0.45"
                        stopColor="#8fc9f7"
                        stopOpacity="0.93"
                    />
                    <stop
                        offset="0.68"
                        stopColor="#5ba6ee"
                        stopOpacity="0.92"
                    />
                    <stop offset="0.86" stopColor="#3a86dc" stopOpacity="0.9" />
                    <stop offset="1" stopColor="#2e74cc" stopOpacity="0.88" />
                </linearGradient>
                <linearGradient id={deep} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#2f7cd4" stopOpacity="0" />
                    <stop
                        offset="0.65"
                        stopColor="#1d5cb8"
                        stopOpacity="0.35"
                    />
                    <stop offset="1" stopColor="#14509f" stopOpacity="0.6" />
                </linearGradient>
                <radialGradient id={glow} cx="0.45" cy="0.38" r="0.6">
                    <stop offset="0" stopColor="#c8f0ff" stopOpacity="0.9" />
                    <stop
                        offset="0.55"
                        stopColor="#5db6f5"
                        stopOpacity="0.35"
                    />
                    <stop offset="1" stopColor="#2f7cd4" stopOpacity="0" />
                </radialGradient>
                <filter id={blur7} x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="7" />
                </filter>
                <filter
                    id={blur12}
                    x="-60%"
                    y="-60%"
                    width="220%"
                    height="220%"
                >
                    <feGaussianBlur stdDeviation="12" />
                </filter>
                <filter
                    id={blur16}
                    x="-60%"
                    y="-60%"
                    width="220%"
                    height="220%"
                >
                    <feGaussianBlur stdDeviation="16" />
                </filter>
                <filter id={soft} x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="2" />
                </filter>
                <filter
                    id={shadow}
                    x="-50%"
                    y="-50%"
                    width="200%"
                    height="200%"
                >
                    <feDropShadow
                        dx="0"
                        dy="16"
                        stdDeviation="13"
                        floodColor="#0a3c82"
                        floodOpacity="0.26"
                    />
                </filter>
                <clipPath id={clip}>
                    <path d="M120 14 C 96 6 66 12 48 32 C 30 52 28 80 34 104 C 38 122 46 132 48 150 C 50 162 46 172 44 186 C 40 212 40 234 48 252 C 54 266 68 268 74 252 C 80 232 84 214 94 198 C 100 190 110 188 114 192 C 118 196 122 196 126 192 C 130 188 140 190 146 198 C 156 214 160 232 166 252 C 172 268 186 266 192 252 C 200 234 200 212 196 186 C 194 172 190 162 192 150 C 194 132 202 122 206 104 C 212 80 210 52 192 32 C 174 12 144 6 120 14 Z" />
                </clipPath>
            </defs>

            <g filter={`url(#${shadow})`}>
                <path
                    d="M120 14 C 96 6 66 12 48 32 C 30 52 28 80 34 104 C 38 122 46 132 48 150 C 50 162 46 172 44 186 C 40 212 40 234 48 252 C 54 266 68 268 74 252 C 80 232 84 214 94 198 C 100 190 110 188 114 192 C 118 196 122 196 126 192 C 130 188 140 190 146 198 C 156 214 160 232 166 252 C 172 268 186 266 192 252 C 200 234 200 212 196 186 C 194 172 190 162 192 150 C 194 132 202 122 206 104 C 212 80 210 52 192 32 C 174 12 144 6 120 14 Z"
                    fill={`url(#${glass})`}
                />

                <g clipPath={`url(#${clip})`}>
                    <ellipse
                        cx="112"
                        cy="108"
                        rx="94"
                        ry="100"
                        fill={`url(#${glow})`}
                    />
                    <path
                        d="M40 170 C 60 200 66 236 74 268 L 200 268 C 190 232 186 200 194 164 C 176 200 160 214 140 260 L 128 268 L 96 268 C 84 226 66 210 40 170 Z"
                        fill={`url(#${deep})`}
                        filter={`url(#${blur16})`}
                    />
                    <path
                        d="M196 60 C 214 120 200 190 186 256 L 158 256 C 174 200 176 140 170 96 Z"
                        fill="#1a56ae"
                        opacity="0.26"
                        filter={`url(#${blur16})`}
                    />
                    <ellipse
                        cx="124"
                        cy="128"
                        rx="42"
                        ry="56"
                        fill="#9eddff"
                        opacity="0.85"
                        filter={`url(#${blur12})`}
                        transform="rotate(-14 124 128)"
                    />
                    <ellipse
                        cx="104"
                        cy="94"
                        rx="30"
                        ry="20"
                        fill="#c8f2ff"
                        opacity="0.9"
                        filter={`url(#${blur12})`}
                        transform="rotate(-18 104 94)"
                    />
                    <ellipse
                        cx="148"
                        cy="180"
                        rx="26"
                        ry="34"
                        fill="#63b4f2"
                        opacity="0.8"
                        filter={`url(#${blur12})`}
                        transform="rotate(10 148 180)"
                    />
                    <path
                        d="M70 40 C 118 28 166 44 178 84 C 188 118 168 134 174 164"
                        stroke="#59b6f2"
                        strokeWidth="30"
                        strokeLinecap="round"
                        filter={`url(#${blur12})`}
                        opacity="0.9"
                    />
                    <path
                        d="M62 96 C 58 134 76 152 72 186 C 68 214 78 232 92 248"
                        stroke="#3f98e8"
                        strokeWidth="26"
                        strokeLinecap="round"
                        filter={`url(#${blur12})`}
                        opacity="0.85"
                    />
                    <path
                        d="M186 110 C 190 150 178 168 184 198"
                        stroke="#2e7ede"
                        strokeWidth="20"
                        strokeLinecap="round"
                        filter={`url(#${blur12})`}
                        opacity="0.85"
                    />
                    <path
                        d="M160 60 C 138 44 112 46 100 62 C 88 78 96 96 112 104 C 128 112 126 130 112 140"
                        stroke="#a8e2ff"
                        strokeWidth="12"
                        strokeLinecap="round"
                        filter={`url(#${blur7})`}
                        opacity="0.8"
                    />
                    <path
                        d="M74 70 C 96 56 132 56 152 74"
                        stroke="#e2f6ff"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        filter={`url(#${soft})`}
                        opacity="0.75"
                    />
                    <path
                        d="M88 150 C 100 164 100 184 90 200 C 82 214 82 232 90 244"
                        stroke="#bfe8fd"
                        strokeWidth="4"
                        strokeLinecap="round"
                        filter={`url(#${soft})`}
                        opacity="0.6"
                    />
                    <path
                        d="M150 132 C 160 148 158 168 150 184"
                        stroke="#d2eeff"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        filter={`url(#${soft})`}
                        opacity="0.6"
                    />
                    <path
                        d="M112 196 C 117 212 122 236 122 264 L 102 264 C 100 236 102 212 106 198 Z"
                        fill="#0f4796"
                        opacity="0.45"
                        filter={`url(#${blur7})`}
                    />
                    <ellipse
                        cx="76"
                        cy="46"
                        rx="34"
                        ry="18"
                        fill="#ffffff"
                        filter={`url(#${soft})`}
                        opacity="0.92"
                        transform="rotate(-16 76 46)"
                    />
                    <ellipse
                        cx="98"
                        cy="40"
                        rx="16"
                        ry="8"
                        fill="#ffffff"
                        opacity="0.9"
                        transform="rotate(-16 98 40)"
                    />
                    <ellipse
                        cx="196"
                        cy="86"
                        rx="7"
                        ry="20"
                        fill="#ffffff"
                        opacity="0.7"
                        filter={`url(#${soft})`}
                        transform="rotate(10 196 86)"
                    />
                    <ellipse
                        cx="126"
                        cy="118"
                        rx="12"
                        ry="5"
                        fill="#ffffff"
                        opacity="0.65"
                        filter={`url(#${soft})`}
                        transform="rotate(26 126 118)"
                    />
                    <path
                        d="M120 16 C 98 8 70 13 52 32 C 62 20 88 12 120 20 Z"
                        fill="#ffffff"
                        opacity="0.85"
                        filter={`url(#${soft})`}
                    />
                </g>

                <path
                    d="M120 14 C 96 6 66 12 48 32 C 30 52 28 80 34 104 C 38 122 46 132 48 150 C 50 162 46 172 44 186 C 40 212 40 234 48 252 C 54 266 68 268 74 252 C 80 232 84 214 94 198 C 100 190 110 188 114 192 C 118 196 122 196 126 192 C 130 188 140 190 146 198 C 156 214 160 232 166 252 C 172 268 186 266 192 252 C 200 234 200 212 196 186 C 194 172 190 162 192 150 C 194 132 202 122 206 104 C 212 80 210 52 192 32 C 174 12 144 6 120 14 Z"
                    stroke="#ffffff"
                    strokeOpacity="0.55"
                    strokeWidth="2.5"
                />
            </g>
        </svg>
    );
}

export default function Hero() {
    return (
        <section
            className="relative flex border-b border-brand-100 bg-white lg:min-h-[calc(100svh-4rem)]"
            data-purpose="hero-section"
        >
            {/* Decorative layer: giant wordmark */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0"
            >
                <div className="absolute inset-x-0 bottom-8 flex justify-center px-2 sm:bottom-10">
                    <span className="text-center font-sans text-[clamp(2.25rem,6.8vw,6.2rem)] leading-none font-bold tracking-[-0.03em] whitespace-nowrap text-brand-200/45">
                        Dentalkey – Gentle. Precise.
                    </span>
                </div>
            </div>

            {/* Center-stage glass tooth (desktop) */}
            <ToothGlyph
                idPrefix="tooth-hero"
                className="pointer-events-none absolute top-[56%] left-[48.5%] z-[1] hidden max-w-none -translate-x-1/2 -translate-y-1/2 rotate-[7deg] lg:block lg:w-88 xl:w-100"
            />

            <div className="relative z-[2] mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 pt-10 pb-16 sm:px-6 lg:px-8 lg:pt-24 lg:pb-28">
                <div className="grid flex-1 grid-cols-1 items-start gap-y-10 lg:grid-cols-12">
                    {/* Headline + clinic note */}
                    <div className="lg:col-span-7">
                        <h1 className="font-sans text-4xl leading-[1.04] font-bold tracking-[-0.025em] text-brand-900 sm:text-5xl md:text-6xl xl:text-7xl">
                            <span className="block pl-[0.35em] lg:pl-24">
                                Every smile has a key.
                            </span>
                            <span className="block pl-[0.35em] lg:pl-6">
                                We help
                            </span>
                            <span className="block pl-[0.35em] lg:pl-6">
                                you find it.
                            </span>
                        </h1>
                        <p className="mt-8 max-w-64 text-sm leading-relaxed text-slate-600 lg:mt-10">
                            We&rsquo;re a dental clinic in Demoville crafting
                            healthy, confident smiles for every patient.
                        </p>
                    </div>

                    {/* Value statement + CTA */}
                    <div className="lg:col-span-4 lg:col-start-9 lg:pt-66">
                        <div className="max-w-md lg:pl-8">
                            <p className="font-sans text-3xl leading-[1.1] font-bold tracking-[-0.02em] text-brand-600 sm:text-4xl xl:text-[2.75rem]">
                                <span className="block">Gentle care.</span>
                                <span className="block">Precise results.</span>
                            </p>
                            <Link
                                href="/login"
                                className="mt-6 inline-flex min-h-12 items-center gap-2.5 rounded-full bg-brand-600 py-1.5 pr-6 pl-1.5 text-base font-semibold text-white transition-colors hover:bg-brand-700"
                            >
                                <span
                                    aria-hidden="true"
                                    className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-700"
                                >
                                    <CalendarDays className="h-4 w-4" />
                                </span>
                                Schedule a visit
                            </Link>
                        </div>
                    </div>

                    {/* Center-stage glass tooth (mobile flow) */}
                    <div className="flex justify-center lg:hidden">
                        <ToothGlyph
                            idPrefix="tooth-hero-sm"
                            className="w-64 max-w-none rotate-[7deg] sm:w-72"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
