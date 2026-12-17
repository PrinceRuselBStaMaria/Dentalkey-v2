<?php

namespace App\Http\Controllers;

use App\Exceptions\SlotTakenException;
use App\Http\Requests\StoreBookingRequest;
use App\Models\Doctor;
use App\Models\Service;
use App\Services\BookingService;
use Carbon\Carbon;
use Illuminate\Http\RedirectResponse;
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
        $doctor = Doctor::findOrFail($validated->string('doctor_id')->toString());
        $service = Service::findOrFail($validated->string('service_id')->toString());
        $startsAt = Carbon::parse($validated->string('starts_at')->toString());

        try {
            app(BookingService::class)->book($patient, $doctor, $service, $startsAt);
        } catch (SlotTakenException $e) {
            return back()->withErrors(['starts_at' => 'That time is already taken.']);
        }

        return redirect('/')->with('success', 'Appointment booked.');
    }
}
