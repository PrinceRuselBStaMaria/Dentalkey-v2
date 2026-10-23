import { Link } from '@inertiajs/react';
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react';

const address =
    '450 Avenue of the Americas, Penthouse Suite 700, New York, NY 10011';
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

export default function LocationMap() {
    return (
        <section
            className="scroll-mt-20 border-t border-brand-100"
            data-purpose="location-map-section"
            id="location"
        >
            <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
                <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
                    <div className="lg:col-span-5">
                        <h2 className="font-display text-3xl leading-[1.1] font-semibold tracking-[-0.01em] text-brand-950 sm:text-4xl">
                            Visit the studio
                        </h2>
                        <p className="mt-5 max-w-md text-base leading-relaxed text-slate-600">
                            The flagship is on the seventh floor, above the
                            valet entrance. Ring the studio; there is no shared
                            waiting area.
                        </p>

                        <dl className="mt-10 divide-y divide-brand-100 border-y border-brand-100 text-sm">
                            <div className="flex items-start gap-3 py-4">
                                <dt className="sr-only">Address</dt>
                                <MapPin
                                    aria-hidden="true"
                                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                                />
                                <dd className="leading-relaxed text-slate-700">
                                    {address}
                                </dd>
                            </div>
                            <div className="flex items-start gap-3 py-4">
                                <dt className="sr-only">Opening hours</dt>
                                <Clock
                                    aria-hidden="true"
                                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                                />
                                <dd className="leading-relaxed text-slate-700">
                                    Monday to Friday 8:00–19:00
                                    <br />
                                    Saturday 9:00–16:00
                                    <br />
                                    Sunday by surgical appointment only
                                </dd>
                            </div>
                            <div className="flex items-start gap-3 py-4">
                                <dt className="sr-only">Phone</dt>
                                <Phone
                                    aria-hidden="true"
                                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                                />
                                <dd>
                                    <a
                                        className="inline-flex min-h-6 items-center rounded font-medium text-brand-700 underline decoration-brand-300 underline-offset-4 hover:text-brand-900"
                                        href="tel:+18005552273"
                                    >
                                        +1 (800) 555-2273
                                    </a>
                                </dd>
                            </div>
                            <div className="flex items-start gap-3 py-4">
                                <dt className="sr-only">Email</dt>
                                <Mail
                                    aria-hidden="true"
                                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                                />
                                <dd>
                                    <a
                                        className="inline-flex min-h-6 items-center rounded font-medium text-brand-700 underline decoration-brand-300 underline-offset-4 hover:text-brand-900"
                                        href="mailto:hello@celestiasmiles.com"
                                    >
                                        hello@celestiasmiles.com
                                    </a>
                                </dd>
                            </div>
                        </dl>

                        <Link
                            href="/login"
                            className="mt-10 inline-flex min-h-12 items-center rounded-full bg-brand-600 px-6 text-sm font-bold text-white transition-colors hover:bg-brand-700"
                        >
                            Reserve a suite visit
                        </Link>
                    </div>

                    <div className="lg:col-span-6 lg:col-start-7">
                        <div className="flex h-full flex-col justify-between rounded-2xl bg-brand-950 p-8 text-white sm:p-10">
                            <div>
                                <p className="text-sm font-medium text-cyan-300">
                                    The address
                                </p>
                                <p className="mt-4 font-display text-3xl leading-tight font-semibold tracking-[-0.01em] sm:text-4xl">
                                    450 Avenue of the
                                    <br />
                                    Americas
                                </p>
                                <p className="mt-3 text-sm text-brand-200">
                                    Penthouse Suite 700 · New York, NY 10011
                                </p>
                                <p className="mt-8 max-w-sm text-sm leading-relaxed text-brand-200">
                                    Take the valet entrance on the west side of
                                    the avenue. The lift opens directly into the
                                    studio reception on seven.
                                </p>
                            </div>
                            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
                                <p className="text-sm text-brand-200">
                                    Valet parking is validated for two hours.
                                </p>
                                <a
                                    className="inline-flex min-h-11 items-center gap-1.5 rounded-md text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
                                    href={mapsUrl}
                                    rel="noopener noreferrer"
                                    target="_blank"
                                >
                                    Open in Maps
                                    <ArrowUpRight
                                        aria-hidden="true"
                                        className="h-4 w-4"
                                    />
                                    <span className="sr-only">
                                        (opens in a new tab)
                                    </span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
