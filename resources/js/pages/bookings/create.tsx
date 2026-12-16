import { Head } from '@inertiajs/react';
import BookingForm from '@/components/booking-form';
import { create } from '@/routes/bookings';

type Option = { id: string; name: string | null };
type Props = { doctors: Option[]; services: Option[] };

export default function CreateBooking({ doctors, services }: Props) {
    return (
        <>
            <Head title="Book an appointment" />

            <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-6">
                <header>
                    <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                        Book an appointment
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Choose a clinician, a service and a date to see the
                        available times.
                    </p>
                </header>

                <BookingForm doctors={doctors} services={services} />
            </div>
        </>
    );
}

CreateBooking.layout = {
    breadcrumbs: [
        {
            title: 'Book an appointment',
            href: create(),
        },
    ],
};
