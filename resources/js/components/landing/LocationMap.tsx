import { Link } from '@inertiajs/react';
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react';

const address = '123 Fake Street, Demoville, Philippines 0000';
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
                            Visit the clinic
                        </h2>
                        <p className="mt-5 max-w-md text-base leading-relaxed text-slate-600">
                            Our clinic is on Fake Street. Ring the bell at the
                            entrance; there is no shared waiting area.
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
                                        href="tel:09000000000"
                                    >
                                        0900 000 0000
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
                                        href="mailto:notarealemail@dentalkey.example"
                                    >
                                        notarealemail@dentalkey.example
                                    </a>
                                </dd>
                            </div>
                        </dl>

                        <Link
                            href="/login"
                            className="mt-10 inline-flex min-h-12 items-center rounded-full bg-brand-600 px-6 text-sm font-bold text-white transition-colors hover:bg-brand-700"
                        >
                            Book an appointment
                        </Link>
                    </div>

                    <div className="lg:col-span-6 lg:col-start-7">
                        <div className="flex h-full flex-col justify-between rounded-2xl bg-brand-950 p-8 text-white sm:p-10">
                            <div>
                                <p className="text-sm font-medium text-cyan-300">
                                    The address
                                </p>
                                <p className="mt-4 font-display text-3xl leading-tight font-semibold tracking-[-0.01em] sm:text-4xl">
                                    123 Fake Street
                                </p>
                                <p className="mt-3 text-sm text-brand-200">
                                    Demoville, Philippines 0000
                                </p>
                                <p className="mt-8 max-w-sm text-sm leading-relaxed text-brand-200">
                                    Enter through the main door on Fake Street.
                                    Reception is straight ahead.
                                </p>
                            </div>
                            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
                                <p className="text-sm text-brand-200">
                                    Parking is available nearby.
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
