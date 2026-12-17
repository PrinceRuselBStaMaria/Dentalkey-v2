<?php

use App\Models\Appointment;
use App\Models\User;

beforeEach(function () {
    $this->travelTo('2026-12-17 10:00:00');
    $this->patient = User::factory()->create();
    $this->otherPatient = User::factory()->create();
});

test('a guest cannot cancel an appointment', function () {
    $appointment = Appointment::factory()->for($this->patient, 'patient')->create([
        'starts_at' => now()->addDays(2),
        'ends_at' => now()->addDays(2)->addMinutes(30),
    ]);

    $this->patch(route('bookings.cancel', $appointment))
        ->assertRedirect('/login');
});

test('a patient can cancel their own appointment more than 24 hours before it starts', function () {
    $appointment = Appointment::factory()->for($this->patient, 'patient')->create([
        'starts_at' => now()->addHours(25),
        'ends_at' => now()->addHours(25)->addMinutes(30),
        'status' => 'confirmed',
    ]);

    $this->actingAs($this->patient)
        ->from('/dashboard')
        ->patch(route('bookings.cancel', $appointment))
        ->assertRedirect('/dashboard')
        ->assertSessionHas('success');

    expect($appointment->fresh()->status)->toBe('cancelled');
});

test('a patient can cancel an appointment exactly 24 hours before it starts', function () {
    $appointment = Appointment::factory()->for($this->patient, 'patient')->create([
        'starts_at' => now()->addHours(24),
        'ends_at' => now()->addHours(24)->addMinutes(30),
        'status' => 'confirmed',
    ]);

    $this->actingAs($this->patient)
        ->from('/dashboard')
        ->patch(route('bookings.cancel', $appointment))
        ->assertRedirect('/dashboard');

    expect($appointment->fresh()->status)->toBe('cancelled');
});

test('a patient cannot cancel an appointment within 24 hours of its start', function () {
    $appointment = Appointment::factory()->for($this->patient, 'patient')->create([
        'starts_at' => now()->addHours(23),
        'ends_at' => now()->addHours(23)->addMinutes(30),
        'status' => 'confirmed',
    ]);

    $this->actingAs($this->patient)
        ->from('/dashboard')
        ->patch(route('bookings.cancel', $appointment))
        ->assertSessionHasErrors('appointment');

    expect($appointment->fresh()->status)->toBe('confirmed');
});

test('a patient cannot cancel another patient\'s appointment', function () {
    $appointment = Appointment::factory()->for($this->otherPatient, 'patient')->create([
        'starts_at' => now()->addDays(2),
        'ends_at' => now()->addDays(2)->addMinutes(30),
        'status' => 'confirmed',
    ]);

    $this->actingAs($this->patient)
        ->patch(route('bookings.cancel', $appointment))
        ->assertForbidden();

    expect($appointment->fresh()->status)->toBe('confirmed');
});

test('a patient cannot cancel an already cancelled appointment', function () {
    $appointment = Appointment::factory()->for($this->patient, 'patient')->create([
        'starts_at' => now()->addDays(2),
        'ends_at' => now()->addDays(2)->addMinutes(30),
        'status' => 'cancelled',
    ]);

    $this->actingAs($this->patient)
        ->from('/dashboard')
        ->patch(route('bookings.cancel', $appointment))
        ->assertSessionHasErrors('appointment');

    expect($appointment->fresh()->status)->toBe('cancelled');
});

test('a patient cannot cancel a completed appointment', function () {
    $appointment = Appointment::factory()->for($this->patient, 'patient')->create([
        'starts_at' => now()->addDays(2),
        'ends_at' => now()->addDays(2)->addMinutes(30),
        'status' => 'completed',
    ]);

    $this->actingAs($this->patient)
        ->from('/dashboard')
        ->patch(route('bookings.cancel', $appointment))
        ->assertSessionHasErrors('appointment');

    expect($appointment->fresh()->status)->toBe('completed');
});

test('a patient cannot cancel an appointment that has already started', function () {
    $appointment = Appointment::factory()->for($this->patient, 'patient')->create([
        'starts_at' => now()->subHour(),
        'ends_at' => now()->subMinutes(30),
        'status' => 'confirmed',
    ]);

    $this->actingAs($this->patient)
        ->from('/dashboard')
        ->patch(route('bookings.cancel', $appointment))
        ->assertSessionHasErrors('appointment');

    expect($appointment->fresh()->status)->toBe('confirmed');
});
