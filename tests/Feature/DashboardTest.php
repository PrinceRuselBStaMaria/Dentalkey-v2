<?php

use App\Models\Appointment;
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
