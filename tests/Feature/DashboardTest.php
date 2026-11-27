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

test('patients cannot visit the clinic dashboard', function () {
    Role::firstOrCreate(['name' => 'patient']);

    $user = User::factory()->create();
    $user->assignRole('patient');

    $this->actingAs($user)
        ->get('/dashboard')
        ->assertStatus(403);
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
