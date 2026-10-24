import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';

type Clinician = {
    name: string;
    credential: string;
    focus: string;
    training: string;
    portrait: string;
};

const clinicians: Clinician[] = [
    {
        name: 'Dr. David Wilson',
        credential: 'DMD',
        focus: 'Implant restoration and minimally invasive veneers',
        training: 'Harvard School of Dental Medicine',
        portrait:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuBvhf3bhyE1Mng4atabN1yBJvpPFsW4Y9WQhvfN1swZF7MD6lsgp2-2-XwYcM8Ks6MnpPpPqdi4k9LuCgeX5RHFSo8MLsxqMgyTkXjgrmzQvQI67x6rZ3usW3jUD3pl2CbsS8HF2_G6VBAGfbMTaiOOMkkNu7q053GXdbtCwJfEBGjCRymCzA69lIR-Wz02C5Qw1elQTwXA0RZ4qsfMKJxvra068gJ92ph8ZJNutuiobg5G8L83lEFw5g',
    },
    {
        name: 'Dr. Sarah Chen',
        credential: 'DDS',
        focus: 'Clear aligner mechanics for adults and children',
        training: 'Columbia University College of Dentistry',
        portrait:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuAOl4K-GlKN14qVn1fkKoZzynJw8picfKn2czleTzzqhsdZBoAPeqsHNkOUrrVXKCar18zs1fLDIckTQ-5t6ExvzSTrjYDWTkJfhqXGQ2Z_X4m4xyzqjN1elz7d1A8KfGSnRGnTmIoX15E-zlIbgDupu19GlStKyfEa43s6YHerkH4VT9qazAeK3KS-iCNYgEYmADqRMZc6VHVbSdmxvnDpLRg0yax31qa09IFO-yPKBAbOJ_tvEG2Fpg',
    },
    {
        name: 'Dr. Elena Rostova',
        credential: 'DDS, MS',
        focus: 'Microscope-guided endodontics and tooth preservation',
        training: 'UCSF Dental Microsurgery',
        portrait:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuDesVHnifQVzp4sef68IOxuULiXbZb69vJNkQX0w9juhR5kIrxxkcZUMx6KUUNHsJTLrMi_LDcBi1D_Fr6g-uDKFgk4XnQmG5XvbJB92pOI1PWwU0unxVWsYvbk3fUYsnyQiiss73cIMGYTr7zOxt0Ip1QF2rtgds1bBarq8SRU09nYgdd_0ACH_jRO6APAYp5ifxhG3UmtrWVB_XKtuoQ1ILRcYJZFPbdozQ0kqZ7O6Ican_NsoGyaMw',
    },
];

export default function Specialists() {
    return (
        <section
            className="scroll-mt-20"
            data-purpose="specialists-section"
            id="specialists"
        >
            <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
                <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
                    <h2 className="font-display text-3xl leading-[1.1] font-semibold tracking-[-0.01em] text-brand-950 sm:text-4xl lg:col-span-6 lg:text-5xl">
                        The people who will treat you
                    </h2>
                    <p className="max-w-md text-base leading-relaxed text-slate-600 lg:col-span-5 lg:col-start-8">
                        Three board-certified specialists, each working inside
                        their own discipline rather than across all of them.
                    </p>
                </div>

                <ul className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                    {clinicians.map((clinician) => (
                        <li
                            className="flex flex-col border-t border-brand-200 pt-6"
                            key={clinician.name}
                        >
                            <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-brand-100">
                                <img
                                    alt={`Illustrative portrait of ${clinician.name}, ${clinician.credential}`}
                                    className="h-full w-full object-cover object-top"
                                    decoding="async"
                                    height={800}
                                    loading="lazy"
                                    src={clinician.portrait}
                                    width={640}
                                />
                            </div>
                            <h3 className="mt-5 font-display text-xl font-semibold tracking-[-0.01em] text-brand-950">
                                {clinician.name}, {clinician.credential}
                            </h3>
                            <p className="mt-1 text-sm font-medium text-brand-700">
                                {clinician.training}
                            </p>
                            <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-slate-600">
                                {clinician.focus}
                            </p>
                            <Link
                                className="mt-auto inline-flex min-h-11 items-center gap-2 self-start rounded-md pt-5 text-sm font-semibold text-brand-700 underline decoration-brand-300 decoration-1 underline-offset-4 transition-colors hover:text-brand-900"
                                href="/login"
                            >
                                Book with {clinician.name.split(' ')[1]}
                                <ArrowRight
                                    aria-hidden="true"
                                    className="h-4 w-4"
                                />
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
