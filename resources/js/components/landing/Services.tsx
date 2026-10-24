import { useState } from 'react';
import { Link } from '@inertiajs/react';
import { ArrowUpRight, CalendarDays } from 'lucide-react';

function ServiceDefs() {
    return (
        <svg aria-hidden="true" focusable="false" className="absolute h-0 w-0">
            <defs>
                <linearGradient id="sg-white" x1="0.2" y1="0" x2="0.6" y2="1">
                    <stop offset="0" stopColor="#ffffff" stopOpacity="0.96" />
                    <stop offset="0.6" stopColor="#eaf6ff" stopOpacity="0.9" />
                    <stop offset="1" stopColor="#bfdcf5" stopOpacity="0.75" />
                </linearGradient>
                <linearGradient id="sg-core" x1="0" y1="0" x2="0.7" y2="1">
                    <stop offset="0" stopColor="#e8f8ff" stopOpacity="0.9" />
                    <stop
                        offset="0.55"
                        stopColor="#9fdcff"
                        stopOpacity="0.75"
                    />
                    <stop offset="1" stopColor="#4f9be8" stopOpacity="0.6" />
                </linearGradient>
                <filter
                    id="sg-blur4"
                    x="-40%"
                    y="-40%"
                    width="180%"
                    height="180%"
                >
                    <feGaussianBlur stdDeviation="4" />
                </filter>
                <filter
                    id="sg-blur8"
                    x="-60%"
                    y="-60%"
                    width="220%"
                    height="220%"
                >
                    <feGaussianBlur stdDeviation="8" />
                </filter>
                <filter
                    id="sg-shadow"
                    x="-50%"
                    y="-50%"
                    width="200%"
                    height="200%"
                >
                    <feDropShadow
                        dx="0"
                        dy="10"
                        stdDeviation="10"
                        floodColor="#0a3c82"
                        floodOpacity="0.22"
                    />
                </filter>
                <clipPath id="sg-screw">
                    <path d="M58 148 L82 148 L74 232 L66 232 Z" />
                </clipPath>
                <clipPath id="sg-tooth">
                    <path d="M100 10 C 80 4 56 9 42 25 C 26 44 24 68 29 88 C 33 104 40 114 42 126 C 44 140 40 150 38 162 C 34 184 34 204 41 220 C 47 233 60 235 66 222 C 71 204 74 190 82 176 C 86 169 97 168 102 173 C 107 178 108 196 113 213 C 118 231 130 233 136 220 C 142 206 142 186 138 166 C 136 152 133 144 135 130 C 137 116 144 106 148 90 C 153 68 150 44 136 27 C 122 10 112 12 100 10 Z" />
                </clipPath>
            </defs>
        </svg>
    );
}

function ToothArt({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 200 240"
            fill="none"
            aria-hidden="true"
            className={className}
        >
            <g filter="url(#sg-shadow)">
                <path
                    d="M100 10 C 80 4 56 9 42 25 C 26 44 24 68 29 88 C 33 104 40 114 42 126 C 44 140 40 150 38 162 C 34 184 34 204 41 220 C 47 233 60 235 66 222 C 71 204 74 190 82 176 C 86 169 97 168 102 173 C 107 178 108 196 113 213 C 118 231 130 233 136 220 C 142 206 142 186 138 166 C 136 152 133 144 135 130 C 137 116 144 106 148 90 C 153 68 150 44 136 27 C 122 10 112 12 100 10 Z"
                    fill="url(#sg-white)"
                />
                <g clipPath="url(#sg-tooth)">
                    <ellipse
                        cx="92"
                        cy="118"
                        rx="58"
                        ry="76"
                        fill="url(#sg-core)"
                        opacity="0.75"
                        filter="url(#sg-blur8)"
                    />
                    <ellipse
                        cx="72"
                        cy="52"
                        rx="24"
                        ry="11"
                        fill="#ffffff"
                        opacity="0.9"
                        filter="url(#sg-blur4)"
                        transform="rotate(-16 72 52)"
                    />
                    <ellipse
                        cx="118"
                        cy="150"
                        rx="9"
                        ry="18"
                        fill="#ffffff"
                        opacity="0.55"
                        filter="url(#sg-blur4)"
                        transform="rotate(10 118 150)"
                    />
                </g>
            </g>
        </svg>
    );
}

function AlignerArt({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 240 190"
            fill="none"
            aria-hidden="true"
            className={className}
        >
            <g filter="url(#sg-shadow)">
                {/* stacked tray behind */}
                <path
                    d="M30 52 C 40 20 200 20 212 54"
                    stroke="url(#sg-white)"
                    strokeWidth="13"
                    strokeLinecap="round"
                    opacity="0.7"
                />
                {/* main aligner shell */}
                <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M18 60 C 18 22 222 22 222 60 C 222 96 178 128 120 128 C 62 128 18 96 18 60 Z M46 60 C 46 42 194 42 194 60 C 194 84 162 104 120 104 C 78 104 46 84 46 60 Z"
                    fill="url(#sg-white)"
                    opacity="0.92"
                />
                {/* teeth row under the shell */}
                {[
                    [38, 78, 26],
                    [58, 86, 24],
                    [78, 92, 22],
                    [99, 95, 22],
                    [121, 95, 22],
                    [142, 92, 22],
                    [162, 86, 24],
                    [182, 78, 26],
                ].map(([x, y, h]) => (
                    <rect
                        key={`${x}-${y}`}
                        x={x}
                        y={y}
                        width="14"
                        height={h}
                        rx="7"
                        fill="#ffffff"
                        opacity="0.85"
                    />
                ))}
                <path
                    d="M46 47 C 70 34 170 34 194 47"
                    stroke="#ffffff"
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity="0.8"
                />
                <ellipse
                    cx="70"
                    cy="88"
                    rx="30"
                    ry="6"
                    fill="#9fdcff"
                    opacity="0.7"
                    filter="url(#sg-blur4)"
                    transform="rotate(-12 70 88)"
                />
            </g>
        </svg>
    );
}

function ImplantArt({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 140 250"
            fill="none"
            aria-hidden="true"
            className={className}
        >
            <g filter="url(#sg-shadow)">
                {/* crown */}
                <path
                    d="M26 78 C 26 30 114 30 114 78 C 114 112 102 124 98 136 L 42 136 C 38 124 26 112 26 78 Z"
                    fill="url(#sg-core)"
                    opacity="0.95"
                    transform="translate(0 -4)"
                />
                <path
                    d="M26 78 C 26 30 114 30 114 78 C 114 112 102 124 98 136 L 42 136 C 38 124 26 112 26 78 Z"
                    fill="url(#sg-white)"
                    opacity="0.35"
                />
                <ellipse
                    cx="62"
                    cy="58"
                    rx="22"
                    ry="10"
                    fill="#ffffff"
                    opacity="0.9"
                    filter="url(#sg-blur4)"
                    transform="rotate(-14 62 58)"
                />
                <ellipse
                    cx="70"
                    cy="88"
                    rx="28"
                    ry="30"
                    fill="#bfe9ff"
                    opacity="0.6"
                    filter="url(#sg-blur8)"
                />
                {/* abutment */}
                <rect
                    x="52"
                    y="136"
                    width="36"
                    height="13"
                    rx="3"
                    fill="url(#sg-white)"
                />
                {/* screw */}
                <path
                    d="M58 149 L82 149 L74 232 L66 232 Z"
                    fill="url(#sg-white)"
                />
                <g clipPath="url(#sg-screw)">
                    {[156, 171, 186, 201, 216].map((y, i) => (
                        <line
                            key={y}
                            x1={56 - i}
                            y1={y}
                            x2={84 - i}
                            y2={y}
                            stroke="#9cc9ea"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            opacity="0.8"
                        />
                    ))}
                    <line
                        x1="60"
                        y1="150"
                        x2="67"
                        y2="226"
                        stroke="#ffffff"
                        strokeWidth="4"
                        opacity="0.6"
                        filter="url(#sg-blur4)"
                    />
                </g>
                {/* sparkle */}
                <path
                    d="M112 22 L114 30 L122 32 L114 34 L112 42 L110 34 L102 32 L110 30 Z"
                    fill="#ffffff"
                    opacity="0.95"
                />
            </g>
        </svg>
    );
}

function TeethGridArt({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 232 170"
            fill="none"
            aria-hidden="true"
            className={className}
        >
            <g filter="url(#sg-shadow)" transform="translate(6 0)">
                <rect
                    x="8"
                    y="60"
                    width="204"
                    height="90"
                    rx="45"
                    fill="#2b6fb8"
                    opacity="0.22"
                    filter="url(#sg-blur8)"
                />
                {/* upper arch */}
                {[
                    { x: 14, w: 30, h: 62, y: 48, r: -12 },
                    { x: 50, w: 34, h: 74, y: 38, r: -6 },
                    { x: 88, w: 38, h: 84, y: 36, r: 0 },
                    { x: 130, w: 34, h: 74, y: 38, r: 6 },
                    { x: 166, w: 30, h: 62, y: 48, r: 12 },
                ].map(({ x, w, h, y, r }) => (
                    <rect
                        key={`up-${x}-${r}`}
                        x={x}
                        y={y}
                        width={w}
                        height={h}
                        rx="14"
                        fill="url(#sg-white)"
                        transform={`rotate(${r} ${x + w / 2} ${y + h / 2})`}
                    />
                ))}
                {/* lower arch */}
                {[
                    { x: 34, w: 32, h: 38, y: 122, r: -8 },
                    { x: 72, w: 36, h: 44, y: 118, r: -3 },
                    { x: 112, w: 36, h: 44, y: 118, r: 3 },
                    { x: 150, w: 32, h: 38, y: 122, r: 8 },
                ].map(({ x, w, h, y, r }) => (
                    <rect
                        key={`low-${x}-${r}`}
                        x={x}
                        y={y}
                        width={w}
                        height={h}
                        rx="12"
                        fill="url(#sg-white)"
                        opacity="0.9"
                        transform={`rotate(${r} ${x + w / 2} ${y + h / 2})`}
                    />
                ))}
                <rect
                    x="96"
                    y="40"
                    width="10"
                    height="8"
                    rx="4"
                    fill="#ffffff"
                    opacity="0.95"
                    transform="rotate(-30 96 40)"
                />
            </g>
        </svg>
    );
}

function MolarSparkArt({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 200 240"
            fill="none"
            aria-hidden="true"
            className={className}
        >
            <g filter="url(#sg-shadow)" transform="rotate(-6 100 120)">
                <path
                    d="M100 10 C 80 4 56 9 42 25 C 26 44 24 68 29 88 C 33 104 40 114 42 126 C 44 140 40 150 38 162 C 34 184 34 204 41 220 C 47 233 60 235 66 222 C 71 204 74 190 82 176 C 86 169 97 168 102 173 C 107 178 108 196 113 213 C 118 231 130 233 136 220 C 142 206 142 186 138 166 C 136 152 133 144 135 130 C 137 116 144 106 148 90 C 153 68 150 44 136 27 C 122 10 112 12 100 10 Z"
                    fill="url(#sg-core)"
                />
                <g clipPath="url(#sg-tooth)">
                    <ellipse
                        cx="80"
                        cy="70"
                        rx="34"
                        ry="42"
                        fill="#ffffff"
                        opacity="0.65"
                        filter="url(#sg-blur8)"
                    />
                    <ellipse
                        cx="118"
                        cy="140"
                        rx="42"
                        ry="60"
                        fill="#2f74c0"
                        opacity="0.4"
                        filter="url(#sg-blur8)"
                    />
                    <ellipse
                        cx="70"
                        cy="48"
                        rx="20"
                        ry="9"
                        fill="#ffffff"
                        opacity="0.9"
                        filter="url(#sg-blur4)"
                        transform="rotate(-16 70 48)"
                    />
                </g>
                <path
                    d="M150 20 L153 34 L167 37 L153 40 L150 54 L147 40 L133 37 L147 34 Z"
                    fill="#ffffff"
                    opacity="0.95"
                />
                <circle cx="170" cy="66" r="3" fill="#ffffff" opacity="0.8" />
            </g>
        </svg>
    );
}

type Service = {
    label: string;
    title: string;
    body: string;
    artClass?: string;
    Art: (props: { className?: string }) => React.JSX.Element;
};

const services: Service[] = [
    {
        label: 'Aesthetic dentistry',
        title: 'Porcelain veneers & bonding',
        body: 'Hand-layered ceramic laminates mapped to your bite before they are ever placed, so shade and contour match from the first fitting.',
        Art: ToothArt,
    },
    {
        label: 'Orthodontics',
        title: 'Clear aligner therapy',
        body: 'Invisible trays engineered in-house with 3D movement tracking, keeping your daily routine uninterrupted while your smile shifts.',
        Art: AlignerArt,
    },
    {
        label: 'Implantology',
        title: 'Smile restoration, built to last',
        body: 'Permanent, natural-looking tooth replacements. Using 3D-guided surgery, our implants restore full chewing function and aesthetics with precise fit, bone integration, and natural ceramic crowns.',
        Art: ImplantArt,
    },
    {
        label: 'Whitening',
        title: 'Laser teeth whitening',
        body: 'Photothermal light lifts years of deep staining in a single one-hour session — zero downtime, zero sensitivity hangover.',
        artClass: 'h-[54%]',
        Art: TeethGridArt,
    },
    {
        label: 'Surgical dentistry',
        title: 'Gentle endodontics',
        body: 'Microscope-guided treatment under micro-anaesthesia keeps the natural tooth intact and the entire procedure painless.',
        Art: MolarSparkArt,
    },
];

export default function Services() {
    const [active, setActive] = useState(2);

    return (
        <section
            className="relative mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
            data-purpose="services-section"
            id="services"
        >
            <ServiceDefs />

            <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
                <h2 className="font-display text-3xl leading-[1.1] font-semibold tracking-[-0.01em] text-brand-950 sm:text-4xl lg:col-span-6 lg:text-5xl">
                    Expert care for every smile
                </h2>
                <p className="max-w-md text-base leading-relaxed text-slate-600 lg:col-span-5 lg:col-start-8">
                    We offer a full spectrum of treatments &ndash; each tailored
                    to elevate your health, confidence, and natural beauty.
                </p>
            </div>

            {/* Expanding showcase row: the active card grows and reveals its glass panel */}
            <div className="mt-14 flex flex-col gap-4 lg:h-82 lg:flex-row lg:gap-3.5">
                {services.map((service, index) => {
                    const Art = service.Art;
                    const isActive = active === index;
                    return (
                        <div
                            key={service.label}
                            tabIndex={0}
                            aria-label={service.label}
                            onMouseEnter={() => setActive(index)}
                            onClick={() => setActive(index)}
                            onFocus={() => setActive(index)}
                            className={`group relative h-72 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-b from-brand-900 via-brand-950 to-azure-darknavy transition-all duration-500 outline-none focus-visible:ring-2 focus-visible:ring-brand-600 sm:h-80 lg:h-auto lg:shrink ${
                                isActive ? 'lg:flex-[2.5]' : 'lg:flex-1'
                            }`}
                        >
                            {/* top sheen */}
                            <div
                                aria-hidden="true"
                                className="absolute inset-0 bg-[radial-gradient(85%_60%_at_18%_0%,rgba(255,255,255,0.18),transparent_62%)]"
                            />

                            {/* artwork */}
                            <Art
                                className={`absolute top-1/2 max-w-[85%] -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${
                                    service.artClass ?? 'h-[72%]'
                                } ${
                                    isActive
                                        ? 'left-1/2 max-lg:top-[34%] max-lg:h-[52%] lg:left-[30%]'
                                        : 'left-1/2'
                                }`}
                            />

                            {/* label */}
                            <p className="absolute bottom-4 left-4 z-10 text-base leading-snug font-semibold text-white sm:bottom-5 sm:left-5 xl:text-lg">
                                {service.label}
                            </p>

                            {/* detail panel (desktop, active card) */}
                            <div
                                className={`absolute inset-y-3.5 right-3.5 w-[46%] rounded-xl bg-white p-4 transition-opacity duration-500 ${
                                    isActive
                                        ? 'opacity-100 max-lg:hidden'
                                        : 'pointer-events-none hidden opacity-0 lg:block'
                                }`}
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <h3 className="text-sm leading-snug font-bold text-brand-950">
                                        {service.title}
                                    </h3>
                                    <span
                                        aria-hidden="true"
                                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600"
                                    >
                                        <ArrowUpRight className="h-3.5 w-3.5" />
                                    </span>
                                </div>
                                <p className="absolute inset-x-4 bottom-4 text-[11px] leading-relaxed text-slate-600 xl:text-xs">
                                    {service.body}
                                </p>
                            </div>

                            {/* body copy fallback (mobile, active card) */}
                            <p
                                className={`absolute bottom-14 left-4 z-10 max-w-[85%] text-xs leading-relaxed text-white/90 transition-opacity duration-300 ${
                                    isActive ? 'opacity-100' : 'opacity-0'
                                } lg:hidden`}
                            >
                                {service.body}
                            </p>
                        </div>
                    );
                })}
            </div>

            {/* CTA */}
            <div className="mt-12">
                <Link
                    href="/login"
                    className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-brand-600 py-1.5 pr-6 pl-1.5 text-base font-semibold text-white transition-colors hover:bg-brand-700"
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
        </section>
    );
}
