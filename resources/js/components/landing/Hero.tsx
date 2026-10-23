import { Link } from '@inertiajs/react';
import { CalendarDays, MapPin } from 'lucide-react';

export default function Hero() {
    return (
        <section
            className="flex border-b border-brand-100 bg-azure-surface lg:min-h-[calc(100svh-4rem)]"
            data-purpose="hero-section"
        >
            <div className="mx-auto flex w-full max-w-7xl items-center px-4 pt-14 pb-20 sm:px-6 lg:px-8 lg:pt-20 lg:pb-28">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
                    <div className="lg:col-span-6">
                        <h1 className="max-w-xl font-display text-4xl leading-[1.05] font-semibold tracking-[-0.015em] text-brand-950 sm:text-5xl xl:text-6xl">
                            Not all smiles need fixing. Some need{' '}
                            <span className="text-brand-600">vision</span>.
                        </h1>
                        <p className="mt-6 max-w-md text-base leading-relaxed text-slate-600 sm:text-lg">
                            A premium orthodontic and aesthetic studio for
                            people who want their smile to look like theirs,
                            only resolved.
                        </p>
                    </div>

                    <div className="flex items-center justify-center lg:col-span-3">
                        <svg
                            aria-label="Layered illustration of a tooth rendered in glass and enamel"
                            className="h-auto w-56 sm:w-64 lg:w-full lg:max-w-[19rem]"
                            role="img"
                            viewBox="0 0 320 380"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <defs>
                                <linearGradient
                                    gradientUnits="userSpaceOnUse"
                                    id="toothGrad"
                                    x1="50"
                                    x2="280"
                                    y1="20"
                                    y2="360"
                                >
                                    <stop offset="0%" stopColor="#E1F4FF" />
                                    <stop offset="35%" stopColor="#70C5FF" />
                                    <stop offset="65%" stopColor="#2589EB" />
                                    <stop offset="100%" stopColor="#084E96" />
                                </linearGradient>
                                <linearGradient
                                    gradientUnits="userSpaceOnUse"
                                    id="facetHighlight"
                                    x1="90"
                                    x2="210"
                                    y1="40"
                                    y2="280"
                                >
                                    <stop
                                        offset="0%"
                                        stopColor="#FFFFFF"
                                        stopOpacity="0.8"
                                    />
                                    <stop
                                        offset="50%"
                                        stopColor="#A8E2FF"
                                        stopOpacity="0.35"
                                    />
                                    <stop
                                        offset="100%"
                                        stopColor="#FFFFFF"
                                        stopOpacity="0.1"
                                    />
                                </linearGradient>
                            </defs>
                            <path
                                d="M70 120 C50 60, 110 30, 140 38 C155 42, 165 42, 180 38 C210 30, 270 60, 250 120 C240 160, 245 200, 235 260 C230 290, 215 350, 195 350 C180 350, 175 300, 168 250 C162 210, 158 210, 152 250 C145 300, 140 350, 125 350 C105 350, 90 290, 85 260 C75 200, 80 160, 70 120 Z"
                                fill="url(#toothGrad)"
                                stroke="#B3E5FC"
                                strokeLinejoin="round"
                                strokeWidth="2"
                            />
                            <path
                                d="M100 110 C120 70, 145 75, 160 90 C175 75, 200 70, 220 110 C205 160, 195 240, 185 300 M135 300 C125 240, 115 160, 100 110"
                                fill="none"
                                opacity="0.7"
                                stroke="url(#facetHighlight)"
                                strokeLinecap="round"
                                strokeWidth="2"
                            />
                            <path
                                d="M125 55 C145 90, 175 90, 195 55"
                                fill="none"
                                opacity="0.8"
                                stroke="#FFFFFF"
                                strokeLinecap="round"
                                strokeWidth="2.5"
                            />
                            <path
                                d="M140 130 Q160 170 180 130"
                                fill="none"
                                opacity="0.55"
                                stroke="#7FE0FF"
                                strokeWidth="1.5"
                            />
                            <circle
                                cx="120"
                                cy="115"
                                fill="#FFFFFF"
                                opacity="0.9"
                                r="3"
                            />
                            <circle
                                cx="205"
                                cy="105"
                                fill="#FFFFFF"
                                opacity="0.75"
                                r="2"
                            />
                        </svg>
                    </div>

                    <div className="lg:col-span-3 lg:justify-self-end">
                        <p className="max-w-xs text-2xl leading-snug font-semibold tracking-tight text-brand-950 sm:text-3xl">
                            Luxury care made personal
                        </p>
                        <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-slate-600">
                            <MapPin
                                aria-hidden="true"
                                className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                            />
                            Manhattan flagship penthouse. Private suites, no
                            waiting room.
                        </p>
                        <Link
                            href="/login"
                            className="mt-8 inline-flex min-h-12 items-center gap-2.5 rounded-full bg-brand-600 px-6 text-base font-semibold text-white transition-colors hover:bg-brand-700"
                        >
                            <CalendarDays
                                aria-hidden="true"
                                className="h-5 w-5"
                            />
                            Schedule a visit
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
