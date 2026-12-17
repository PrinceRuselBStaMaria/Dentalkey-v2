<?php

namespace App\Http\Controllers;

use App\Http\Requests\AvailabilityRequest;
use App\Models\Appointment;
use App\Models\BlockedTime;
use App\Models\Doctor;
use App\Models\Service;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Crypt;

class AvailabilityController extends Controller
{
    public function __invoke(AvailabilityRequest $request): JsonResponse
    {
        $validated = $request->safe();
        $doctor = Doctor::findOrFail($validated->string('doctor_id')->toString());
        $service = Service::findOrFail($validated->string('service_id')->toString());
        $day = Carbon::parse($validated->string('date')->toString())->startOfDay();
        $dayEnd = $day->copy()->endOfDay();

        $booked = Appointment::where('doctor_id', $doctor->id)
            ->where('status', '!=', 'cancelled')
            ->whereBetween('starts_at', [$day, $dayEnd])
            ->get();

        $blocked = BlockedTime::query()
            ->where(function ($query) use ($doctor) {
                $query->where('doctor_id', $doctor->id)
                    ->orWhereNull('doctor_id');
            })
            ->where('starts_at', '<', $dayEnd)
            ->where('ends_at', '>', $day)
            ->get();

        $slots = [];
        $slotTokens = [];

        foreach ($doctor->schedules()->where('day_of_week', $day->dayOfWeek)->get() as $window) {
            $cursor = $day->copy()->setTimeFromTimeString($window->start_time);
            $windowEnd = $day->copy()->setTimeFromTimeString($window->end_time);

            while ($cursor->copy()->addMinutes($service->duration_minutes)->lte($windowEnd)) {
                $slotEnd = $cursor->copy()->addMinutes($service->duration_minutes);

                $taken = $booked->contains(
                    fn (Appointment $a) => $a->starts_at < $slotEnd && $a->ends_at > $cursor
                );

                $isBlocked = $blocked->contains(
                    fn (BlockedTime $b) => $b->starts_at < $slotEnd && $b->ends_at > $cursor
                );

                if (! $taken && ! $isBlocked && $cursor->isFuture()) {
                    $time = $cursor->format('H:i');

                    $slots[] = $time;
                    $slotTokens[$time] = Crypt::encrypt([
                        'doctor_id' => $doctor->id,
                        'service_id' => $service->id,
                        'starts_at' => $cursor->toDateTimeString(),
                    ]);
                }

                $cursor->addMinutes($service->duration_minutes);
            }
        }

        return response()->json([
            'slots' => $slots,
            'slot_tokens' => $slotTokens,
        ]);
    }
}
