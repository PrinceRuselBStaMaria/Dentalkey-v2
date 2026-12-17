<?php

namespace App\Http\Controllers;

use App\Exceptions\SlotTakenException;
use App\Http\Requests\StoreBookingRequest;
use App\Models\Appointment;
use App\Models\Doctor;
use App\Models\Service;
use App\Services\BookingService;
use Carbon\Carbon;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class BookingController extends Controller
{
    public function create(): Response
    {
        return Inertia::render('bookings/create', [
            'doctors' => Doctor::query()
                ->with('user')
                ->whereHas('user.roles', fn ($query) => $query->where('name', 'doctor'))
                ->get()
                ->map(fn (Doctor $doctor): array => [
                    'id' => $doctor->id,
                    'name' => $doctor->user?->name,
                ])
                ->all(),
            'services' => Service::query()->get(['id', 'name']),
        ]);
    }

    public function store(StoreBookingRequest $request): RedirectResponse
    {
        $validated = $request->safe();
        $patient = $request->user();

        if ($request->filled('slot_token')) {
            /** @var array{doctor_id: string, service_id: string, starts_at: string} $payload */
            $payload = Crypt::decrypt($validated->string('slot_token')->toString());
            $doctor = Doctor::findOrFail($payload['doctor_id']);
            $service = Service::findOrFail($payload['service_id']);
            $startsAt = Carbon::parse($payload['starts_at']);
            $verifyScheduleAndBlockedTimes = false;
        } else {
            $doctor = Doctor::findOrFail($validated->string('doctor_id')->toString());
            $service = Service::findOrFail($validated->string('service_id')->toString());
            $startsAt = Carbon::parse($validated->string('starts_at')->toString());
            $verifyScheduleAndBlockedTimes = true;
        }

        try {
            app(BookingService::class)->book(
                $patient,
                $doctor,
                $service,
                $startsAt,
                $verifyScheduleAndBlockedTimes,
            );
        } catch (SlotTakenException $e) {
            return back()->withErrors(['starts_at' => 'That time is already taken.']);
        }

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Appointment booked.')]);

        return redirect('/dashboard')->with('success', 'Appointment booked.');
    }

    public function cancel(Appointment $appointment): RedirectResponse
    {
        Gate::authorize('cancel', $appointment);

        if ($appointment->status !== 'confirmed') {
            return back()->withErrors(['appointment' => 'Only confirmed appointments can be cancelled.']);
        }

        if ($appointment->starts_at->isPast()) {
            return back()->withErrors(['appointment' => 'Appointments that have already started cannot be cancelled.']);
        }

        if ($appointment->starts_at->lessThan(now()->addHours(24))) {
            return back()->withErrors(['appointment' => 'Appointments cannot be cancelled within 24 hours of the scheduled time.']);
        }

        $appointment->update(['status' => 'cancelled']);

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Appointment cancelled.')]);

        return back()->with('success', 'Appointment cancelled.');
    }
}
