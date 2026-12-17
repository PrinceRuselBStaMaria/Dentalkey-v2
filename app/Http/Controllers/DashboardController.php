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

        // 1. Block users with no recognised role immediately
        abort_unless($user?->hasAnyRole(['admin', 'staff', 'doctor', 'patient']), 403, 'You do not have access to the dashboard.');

        $isPatient = $user->hasRole('patient');
        $isDoctor = $user->hasRole('doctor');

        $startOfToday = now()->startOfDay();
        $endOfToday = now()->endOfDay();

        // 2. Patients only see their own appointments; doctors only see theirs
        $appointmentQuery = Appointment::query()
            ->when($isPatient, fn ($query) => $query->where('patient_id', $user->id))
            ->when($isDoctor, fn ($query) => $query->where('doctor_id', $user->doctor?->id));

        return Inertia::render('dashboard', [
            'isPatient' => $isPatient,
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
                'clinicians' => $isPatient ? 0 : Doctor::query()->count(),
                'services' => $isPatient ? 0 : Service::query()->count(),
            ],
            'todaySchedule' => (clone $appointmentQuery)
                ->with(['patient', 'doctor.user', 'service'])
                ->where('starts_at', '<=', $endOfToday)
                ->where('status', '!=', 'cancelled')
                ->orderBy('starts_at')
                ->get()
                ->map(fn (Appointment $appointment): array => $this->appointmentRow($appointment))
                ->all(),
            'upcomingAppointments' => (clone $appointmentQuery)
                ->with(['patient', 'doctor.user', 'service'])
                ->where('starts_at', '>=', now())
                ->where('status', 'confirmed')
                ->orderBy('starts_at')
                ->get()
                ->map(fn (Appointment $appointment): array => $this->appointmentRow($appointment))
                ->all(),
        ]);
    }

    /**
     * @return array{id: string, startsAt: string, endsAt: string, status: string, patient: string|null, clinician: string|null, service: string|null}
     */
    private function appointmentRow(Appointment $appointment): array
    {
        return [
            'id' => $appointment->id,
            'startsAt' => $appointment->starts_at->format('Y-m-d\TH:i:s'),
            'endsAt' => $appointment->ends_at->format('Y-m-d\TH:i:s'),
            'status' => $appointment->status,
            'patient' => $appointment->patient?->name,
            'clinician' => $appointment->doctor?->user?->name,
            'service' => $appointment->service?->name,
        ];
    }
}
