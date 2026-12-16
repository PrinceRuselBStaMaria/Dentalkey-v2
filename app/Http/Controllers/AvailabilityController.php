<?php

namespace App\Http\Controllers;

use App\Http\Requests\AvailabilityRequest;
use App\Models\Appointment;
use App\Models\Doctor;
use App\Models\Service;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;

class AvailabilityController extends Controller
{
    public function __invoke(AvailabilityRequest $request): JsonResponse
    {
        $validated = $request->safe();
        $doctor = Doctor::findOrFail($validated->string('doctor_id')->toString());
        $service = Service::findOrFail($validated->string('service_id')->toString());
        $day = Carbon::parse($validated->string('date')->toString())->startOfDay();

        $booked = Appointment::where('doctor_id', $doctor->id)
            ->where('status', '!=', 'cancelled')
            ->whereBetween('starts_at', [$day, $day->copy()->endOfDay()])
            ->get();

        $slots = [];

        foreach ($doctor->schedules()->where('day_of_week', $day->dayOfWeek)->get() as $window) {
            $cursor = $day->copy()->setTimeFromTimeString($window->start_time);
            $windowEnd = $day->copy()->setTimeFromTimeString($window->end_time);

            while ($cursor->copy()->addMinutes($service->duration_minutes)->lte($windowEnd)) {
                $slotEnd = $cursor->copy()->addMinutes($service->duration_minutes);

                $taken = $booked->contains(
                    fn (Appointment $a) => $a->starts_at < $slotEnd && $a->ends_at > $cursor
                );

                if (! $taken && $cursor->isFuture()) {
                    $slots[] = $cursor->format('H:i');
                }

                $cursor->addMinutes($service->duration_minutes);
            }
        }

        return response()->json(['slots' => $slots]);
    }
}
