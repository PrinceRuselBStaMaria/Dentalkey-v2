<?php

use App\Models\Doctor;
use App\Models\Role;
use App\Models\Service;
use App\Models\User;
use App\Services\BookingService;
use Inertia\Testing\AssertableInertia as Assert;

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

test('a patient sees booking options on the booking page', function () {
    Role::firstOrCreate(['name' => 'patient', 'guard_name' => 'web']);
    $this->patient->assignRole('patient');
    $this->actingAs($this->patient)->get('/bookings/create')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('bookings/create')
            ->has('doctors', 1)
            ->has('services', 1)
            ->where('doctors.0.name', $this->doctor->user->name));
});

test('availability lists free slots and hides booked ones', function () {
    $monday = now()->next(Carbon\Carbon::MONDAY)->startOfDay();
    $service = Service::factory()->create(['duration_minutes' => 60]);

    $this->doctor->schedules()->create([
        'day_of_week' => 1,
        'start_time' => '09:00',
        'end_time' => '12:00',
    ]);

    // someone already booked 10:00
    app(BookingService::class)->book(
        $this->patient, $this->doctor, $service, $monday->copy()->setTime(10, 0)
    );

    $this->actingAs($this->patient)->getJson('/availability?'.http_build_query([
        'doctor_id' => $this->doctor->id,
        'service_id' => $service->id,
        'date' => $monday->toDateString(),
    ]))
        ->assertOk()
        ->assertExactJson(['slots' => ['09:00', '11:00']]);
});
