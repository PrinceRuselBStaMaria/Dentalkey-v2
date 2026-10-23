import { Link } from '@inertiajs/react';

export default function Footer() {
    return (
        <footer className="bg-azure-darknavy text-white pt-16 pb-12 border-t border-brand-900" data-purpose="site-footer">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
                    {/* Brand & Mission Col */}
                    <div className="lg:col-span-2 space-y-4">
                        <div className="flex items-center gap-2.5">
                            <div className="w-7 h-7 rounded-lg bg-brand-500 flex items-center justify-center text-white">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                    <path d="M12 2C8.5 2 6 4.5 6 8c0 3.5 1.5 6 2 9.5.5 3.5 2 4.5 4 4.5s3.5-1 4-4.5c.5-3.5 2-6 2-9.5 0-3.5-2.5-6-6-6Z" />
                                </svg>
                            </div>
                            <span className="text-xl font-black tracking-tight text-white">
                                Celestia<span className="text-brand-400">Smiles</span>
                            </span>
                        </div>
                        <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
                            Elevating dental care to an art form. Modern aesthetic dentistry, board-certified orthodontics, and gentle restorative comfort in New York.
                        </p>
                        <div className="pt-2 flex items-center space-x-3 text-xs text-slate-400">
                            <a className="hover:text-cyan-300" href="#">Instagram</a>
                            <span>•</span>
                            <a className="hover:text-cyan-300" href="#">LinkedIn</a>
                            <span>•</span>
                            <a className="hover:text-cyan-300" href="#">YouTube</a>
                        </div>
                    </div>
                    {/* Links: Treatments */}
                    <div className="space-y-3">
                        <div className="text-xs font-bold uppercase tracking-wider text-white">Treatments</div>
                        <ul className="space-y-2 text-xs text-slate-400">
                            <li><a className="hover:text-cyan-300 transition" href="#services">Clear Aligners &amp; Invisalign</a></li>
                            <li><a className="hover:text-cyan-300 transition" href="#services">Porcelain Ceramic Veneers</a></li>
                            <li><a className="hover:text-cyan-300 transition" href="#services">Precision 3D Implants</a></li>
                            <li><a className="hover:text-cyan-300 transition" href="#services">Deluxe Laser Whitening</a></li>
                            <li><a className="hover:text-cyan-300 transition" href="#services">Painless Root Canal Therapy</a></li>
                            <li><a className="hover:text-cyan-300 transition" href="#services">Microscopic Endodontics</a></li>
                        </ul>
                    </div>
                    {/* Links: Patient Hub */}
                    <div className="space-y-3">
                        <div className="text-xs font-bold uppercase tracking-wider text-white">Patient Hub</div>
                        <ul className="space-y-2 text-xs text-slate-400">
                            <li><Link className="hover:text-cyan-300 transition" href="/login">Schedule Consultation</Link></li>
                            <li><a className="hover:text-cyan-300 transition" href="#specialists">Our Board Specialists</a></li>
                            <li><a className="hover:text-cyan-300 transition" href="#testimonials">Before &amp; After Gallery</a></li>
                            <li><a className="hover:text-cyan-300 transition" href="#calculator">Insurance &amp; Financing</a></li>
                            <li><a className="hover:text-cyan-300 transition" href="#about">Sterilization Standards</a></li>
                            <li><a className="hover:text-cyan-300 transition" href="#location">VIP Patient Suites</a></li>
                        </ul>
                    </div>
                    {/* Emergency & Hours */}
                    <div className="space-y-3">
                        <div className="text-xs font-bold uppercase tracking-wider text-white">Emergency Care</div>
                        <p className="text-xs text-slate-400 leading-relaxed">
                            24/7 dedicated line for trauma, chipped teeth, and acute pain relief.
                        </p>
                        <div className="text-base font-extrabold text-cyan-300 tracking-wide">
                            +1 (800) 555-CARE
                        </div>
                        <div className="text-[11px] text-slate-500 pt-1">
                            ADA Member #94201 • NY State Board of Dentistry
                        </div>
                    </div>
                </div>
                {/* Legal / Copyright Bottom Bar */}
                <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
                    <div>
                        © <span id="current-year">{new Date().getFullYear()}</span> Celestia Smiles Dental Studio. All rights reserved.
                    </div>
                    <div className="flex space-x-6">
                        <a className="hover:text-slate-400" href="#">Privacy Policy</a>
                        <a className="hover:text-slate-400" href="#">Terms of Service</a>
                        <a className="hover:text-slate-400" href="#">HIPAA Compliance</a>
                        <a className="hover:text-slate-400" href="#">Accessibility Statement</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
