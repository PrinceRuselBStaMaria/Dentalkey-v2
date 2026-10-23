import { Link } from '@inertiajs/react';

export default function Navbar() {
    return (
        <header
            className="w-full px-8 lg:px-14 py-6 flex items-center justify-between z-30 bg-white/90 backdrop-blur-md sticky top-0 border-b border-slate-100"
            id="site-header"
        >
            <a className="flex items-center gap-2 group" data-purpose="brand-logo" href="#">
                <svg className="w-7 h-7 text-brand-600" fill="none" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M16 4C11.5817 4 8 7.58172 8 12C8 17.5 11 22 13.5 26.5C14.2 27.8 15.1 28 16 28C16.9 28 17.8 27.8 18.5 26.5C21 22 24 17.5 24 12C24 7.58172 20.4183 4 16 4Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                    />
                    <path d="M16 9V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="16" cy="21" r="1.5" fill="currentColor" />
                </svg>
                <span className="text-xl font-bold tracking-tight text-brand-950 font-sans">
                    Celestia <span className="text-brand-600 font-semibold">Smiles</span>
                </span>
            </a>
            <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-600">
                <a className="hover:text-brand-600 transition-colors" href="#about">About Us</a>
                <a className="hover:text-brand-600 transition-colors" href="#services">Services</a>
                <a className="hover:text-brand-600 transition-colors" href="#specialists">Specialists</a>
                <a className="hover:text-brand-600 transition-colors" href="#calculator">Calculator</a>
                <a className="hover:text-brand-600 transition-colors" href="#testimonials">Testimonials</a>
            </nav>
            <div className="flex items-center space-x-6">
                <a className="hidden sm:inline-block text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors" href="#location">
                    Contact
                </a>
                <Link
                    href="/login"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 shadow-sm transition-all"
                >
                    <span>Consultation</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </Link>
            </div>
        </header>
    );
}
