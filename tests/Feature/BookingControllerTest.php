<?php

use App\Models\Doctor;
use App\Models\Service;
use App\Models\User;

test('a guest cannot book an appointment' ,function(){

    $response = $this->post('/bookings');          // send a POST request as a guest
    $response->assertRedirect('/login'); // expects a redirect to that URL
    
});

test('a logged-in patient can book an appointment', function () {
    // 1. create a patient, doctor and service (same as your beforeEach)
    $patient = User::factory()->create();
    $doctor = Doctor::factory()->create();
    $service = Service::factory()->create();
    $response = $this->actingAs($patient)->post('/bookings', [
        'doctor_id'  => $doctor->id,
        'service_id' => $service->id,
        'starts_at'  => now()->addDay()->setHour(10)->toDateTimeString(),
    ]);

    $response->assertRedirect();            // any redirect is fine for now
    $this->assertDatabaseHas('appointments', ['patient_id' => $patient->id]);
});