<?php

use App\Models\Appointment;
use App\Models\Doctor;
use App\Models\Role;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('guests are redirected to the login page', function () {
    $response = $this->get(route('dashboard'));
    $response->assertRedirect(route('login'));
});

test('users without a role cannot view clinic-wide dashboard data', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    $response = $this->get(route('dashboard'));
    $response->assertForbidden();
});

test('patients can visit their own dashboard', function () {
    Role::firstOrCreate(['name' => 'patient', 'guard_name' => 'web']);

    $user = User::factory()->create();
    $user->assignRole('patient');

    $this->actingAs($user)
        ->get('/dashboard')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('dashboard')
            ->where('isPatient', true)
        );
});

test('patients only see their own appointments', function () {
    Role::firstOrCreate(['name' => 'patient', 'guard_name' => 'web']);

    $patient = User::factory()->create();
    $patient->assignRole('patient');

    $otherPatient = User::factory()->create();

    Appointment::factory()->for($patient, 'patient')->create([
        'starts_at' => now()->setTime(10, 0),
        'ends_at' => now()->setTime(10, 30),
    ]);

    Appointment::factory()->for($otherPatient, 'patient')->create([
        'starts_at' => now()->setTime(11, 0),
        'ends_at' => now()->setTime(11, 30),
    ]);

    $response = $this->actingAs($patient)->get(route('dashboard'));

    $response->assertInertia(fn (Assert $page) => $page
        ->component('dashboard')
        ->where('isPatient', true)
        ->where('stats.appointmentsToday', 1)
        ->where('stats.clinicians', 0)
        ->where('stats.services', 0)
        ->has('todaySchedule', 1)
    );
});

test('authenticated users with a role can visit the dashboard', function () {
    // Change to admin
    Role::firstOrCreate(['name' => 'admin', 'guard_name' => 'web']);
    $user = User::factory()->create();
    $user->assignRole('admin');

    $this->actingAs($user);

    $response = $this->get(route('dashboard'));
    $response->assertOk();
});

test('the dashboard summarises the clinic day', function () {
    Role::firstOrCreate(['name' => 'admin', 'guard_name' => 'web']);
    $user = User::factory()->create();
    $user->assignRole('admin');
    $this->actingAs($user);

    Appointment::factory()->create([
        'starts_at' => now()->setTime(10, 0),
        'ends_at' => now()->setTime(10, 30),
    ]);

    Appointment::factory()->create([
        'starts_at' => now()->addDays(2)->setTime(14, 0),
        'ends_at' => now()->addDays(2)->setTime(14, 30),
    ]);

    $response = $this->get(route('dashboard'));

    $response->assertInertia(fn (Assert $page) => $page
        ->component('dashboard')
        ->where('stats.appointmentsToday', 1)
        ->where('stats.clinicians', 2)
        ->has('todaySchedule', 1)
        ->where('todaySchedule.0.service', fn ($service) => is_string($service))
    );
});

test('admins see every patient\'s appointments on the dashboard', function () {
    Role::firstOrCreate(['name' => 'admin', 'guard_name' => 'web']);
    $admin = User::factory()->create();
    $admin->assignRole('admin');
    $firstPatient = User::factory()->create();
    $secondPatient = User::factory()->create();

    Appointment::factory()->for($firstPatient, 'patient')->create([
        'starts_at' => now()->setTime(10, 0),
        'ends_at' => now()->setTime(10, 30),
    ]);

    Appointment::factory()->for($secondPatient, 'patient')->create([
        'starts_at' => now()->setTime(11, 0),
        'ends_at' => now()->setTime(11, 30),
    ]);

    $this->actingAs($admin)->get(route('dashboard'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('dashboard')
            ->where('isPatient', false)
            ->where('stats.appointmentsToday', 2)
            ->has('todaySchedule', 2)
            ->where('todaySchedule.0.patient', $firstPatient->name)
            ->where('todaySchedule.1.patient', $secondPatient->name)
        );
});

test('doctors only see their own appointments in today\'s schedule', function () {
    $this->travelTo('2026-12-16 08:00:00');

    Role::firstOrCreate(['name' => 'doctor', 'guard_name' => 'web']);
    $doctorUser = User::factory()->create(['name' => 'Dr. Elena Vance']);
    $doctorUser->assignRole('doctor');
    $doctor = Doctor::factory()->for($doctorUser, 'user')->create();

    $otherDoctorUser = User::factory()->create(['name' => 'Dr. Marcus Chen']);
    $otherDoctorUser->assignRole('doctor');
    $otherDoctor = Doctor::factory()->for($otherDoctorUser, 'user')->create();

    $ownPatient = User::factory()->create(['name' => 'Jordan Taylor']);
    $otherPatient = User::factory()->create(['name' => 'Samira Patel']);

    Appointment::factory()->for($ownPatient, 'patient')->create([
        'doctor_id' => $doctor->id,
        'starts_at' => now()->setTime(10, 0),
        'ends_at' => now()->setTime(10, 30),
    ]);

    Appointment::factory()->for($otherPatient, 'patient')->create([
        'doctor_id' => $otherDoctor->id,
        'starts_at' => now()->setTime(11, 0),
        'ends_at' => now()->setTime(11, 30),
    ]);

    $this->actingAs($doctorUser)->get(route('dashboard'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('dashboard')
            ->has('todaySchedule', 1)
            ->where('todaySchedule.0.patient', 'Jordan Taylor')
            ->where('todaySchedule.0.clinician', 'Dr. Elena Vance')
            ->where('todaySchedule.0.service', fn ($service) => is_string($service))
        );
});

test('doctors only see their own appointments in the dashboard stats', function () {
    $this->travelTo('2026-12-16 08:00:00');

    Role::firstOrCreate(['name' => 'doctor', 'guard_name' => 'web']);
    $doctorUser = User::factory()->create();
    $doctorUser->assignRole('doctor');
    $doctor = Doctor::factory()->for($doctorUser, 'user')->create();

    $otherDoctorUser = User::factory()->create();
    $otherDoctorUser->assignRole('doctor');
    $otherDoctor = Doctor::factory()->for($otherDoctorUser, 'user')->create();

    Appointment::factory()->create([
        'doctor_id' => $doctor->id,
        'starts_at' => now()->setTime(10, 0),
        'ends_at' => now()->setTime(10, 30),
        'status' => 'confirmed',
    ]);

    Appointment::factory()->create([
        'doctor_id' => $doctor->id,
        'starts_at' => now()->subDays(3)->setTime(10, 0),
        'ends_at' => now()->subDays(3)->setTime(10, 30),
        'status' => 'completed',
    ]);

    Appointment::factory()->create([
        'doctor_id' => $otherDoctor->id,
        'starts_at' => now()->setTime(11, 0),
        'ends_at' => now()->setTime(11, 30),
        'status' => 'confirmed',
    ]);

    Appointment::factory()->create([
        'doctor_id' => $otherDoctor->id,
        'starts_at' => now()->subDays(4)->setTime(11, 0),
        'ends_at' => now()->subDays(4)->setTime(11, 30),
        'status' => 'completed',
    ]);

    $this->actingAs($doctorUser)->get(route('dashboard'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('dashboard')
            ->where('stats.appointmentsToday', 1)
            ->where('stats.upcomingThisWeek', 1)
            ->where('stats.completedThisMonth', 1)
        );
});

test('doctor users without a doctor profile see no clinic appointments', function () {
    $this->travelTo('2026-12-16 08:00:00');

    Role::firstOrCreate(['name' => 'doctor', 'guard_name' => 'web']);
    $doctorUser = User::factory()->create();
    $doctorUser->assignRole('doctor');

    Appointment::factory()->create([
        'starts_at' => now()->setTime(10, 0),
        'ends_at' => now()->setTime(10, 30),
    ]);

    $this->actingAs($doctorUser)->get(route('dashboard'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('dashboard')
            ->where('stats.appointmentsToday', 0)
            ->has('todaySchedule', 0)
        );
});

test('cancelled appointments are left out of the day schedule', function () {
    Role::firstOrCreate(['name' => 'staff', 'guard_name' => 'web']);
    $user = User::factory()->create();
    $user->assignRole('staff');
    $this->actingAs($user);

    Appointment::factory()->create([
        'starts_at' => now()->setTime(10, 0),
        'ends_at' => now()->setTime(10, 30),
        'status' => 'cancelled',
    ]);

    $response = $this->get(route('dashboard'));

    $response->assertInertia(fn (Assert $page) => $page
        ->where('stats.appointmentsToday', 1)
        ->has('todaySchedule', 0)
    );
});

test('dashboard returns appointment times as clinic wall-clock times without a timezone offset', function () {
    $this->travelTo('2026-12-16 08:00:00');

    Role::firstOrCreate(['name' => 'admin', 'guard_name' => 'web']);
    $admin = User::factory()->create();
    $admin->assignRole('admin');

    Appointment::factory()->create([
        'starts_at' => now()->setTime(10, 0),
        'ends_at' => now()->setTime(10, 30),
    ]);

    $this->actingAs($admin)->get(route('dashboard'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->has('todaySchedule', 1)
            ->where('todaySchedule.0.startsAt', '2026-12-16T10:00:00')
            ->where('todaySchedule.0.endsAt', '2026-12-16T10:30:00')
        );
});

test('patients see only their own confirmed upcoming appointments', function () {
    $this->travelTo('2026-12-16 08:00:00');

    Role::firstOrCreate(['name' => 'patient', 'guard_name' => 'web']);
    $patient = User::factory()->create();
    $patient->assignRole('patient');
    $otherPatient = User::factory()->create();

    $later = Appointment::factory()->for($patient, 'patient')->create([
        'starts_at' => now()->addDays(2)->setTime(14, 0),
        'ends_at' => now()->addDays(2)->setTime(14, 30),
        'status' => 'confirmed',
    ]);

    $sooner = Appointment::factory()->for($patient, 'patient')->create([
        'starts_at' => now()->addDay()->setTime(9, 0),
        'ends_at' => now()->addDay()->setTime(9, 30),
        'status' => 'confirmed',
    ]);

    // A later appointment today is upcoming too, even though it is also in todaySchedule.
    $today = Appointment::factory()->for($patient, 'patient')->create([
        'starts_at' => now()->setTime(16, 0),
        'ends_at' => now()->setTime(16, 30),
        'status' => 'confirmed',
    ]);

    // Excluded: another patient, past, cancelled, completed.
    Appointment::factory()->for($otherPatient, 'patient')->create([
        'starts_at' => now()->addDay()->setTime(10, 0),
        'ends_at' => now()->addDay()->setTime(10, 30),
        'status' => 'confirmed',
    ]);

    Appointment::factory()->for($patient, 'patient')->create([
        'starts_at' => now()->subDay()->setTime(10, 0),
        'ends_at' => now()->subDay()->setTime(10, 30),
        'status' => 'confirmed',
    ]);

    Appointment::factory()->for($patient, 'patient')->create([
        'starts_at' => now()->addDay()->setTime(11, 0),
        'ends_at' => now()->addDay()->setTime(11, 30),
        'status' => 'cancelled',
    ]);

    Appointment::factory()->for($patient, 'patient')->create([
        'starts_at' => now()->addDay()->setTime(12, 0),
        'ends_at' => now()->addDay()->setTime(12, 30),
        'status' => 'completed',
    ]);

    $this->actingAs($patient)->get(route('dashboard'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('dashboard')
            ->has('upcomingAppointments', 3)
            ->where('upcomingAppointments.0.id', $today->id)
            ->where('upcomingAppointments.0.startsAt', '2026-12-16T16:00:00')
            ->where('upcomingAppointments.0.endsAt', '2026-12-16T16:30:00')
            ->where('upcomingAppointments.0.status', 'confirmed')
            ->where('upcomingAppointments.0.clinician', fn ($value) => is_string($value))
            ->where('upcomingAppointments.0.service', fn ($value) => is_string($value))
            ->where('upcomingAppointments.1.id', $sooner->id)
            ->where('upcomingAppointments.1.startsAt', '2026-12-17T09:00:00')
            ->where('upcomingAppointments.2.id', $later->id)
        );
});

test('doctors see only their own confirmed upcoming appointments', function () {
    $this->travelTo('2026-12-16 08:00:00');

    Role::firstOrCreate(['name' => 'doctor', 'guard_name' => 'web']);
    $doctorUser = User::factory()->create();
    $doctorUser->assignRole('doctor');
    $doctor = Doctor::factory()->for($doctorUser, 'user')->create();

    $otherDoctorUser = User::factory()->create();
    $otherDoctorUser->assignRole('doctor');
    $otherDoctor = Doctor::factory()->for($otherDoctorUser, 'user')->create();

    $own = Appointment::factory()->create([
        'doctor_id' => $doctor->id,
        'starts_at' => now()->addDay()->setTime(10, 0),
        'ends_at' => now()->addDay()->setTime(10, 30),
        'status' => 'confirmed',
    ]);

    Appointment::factory()->create([
        'doctor_id' => $doctor->id,
        'starts_at' => now()->addDay()->setTime(10, 30),
        'ends_at' => now()->addDay()->setTime(11, 0),
        'status' => 'cancelled',
    ]);

    Appointment::factory()->create([
        'doctor_id' => $otherDoctor->id,
        'starts_at' => now()->addDay()->setTime(11, 0),
        'ends_at' => now()->addDay()->setTime(11, 30),
        'status' => 'confirmed',
    ]);

    $this->actingAs($doctorUser)->get(route('dashboard'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('dashboard')
            ->has('upcomingAppointments', 1)
            ->where('upcomingAppointments.0.id', $own->id)
        );
});
