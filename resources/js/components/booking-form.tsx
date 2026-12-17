import { Link, useForm } from '@inertiajs/react';
import type { SubmitEvent } from 'react';
import { Fragment, useEffect, useState } from 'react';
import DatePicker from '@/components/date-picker';
import { Button } from '@/components/ui/button';
import {
    Field,
    FieldDescription,
    FieldError,
    FieldGroup,
    FieldLabel,
    FieldLegend,
    FieldSeparator,
    FieldSet,
} from '@/components/ui/field';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { availability, dashboard } from '@/routes';
import { store } from '@/routes/bookings';

type Option = { id: string; name: string | null };
type Props = { doctors: Option[]; services: Option[] };

function formatTime12Hour(time: string): string {
    const [hours, minutes] = time.split(':').map(Number);
    const period = hours >= 12 ? 'PM' : 'AM';
    const hour12 = hours % 12 || 12;

    return `${hour12}:${String(minutes).padStart(2, '0')} ${period}`;
}

export default function BookingForm({ doctors, services }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        doctor_id: '',
        service_id: '',
        starts_at: '',
        slot_token: '',
    });

    const [date, setDate] = useState('');
    const [slots, setSlots] = useState<string[]>([]);
    const [slotTokens, setSlotTokens] = useState<Record<string, string>>({});
    const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');

    function submit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        post(store.url());
    }

    useEffect(() => {
        setData('starts_at', '');
        setData('slot_token', '');
        if (!data.doctor_id || !data.service_id || !date) {
            setSlots([]);
            setSlotTokens({});
            setStatus('idle');
            return;
        }
        setStatus('loading');
        fetch(
            availability.url({
                query: {
                    doctor_id: data.doctor_id,
                    service_id: data.service_id,
                    date,
                },
            }),
            { headers: { Accept: 'application/json' } },
        )
            .then((res) => {
                if (!res.ok) {
                    setStatus('error');
                    setSlots([]);
                    setSlotTokens({});
                    return;
                }
                return res.json().then((json) => {
                    setSlots(json.slots ?? []);
                    setSlotTokens(json.slot_tokens ?? {});
                    setStatus('idle');
                });
            })
            .catch(() => {
                setStatus('error');
                setSlots([]);
                setSlotTokens({});
            });
    }, [data.doctor_id, data.service_id, date, setData]);

    const hasSelection = Boolean(data.doctor_id && data.service_id && date);

    return (
        <div className="w-full max-w-md">
            <form onSubmit={submit}>
                <FieldGroup>
                    <FieldSet>
                        <FieldLegend>Appointment details</FieldLegend>
                        <FieldDescription>
                            Choose a clinician and a service, then pick a date
                            to see the available times.
                        </FieldDescription>
                        <FieldGroup>
                            <Field data-invalid={Boolean(errors.doctor_id)}>
                                <FieldLabel htmlFor="booking-doctor">
                                    Clinician
                                </FieldLabel>
                                <Select
                                    value={data.doctor_id}
                                    onValueChange={(value) =>
                                        setData('doctor_id', value)
                                    }
                                >
                                    <SelectTrigger
                                        id="booking-doctor"
                                        className="w-full"
                                        aria-invalid={Boolean(errors.doctor_id)}
                                    >
                                        <SelectValue placeholder="Choose a doctor" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectGroup>
                                            {doctors.map((doctor) => (
                                                <SelectItem
                                                    key={doctor.id}
                                                    value={doctor.id}
                                                >
                                                    {doctor.name ??
                                                        'Unnamed clinician'}
                                                </SelectItem>
                                            ))}
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                                <FieldError>{errors.doctor_id}</FieldError>
                            </Field>

                            <Field data-invalid={Boolean(errors.service_id)}>
                                <FieldLabel htmlFor="booking-service">
                                    Service
                                </FieldLabel>
                                <Select
                                    value={data.service_id}
                                    onValueChange={(value) =>
                                        setData('service_id', value)
                                    }
                                >
                                    <SelectTrigger
                                        id="booking-service"
                                        className="w-full"
                                        aria-invalid={Boolean(
                                            errors.service_id,
                                        )}
                                    >
                                        <SelectValue placeholder="Choose a service" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectGroup>
                                            {services.map((service) => (
                                                <SelectItem
                                                    key={service.id}
                                                    value={service.id}
                                                >
                                                    {service.name ??
                                                        'Unnamed service'}
                                                </SelectItem>
                                            ))}
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                                <FieldError>{errors.service_id}</FieldError>
                            </Field>

                            <Field data-invalid={Boolean(errors.starts_at)}>
                                <FieldLabel htmlFor="booking-date">
                                    Date
                                </FieldLabel>
                                <DatePicker
                                    id="booking-date"
                                    value={date}
                                    onChange={setDate}
                                />
                                <FieldDescription>
                                    Only future dates are available.
                                </FieldDescription>
                            </Field>
                        </FieldGroup>
                    </FieldSet>

                    <FieldSeparator />

                    <FieldSet>
                        <FieldLegend>Available times</FieldLegend>
                        <FieldDescription>
                            Times are shown in the clinic’s local time zone.
                        </FieldDescription>

                        {!hasSelection && (
                            <FieldDescription>
                                Select a clinician, a service and a date to see
                                the available times.
                            </FieldDescription>
                        )}

                        {status === 'loading' && (
                            <FieldDescription>
                                Loading available times…
                            </FieldDescription>
                        )}

                        {status === 'error' && (
                            <FieldError>
                                Could not load times. Please try again.
                            </FieldError>
                        )}

                        {status === 'idle' &&
                            hasSelection &&
                            slots.length === 0 && (
                                <FieldDescription>
                                    No available times for that day. Try another
                                    weekday or clinician.
                                </FieldDescription>
                            )}

                        {slots.length > 0 && (
                            <ScrollArea className="h-56 rounded-md border">
                                <div className="flex flex-col p-2">
                                    {slots.map((time) => {
                                        const value = `${date}T${time}`;
                                        const isSelected =
                                            data.starts_at === value;

                                        return (
                                            <Fragment key={time}>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setData(
                                                            'starts_at',
                                                            value,
                                                        );
                                                        setData(
                                                            'slot_token',
                                                            slotTokens[time] ??
                                                                '',
                                                        );
                                                    }}
                                                    aria-pressed={isSelected}
                                                    className={cn(
                                                        'w-full rounded-md px-3 py-2 text-left text-sm transition-colors',
                                                        isSelected
                                                            ? 'bg-primary text-primary-foreground'
                                                            : 'hover:bg-accent hover:text-accent-foreground',
                                                    )}
                                                >
                                                    {formatTime12Hour(time)}
                                                </button>
                                                <Separator className="my-1" />
                                            </Fragment>
                                        );
                                    })}
                                </div>
                            </ScrollArea>
                        )}

                        {data.starts_at && (
                            <FieldDescription>
                                Selected:{' '}
                                {formatTime12Hour(
                                    data.starts_at.split('T')[1] ?? '',
                                )}
                            </FieldDescription>
                        )}

                        <FieldError>{errors.starts_at}</FieldError>
                    </FieldSet>

                    <Field orientation="horizontal">
                        <Button
                            type="submit"
                            disabled={processing || !data.starts_at}
                        >
                            {processing ? 'Booking…' : 'Book appointment'}
                        </Button>
                        <Button variant="outline" asChild>
                            <Link href={dashboard()}>Cancel</Link>
                        </Button>
                    </Field>
                </FieldGroup>
            </form>
        </div>
    );
}
