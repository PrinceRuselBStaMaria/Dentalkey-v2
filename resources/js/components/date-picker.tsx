import { format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Input } from '@/components/ui/input';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';

type Props = {
    id?: string;
    value: string;
    onChange: (value: string) => void;
};

function parseDate(value: string): Date | undefined {
    if (!value) {
        return undefined;
    }

    const [year, month, day] = value.split('-').map(Number);

    if (!year || !month || !day) {
        return undefined;
    }

    return new Date(year, month - 1, day);
}

export default function DatePicker({ id = 'date', value, onChange }: Props) {
    const [open, setOpen] = useState(false);
    const selected = parseDate(value);
    const [month, setMonth] = useState<Date | undefined>(selected);

    const now = new Date();
    const startOfToday = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
    );

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <div className="relative">
                <Input
                    id={id}
                    value={selected ? format(selected, 'MMMM dd, yyyy') : ''}
                    placeholder="Pick a date"
                    readOnly
                    className="pr-10"
                    onClick={() => setOpen(true)}
                    onKeyDown={(e) => {
                        if (e.key === 'ArrowDown') {
                            e.preventDefault();
                            setOpen(true);
                        }
                    }}
                />
                <PopoverTrigger asChild>
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute top-1/2 right-1 h-7 w-7 -translate-y-1/2"
                        aria-label="Select date"
                    >
                        <CalendarIcon className="h-4 w-4" />
                    </Button>
                </PopoverTrigger>
            </div>
            <PopoverContent
                className="w-auto overflow-hidden p-0"
                align="start"
            >
                <Calendar
                    mode="single"
                    selected={selected}
                    month={month}
                    onMonthChange={setMonth}
                    onSelect={(next) => {
                        if (!next) {
                            return;
                        }

                        onChange(format(next, 'yyyy-MM-dd'));
                        setMonth(next);
                        setOpen(false);
                    }}
                    disabled={{ before: startOfToday }}
                />
            </PopoverContent>
        </Popover>
    );
}
