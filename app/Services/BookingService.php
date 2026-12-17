<?php

namespace App\Services;

use App\Exceptions\SlotTakenException;
use App\Models\Appointment;
use App\Models\BlockedTime;
use App\Models\Doctor;
use App\Models\Service;
use App\Models\User;
use Carbon\CarbonInterface;
use Exception;
use Illuminate\Support\Facades\DB;

class BookingService
{
    public function book(
        User $patient,
        Doctor $doctor,
        Service $service,
        CarbonInterface $startsAt,
        bool $verifyScheduleAndBlockedTimes = true,
    ): Appointment {
        if ($startsAt->isPast()) {
            throw new Exception('Cannot book in the past');
        }
        $endsAt = $startsAt->copy()->addMinutes($service->duration_minutes);

        return DB::transaction(function () use ($patient, $doctor, $service, $startsAt, $endsAt, $verifyScheduleAndBlockedTimes) {
            Doctor::where('id', $doctor->id)->lockForUpdate()->first();

            if ($verifyScheduleAndBlockedTimes && $doctor->schedules()->exists()) {
                $fitsSchedule = $doctor->schedules()
                    ->where('day_of_week', $startsAt->dayOfWeek)
                    ->get()
                    ->contains(function ($schedule) use ($startsAt, $endsAt): bool {
                        $windowStart = $startsAt->copy()->setTimeFromTimeString($schedule->start_time);
                        $windowEnd = $startsAt->copy()->setTimeFromTimeString($schedule->end_time);

                        return $startsAt->greaterThanOrEqualTo($windowStart)
                            && $endsAt->lessThanOrEqualTo($windowEnd);
                    });

                if (! $fitsSchedule) {
                    throw new SlotTakenException('Outside doctor schedule');
                }
            }

            $overlap = Appointment::where('doctor_id', $doctor->id)
                ->where('status', '!=', 'cancelled')
                ->where('starts_at', '<', $endsAt)
                ->where('ends_at', '>', $startsAt)
                ->exists();

            if ($overlap) {
                throw new SlotTakenException('Slot Taken');
            }

            if ($verifyScheduleAndBlockedTimes) {
                $isBlocked = BlockedTime::query()
                    ->where(function ($query) use ($doctor) {
                        $query->where('doctor_id', $doctor->id)
                            ->orWhereNull('doctor_id');
                    })
                    ->where('starts_at', '<', $endsAt)
                    ->where('ends_at', '>', $startsAt)
                    ->exists();

                if ($isBlocked) {
                    throw new SlotTakenException('Slot Taken');
                }
            }

            return Appointment::create([
                'patient_id' => $patient->id,
                'doctor_id' => $doctor->id,
                'service_id' => $service->id,
                'starts_at' => $startsAt,
                'ends_at' => $endsAt,
                'status' => 'confirmed',
            ]);
        });
    }
}
