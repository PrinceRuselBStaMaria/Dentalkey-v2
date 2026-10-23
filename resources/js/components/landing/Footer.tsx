import { Link } from '@inertiajs/react';

const treatmentLinks = [
    { label: 'Clear aligners', href: '#services' },
    { label: 'Porcelain veneers', href: '#services' },
    { label: 'Implant restoration', href: '#services' },
    { label: 'Laser whitening', href: '#services' },
    { label: 'Root canal therapy', href: '#services' },
];

const studioLinks = [
    { label: 'About the studio', href: '#about' },
    { label: 'Our clinicians', href: '#specialists' },
    { label: 'Patient stories', href: '#testimonials' },
    { label: 'Visit and parking', href: '#location' },
    { label: 'Common questions', href: '#faq' },
];

export default function Footer() {
    return (
        <footer
            className="bg-azure-darknavy text-white"
            data-purpose="site-footer"
        >
            <div className="mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8">
                <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                        <Link
                            className="inline-flex min-h-11 items-center gap-2.5 rounded-md font-display text-lg font-semibold tracking-[-0.01em]"
                            href="/"
                        >
                            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500 text-white">
                                <svg
                                    aria-hidden="true"
                                    className="h-4 w-4"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M12 2C8.5 2 6 4.5 6 8c0 3.5 1.5 6 2 9.5.5 3.5 2 4.5 4 4.5s3.5-1 4-4.5c.5-3.5 2-6 2-9.5 0-3.5-2.5-6-6-6Z" />
                                </svg>
                            </span>
                            Celestia Smiles
                        </Link>
                        <p className="mt-5 max-w-sm text-sm leading-relaxed text-brand-200">
                            An orthodontic and aesthetic studio in Manhattan,
                            built around one patient at a time.
                        </p>
                        <p className="mt-6 text-sm text-brand-200">
                            <a
                                className="inline-flex min-h-6 items-center rounded font-medium underline decoration-white/30 underline-offset-4 hover:text-white"
                                href="tel:+18005552273"
                            >
                                +1 (800) 555-2273
                            </a>
                        </p>
                    </div>

                    <nav aria-label="Treatments" className="lg:col-span-3">
                        <h2 className="text-sm font-semibold text-white">
                            Treatments
                        </h2>
                        <ul className="mt-4 space-y-1">
                            {treatmentLinks.map((link) => (
                                <li key={link.label}>
                                    <a
                                        className="inline-flex min-h-11 items-center rounded text-sm text-brand-200 transition-colors hover:text-white"
                                        href={link.href}
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <nav aria-label="Studio" className="lg:col-span-2">
                        <h2 className="text-sm font-semibold text-white">
                            Studio
                        </h2>
                        <ul className="mt-4 space-y-1">
                            {studioLinks.map((link) => (
                                <li key={link.label}>
                                    <a
                                        className="inline-flex min-h-11 items-center rounded text-sm text-brand-200 transition-colors hover:text-white"
                                        href={link.href}
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="lg:col-span-2">
                        <h2 className="text-sm font-semibold text-white">
                            Visit
                        </h2>
                        <address className="mt-4 text-sm leading-relaxed text-brand-200 not-italic">
                            450 Avenue of the Americas
                            <br />
                            Penthouse Suite 700
                            <br />
                            New York, NY 10011
                        </address>
                        <a
                            className="mt-3 inline-flex min-h-11 items-center rounded text-sm font-medium text-brand-200 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
                            href="mailto:hello@celestiasmiles.com"
                        >
                            hello@celestiasmiles.com
                        </a>
                    </div>
                </div>

                <div className="flex flex-col gap-3 pt-8 text-sm text-brand-200 sm:flex-row sm:items-center sm:justify-between">
                    <p>© {new Date().getFullYear()} Celestia Smiles Studio</p>
                    <p className="max-w-xl text-xs leading-relaxed">
                        Demonstration project. Practice details, clinician
                        profiles, and patient stories on this site are
                        illustrative, not real.
                    </p>
                </div>
            </div>
        </footer>
    );
}
