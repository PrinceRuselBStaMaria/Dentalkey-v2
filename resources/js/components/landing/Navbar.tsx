import { useState, useEffect } from 'react';
import { Link } from '@inertiajs/react';
import { Menu } from 'lucide-react';
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';

const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Treatments', href: '#services' },
    { label: 'Clinicians', href: '#specialists' },
    { label: 'Stories', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
    const [showNavbar, setShowNavbar] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            if (currentScrollY > lastScrollY && currentScrollY > 80) {
                setShowNavbar(false);
            } else {
                setShowNavbar(true);
            }
            setLastScrollY(currentScrollY);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [lastScrollY]);

    return (
        <header
            className={`sticky top-0 z-40 bg-white transition-transform duration-300 ${
                showNavbar ? 'translate-y-0' : '-translate-y-full'
            }`}
        >
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-16">
                <Link
                    className="group flex min-h-11 items-center gap-2.5 rounded-md"
                    href="/"
                    aria-label="Dentalkey — home"
                >
                    <svg
                        aria-hidden="true"
                        className="h-7 w-7 text-brand-600"
                        fill="none"
                        viewBox="0 0 32 32"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M16 4C11.5817 4 8 7.58172 8 12C8 17.5 11 22 13.5 26.5C14.2 27.8 15.1 28 16 28C16.9 28 17.8 27.8 18.5 26.5C21 22 24 17.5 24 12C24 7.58172 20.4183 4 16 4Z"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinejoin="round"
                        />
                        <path
                            d="M16 9V17"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                        <circle cx="16" cy="21" r="1.5" fill="currentColor" />
                    </svg>
                    <span className="font-display text-lg font-semibold tracking-[-0.01em] text-brand-950">
                        Dentalkey
                    </span>
                </Link>

                <nav aria-label="Sections" className="hidden md:block">
                    <ul className="flex items-center gap-10 text-sm font-medium text-brand-950">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <a
                                    className="inline-flex min-h-11 items-center rounded-md transition-colors hover:text-brand-600"
                                    href={link.href}
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="flex items-center gap-2 sm:gap-4">
                    <Link
                        href="/login"
                        className="hidden min-h-11 items-center rounded-none bg-transparent px-2 text-sm font-semibold text-brand-950 transition-colors hover:text-brand-600 sm:inline-flex"
                    >
                        Contact
                    </Link>

                    <Sheet>
                        <SheetTrigger
                            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-brand-100 text-brand-900 transition-colors hover:bg-brand-50 md:hidden"
                            aria-label="Open menu"
                        >
                            <Menu aria-hidden="true" className="h-5 w-5" />
                        </SheetTrigger>
                        <SheetContent
                            side="right"
                            className="w-80 border-brand-100 bg-azure-surface"
                        >
                            <SheetTitle className="px-6 pt-6 text-left text-base font-bold text-brand-950">
                                Dentalkey
                            </SheetTitle>
                            <SheetDescription className="sr-only">
                                Section navigation and booking
                            </SheetDescription>
                            <nav aria-label="Sections" className="px-2">
                                <ul className="flex flex-col gap-1 text-base font-medium text-brand-900">
                                    {navLinks.map((link) => (
                                        <li key={link.href}>
                                            <SheetClose asChild>
                                                <a
                                                    className="flex min-h-12 items-center rounded-lg px-4 transition-colors hover:bg-brand-50"
                                                    href={link.href}
                                                >
                                                    {link.label}
                                                </a>
                                            </SheetClose>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                            <div className="mt-auto px-6 pb-8">
                                <SheetClose asChild>
                                    <Link
                                        href="/login"
                                        className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-brand-600 px-5 text-sm font-semibold text-white"
                                    >
                                        Book a consultation
                                    </Link>
                                </SheetClose>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}
