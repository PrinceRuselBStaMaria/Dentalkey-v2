<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use App\Models\Doctor;
use App\Models\Service;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    /**
     * Show the clinic's day at a glance.
     */
    public function __invoke(Request $request): Response
    {
        abort_unless($request->user()?->hasAnyRole(['admin', 'staff', 'patient']), 403);

        $startOfToday = now()->startOfDay();
        $endOfToday = now()->endOfDay();

        return Inertia::render('dashboard', [
            'stats' => [
                'appointmentsToday' => Appointment::query()
                    ->whereBetween('starts_at', [$startOfToday, $endOfToday])
                    ->count(),
                'upcomingThisWeek' => Appointment::query()
                    ->where('starts_at', '>=', now())
                    ->where('starts_at', '<=', now()->endOfWeek())
                    ->where('status', 'confirmed')
                    ->count(),
                'completedThisMonth' => Appointment::query()
                    ->where('status', 'completed')
                    ->whereBetween('starts_at', [now()->startOfMonth(), now()->endOfMonth()])
                    ->count(),
                'clinicians' => Doctor::query()->count(),
                'services' => Service::query()->count(),
            ],
            'todaySchedule' => Appointment::query()
                ->with(['patient', 'doctor.user', 'service'])
                ->where('starts_at', '<=', $endOfToday)
                ->where('status', '!=', 'cancelled')
                ->orderBy('starts_at')
                ->get()
                ->map(fn (Appointment $appointment): array => [
                    'id' => $appointment->id,
                    'startsAt' => $appointment->starts_at->toIso8601String(),
                    'endsAt' => $appointment->ends_at->toIso8601String(),
                    'status' => $appointment->status,
                    'patient' => $appointment->patient?->name,
                    'clinician' => $appointment->doctor?->user?->name,
                    'service' => $appointment->service?->name,
                ])
                ->all(),
        ]);
    }
}
