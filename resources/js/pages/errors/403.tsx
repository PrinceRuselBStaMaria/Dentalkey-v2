import { Head, Link } from '@inertiajs/react';
import { Lock, ArrowLeft } from 'lucide-react';

export default function Forbidden() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-background p-6 text-center">
            <Head title="Access Denied" />

            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-muted">
                <Lock className="h-10 w-10 text-muted-foreground" />
            </div>

            <h1 className="mb-2 text-3xl font-bold tracking-tight text-foreground">
                Patient Portal Coming Soon
            </h1>
            <p className="mb-8 max-w-md text-muted-foreground">
                We are currently putting the finishing touches on your personal
                health dashboard. Clinic-wide data is restricted to authorized
                staff only.
            </p>

            <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
                <ArrowLeft className="h-4 w-4" />
                Back to Home
            </Link>
        </div>
    );
}
Forbidden.layout = null;
