<?php

use App\Models\Doctor;
use App\Models\Service;
use App\Models\User;

test('a guest cannot book an appointment', function () {

    $response = $this->post('/bookings');          // send a POST request as a guest
    $response->assertRedirect('/login'); // expects a redirect to that URL

});
beforeEach(function () {
    $this->patient = User::factory()->create();
    $this->doctor = Doctor::factory()->create();
    $this->service = Service::factory()->create();
});

test('a logged-in patient can book an appointment', function () {
    // 1. create a patient, doctor and service (same as your beforeEach)

    $response = $this->actingAs($this->patient)->post('/bookings', [
        'doctor_id' => $this->doctor->id,
        'service_id' => $this->service->id,
        'starts_at' => now()->addDay()->setHour(10)->toDateTimeString(),
    ]);

    $response->assertRedirect();            // any redirect is fine for now
    $this->assertDatabaseHas('appointments', ['patient_id' => $this->patient->id]);
});

test('booking requires doctor, service and start time', function () {
    $this->actingAs($this->patient)->post('/bookings', [])
        ->assertSessionHasErrors(['doctor_id', 'service_id', 'starts_at']);
});

test('booking a taken slot shows an error instead of crashing', function () {
    $body = [
        'doctor_id' => $this->doctor->id,
        'service_id' => $this->service->id,
        'starts_at' => now()->addDay()->setHour(10)->toDateTimeString(),
    ];

    $this->actingAs($this->patient)->post('/bookings', $body);   // first booking

    $this->actingAs($this->patient)->post('/bookings', $body)    // same slot again
        ->assertSessionHasErrors(['starts_at']);
});

test('an unverified patient cannot book', function () {
    $unverified = User::factory()->unverified()->create();

    $this->actingAs($unverified)->post('/bookings', [
        'doctor_id' => $this->doctor->id,
        'service_id' => $this->service->id,
        'starts_at' => now()->addDay()->setHour(10)->toDateTimeString(),
    ])->assertRedirect(route('verification.notice'));
});

test('a successful booking flashes a success message', function () {
    $this->actingAs($this->patient)->post('/bookings', [
        'doctor_id' => $this->doctor->id,
        'service_id' => $this->service->id,
        'starts_at' => now()->addDay()->setHour(10)->toDateTimeString(),
    ])->assertSessionHas('success');
});
