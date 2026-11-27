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
    public function __invoke(Request $request): Response
    {
        $user = $request->user();

        // 1. Block patients and users with no role immediately
        abort_unless($user?->hasAnyRole(['admin', 'staff', 'doctor']), 403, 'Patient dashboard is currently unavailable.');

        $startOfToday = now()->startOfDay();
        $endOfToday = now()->endOfDay();

        // 2. Since patients are blocked, this query is purely for clinic staff
        $appointmentQuery = Appointment::query();

        return Inertia::render('dashboard', [
            'stats' => [
                'appointmentsToday' => (clone $appointmentQuery)
                    ->whereBetween('starts_at', [$startOfToday, $endOfToday])
                    ->count(),
                'upcomingThisWeek' => (clone $appointmentQuery)
                    ->where('starts_at', '>=', now())
                    ->where('starts_at', '<=', now()->endOfWeek())
                    ->where('status', 'confirmed')
                    ->count(),
                'completedThisMonth' => (clone $appointmentQuery)
                    ->where('status', 'completed')
                    ->whereBetween('starts_at', [now()->startOfMonth(), now()->endOfMonth()])
                    ->count(),
                'clinicians' => Doctor::query()->count(),
                'services' => Service::query()->count(),
            ],
            'todaySchedule' => (clone $appointmentQuery)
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
