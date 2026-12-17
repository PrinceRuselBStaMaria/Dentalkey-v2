import { Head, useForm } from '@inertiajs/react';
import { CalendarDays, Clock, Trash2Icon, Users } from 'lucide-react';
import { toast } from 'sonner';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogMedia,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { dashboard } from '@/routes';
import { cancel } from '@/routes/bookings';

type Stats = {
    appointmentsToday: number;
    upcomingThisWeek: number;
    completedThisMonth: number;
    clinicians: number;
    services: number;
};

type AppointmentRow = {
    id: string;
    startsAt: string;
    endsAt: string;
    status: string;
    patient: string | null;
    clinician: string | null;
    service: string | null;
};
type Props = {
    stats: Stats;
    todaySchedule: AppointmentRow[];
    upcomingAppointments: AppointmentRow[];
    isPatient: boolean;
};

function formatTime(value: string): string {
    return new Date(value).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
    });
}

function formatDate(value: string): string {
    return new Date(value).toLocaleDateString([], {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
    });
}

function CancelAppointmentDialog({ appointment }: { appointment: AppointmentRow }) {
    const { patch, processing } = useForm({});

    function handleCancel() {
        patch(cancel.url(appointment.id), {
            preserveScroll: true,
            onError: (errors) => {
                if (errors.appointment) {
                    toast.error(errors.appointment);
                }
            },
        });
    }

    return (
        <AlertDialog>
            <AlertDialogTrigger
                render={<Button variant="destructive">Cancel</Button>}
            />
            <AlertDialogContent size="sm">
                <AlertDialogHeader>
                    <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
                        <Trash2Icon />
                    </AlertDialogMedia>
                    <AlertDialogTitle>Cancel appointment?</AlertDialogTitle>
                    <AlertDialogDescription>
                        {formatTime(appointment.startsAt)} –{' '}
                        {formatTime(appointment.endsAt)}
                        {appointment.clinician
                            ? ` with ${appointment.clinician}`
                            : ''}
                        . Appointments cannot be cancelled within 24 hours of
                        the scheduled time.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel variant="outline">
                        Keep
                    </AlertDialogCancel>
                    <AlertDialogAction
                        variant="destructive"
                        onClick={handleCancel}
                        disabled={processing}
                    >
                        Cancel
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}

// Add isPatient to the props here
export default function Dashboard({
    stats,
    todaySchedule,
    upcomingAppointments,
    isPatient,
}: Props) {
    // Conditionally build the summary array
    const summary = [
        { label: "Today's appointments", value: stats.appointmentsToday },
        { label: 'Confirmed this week', value: stats.upcomingThisWeek },
        { label: 'Completed this month', value: stats.completedThisMonth },
        // Only show clinicians if NOT a patient
        ...(!isPatient
            ? [{ label: 'Clinicians on staff', value: stats.clinicians }]
            : []),
    ];

    return (
        <>
            <Head title="Dashboard" />

            <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-6">
                <header className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                            {isPatient
                                ? 'Your Health Portal'
                                : 'Today at the studio'}
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            {new Date().toLocaleDateString([], {
                                weekday: 'long',
                                month: 'long',
                                day: 'numeric',
                            })}
                            {!isPatient && (
                                <>
                                    {' · '}
                                    {stats.services}{' '}
                                    {stats.services === 1
                                        ? 'service'
                                        : 'services'}{' '}
                                    on the menu
                                </>
                            )}
                        </p>
                    </div>
                </header>

                {/* Grid will automatically adjust to 3 columns for patients, 4 for staff */}
                <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {summary.map((item) => (
                        <div
                            className="rounded-xl border border-border bg-card p-5"
                            key={item.label}
                        >
                            <dt className="text-sm font-medium text-muted-foreground">
                                {item.label}
                            </dt>
                            <dd className="mt-2 text-3xl font-semibold tracking-tight text-foreground tabular-nums">
                                {item.value}
                            </dd>
                        </div>
                    ))}
                </dl>

                <Card className="gap-0 py-0">
                    <CardHeader className="gap-1 border-b border-border py-5">
                        <CardTitle className="flex items-center gap-2 text-base font-semibold">
                            <CalendarDays
                                aria-hidden="true"
                                className="h-4 w-4 text-muted-foreground"
                            />
                            {isPatient ? 'Your Schedule' : "Today's schedule"}
                        </CardTitle>
                        <CardDescription>
                            {isPatient
                                ? 'Your upcoming appointments for today.'
                                : 'Cancelled appointments are excluded. Times are shown in the clinic’s local timezone.'}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="p-0">
                        {todaySchedule.length === 0 ? (
                            <div className="flex flex-col items-start gap-2 px-6 py-12">
                                <Clock
                                    aria-hidden="true"
                                    className="h-5 w-5 text-muted-foreground"
                                />
                                <p className="text-sm font-medium text-foreground">
                                    Nothing booked for today
                                </p>
                                <p className="max-w-md text-sm text-muted-foreground">
                                    {isPatient
                                        ? 'You have no appointments scheduled for today.'
                                        : 'Appointments confirmed by patients will appear here in start-time order.'}
                                </p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <caption className="sr-only">
                                        Appointments scheduled for today
                                    </caption>
                                    <thead>
                                        <tr className="border-b border-border text-left text-xs font-medium tracking-wide text-muted-foreground uppercase">
                                            <th
                                                className="px-6 py-3 font-medium"
                                                scope="col"
                                            >
                                                Time
                                            </th>
                                            {/* Hide patient column for patients */}
                                            {!isPatient && (
                                                <th
                                                    className="px-6 py-3 font-medium"
                                                    scope="col"
                                                >
                                                    Patient
                                                </th>
                                            )}
                                            <th
                                                className="px-6 py-3 font-medium"
                                                scope="col"
                                            >
                                                Clinician
                                            </th>
                                            <th
                                                className="px-6 py-3 font-medium"
                                                scope="col"
                                            >
                                                Service
                                            </th>
                                            <th
                                                className="px-6 py-3 font-medium"
                                                scope="col"
                                            >
                                                Status
                                            </th>
                                            {isPatient && (
                                                <th
                                                    className="px-6 py-3 font-medium text-right"
                                                    scope="col"
                                                >
                                                    Actions
                                                </th>
                                            )}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {todaySchedule.map((appointment) => (
                                            <tr
                                                className="border-b border-border last:border-0"
                                                key={appointment.id}
                                            >
                                                <td className="px-6 py-4 font-medium whitespace-nowrap text-foreground tabular-nums">
                                                    {formatTime(
                                                        appointment.startsAt,
                                                    )}
                                                    <span className="text-muted-foreground">
                                                        {' – '}
                                                        {formatTime(
                                                            appointment.endsAt,
                                                        )}
                                                    </span>
                                                </td>
                                                {/* Hide patient name for patients */}
                                                {!isPatient && (
                                                    <td className="px-6 py-4 text-foreground">
                                                        {appointment.patient ??
                                                            'Unassigned'}
                                                    </td>
                                                )}
                                                <td className="px-6 py-4 text-muted-foreground">
                                                    {appointment.clinician ??
                                                        'Unassigned'}
                                                </td>
                                                <td className="px-6 py-4 text-muted-foreground">
                                                    {appointment.service ??
                                                        'Unassigned'}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <Badge
                                                        variant={
                                                            appointment.status ===
                                                            'confirmed'
                                                                ? 'default'
                                                                : 'outline'
                                                        }
                                                        className={
                                                            appointment.status ===
                                                            'confirmed'
                                                                ? 'bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300 capitalize'
                                                                : 'capitalize'
                                                        }
                                                    >
                                                        {appointment.status}
                                                    </Badge>
                                                </td>
                                                {isPatient && (
                                                    <td className="px-6 py-4 text-right">
                                                        {appointment.status ===
                                                        'confirmed' ? (
                                                            <CancelAppointmentDialog
                                                                appointment={
                                                                    appointment
                                                                }
                                                            />
                                                        ) : (
                                                            <span className="text-muted-foreground">
                                                                —
                                                            </span>
                                                        )}
                                                    </td>
                                                )}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Card className="gap-0 py-0">
                    <CardHeader className="gap-1 border-b border-border py-5">
                        <CardTitle className="flex items-center gap-2 text-base font-semibold">
                            <CalendarDays
                                aria-hidden="true"
                                className="h-4 w-4 text-muted-foreground"
                            />
                            Upcoming appointments
                        </CardTitle>
                        <CardDescription>
                            {isPatient
                                ? 'Your confirmed appointments starting now or later.'
                                : 'Confirmed clinic appointments starting now or later.'}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="p-0">
                        {upcomingAppointments.length === 0 ? (
                            <div className="flex flex-col items-start gap-2 px-6 py-12">
                                <Clock
                                    aria-hidden="true"
                                    className="h-5 w-5 text-muted-foreground"
                                />
                                <p className="text-sm font-medium text-foreground">
                                    No upcoming appointments
                                </p>
                                <p className="max-w-md text-sm text-muted-foreground">
                                    Confirmed future appointments will appear
                                    here in start-time order.
                                </p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <caption className="sr-only">
                                        Upcoming confirmed appointments
                                    </caption>
                                    <thead>
                                        <tr className="border-b border-border text-left text-xs font-medium tracking-wide text-muted-foreground uppercase">
                                            <th
                                                className="px-6 py-3 font-medium"
                                                scope="col"
                                            >
                                                Date &amp; time
                                            </th>
                                            {!isPatient && (
                                                <th
                                                    className="px-6 py-3 font-medium"
                                                    scope="col"
                                                >
                                                    Patient
                                                </th>
                                            )}
                                            <th
                                                className="px-6 py-3 font-medium"
                                                scope="col"
                                            >
                                                Clinician
                                            </th>
                                            <th
                                                className="px-6 py-3 font-medium"
                                                scope="col"
                                            >
                                                Service
                                            </th>
                                            <th
                                                className="px-6 py-3 font-medium"
                                                scope="col"
                                            >
                                                Status
                                            </th>
                                            {isPatient && (
                                                <th
                                                    className="px-6 py-3 font-medium text-right"
                                                    scope="col"
                                                >
                                                    Actions
                                                </th>
                                            )}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {upcomingAppointments.map(
                                            (appointment) => (
                                                <tr
                                                    className="border-b border-border last:border-0"
                                                    key={appointment.id}
                                                >
                                                    <td className="px-6 py-4 font-medium whitespace-nowrap text-foreground tabular-nums">
                                                        {formatDate(
                                                            appointment.startsAt,
                                                        )}
                                                        <span className="text-muted-foreground">
                                                            {' · '}
                                                            {formatTime(
                                                                appointment.startsAt,
                                                            )}
                                                            {' – '}
                                                            {formatTime(
                                                                appointment.endsAt,
                                                            )}
                                                        </span>
                                                    </td>
                                                    {!isPatient && (
                                                        <td className="px-6 py-4 text-foreground">
                                                            {appointment.patient ??
                                                                'Unassigned'}
                                                        </td>
                                                    )}
                                                    <td className="px-6 py-4 text-muted-foreground">
                                                        {appointment.clinician ??
                                                            'Unassigned'}
                                                    </td>
                                                    <td className="px-6 py-4 text-muted-foreground">
                                                        {appointment.service ??
                                                            'Unassigned'}
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <Badge
                                                            variant={
                                                                appointment.status ===
                                                                'confirmed'
                                                                    ? 'default'
                                                                    : 'outline'
                                                            }
                                                            className={
                                                                appointment.status ===
                                                                'confirmed'
                                                                    ? 'bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300 capitalize'
                                                                    : 'capitalize'
                                                            }
                                                        >
                                                            {
                                                                appointment.status
                                                            }
                                                        </Badge>
                                                    </td>
                                                    {isPatient && (
                                                        <td className="px-6 py-4 text-right">
                                                            <CancelAppointmentDialog
                                                                appointment={
                                                                    appointment
                                                                }
                                                            />
                                                        </td>
                                                    )}
                                                </tr>
                                            ),
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Hide the no clinicians warning for patients */}
                {!isPatient && stats.clinicians === 0 && (
                    <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-5">
                        <Users
                            aria-hidden="true"
                            className="mt-0.5 h-4 w-4 text-muted-foreground"
                        />
                        <div>
                            <p className="text-sm font-medium text-foreground">
                                No clinicians on staff yet
                            </p>
                            <p className="mt-1 max-w-xl text-sm text-muted-foreground">
                                Once a clinician is added with a schedule, their
                                availability becomes bookable and their
                                appointments appear above.
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
