<?php

use App\Models\BlockedTime;
use App\Models\Doctor;
use App\Models\Role;
use App\Models\Service;
use App\Models\User;
use App\Services\BookingService;
use Illuminate\Support\Facades\DB;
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
    Role::firstOrCreate(['name' => 'doctor', 'guard_name' => 'web']);
    $this->patient->assignRole('patient');
    $this->doctor->user->assignRole('doctor');

    $this->actingAs($this->patient)->get('/bookings/create')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('bookings/create')
            ->has('doctors', 1)
            ->has('services', 1)
            ->where('doctors.0.name', $this->doctor->user->name));
});

test('only user accounts with the doctor role appear in the booking dropdown', function () {
    Role::firstOrCreate(['name' => 'patient', 'guard_name' => 'web']);
    Role::firstOrCreate(['name' => 'doctor', 'guard_name' => 'web']);
    $this->patient->assignRole('patient');
    $this->doctor->user->assignRole('doctor');

    $staffDoctor = Doctor::factory()->create();
    $staffDoctor->user->assignRole('patient');

    $this->actingAs($this->patient)->get('/bookings/create')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('bookings/create')
            ->has('doctors', 1)
            ->where('doctors.0.id', $this->doctor->id)
            ->where('doctors.0.name', $this->doctor->user->name));
});

test('a guest cannot view the booking form', function () {
    $this->get('/bookings/create')->assertRedirect('/login');
});

test('booking rejects a start time in the past', function () {
    $this->actingAs($this->patient)->post('/bookings', [
        'doctor_id' => $this->doctor->id,
        'service_id' => $this->service->id,
        'starts_at' => now()->subHour()->toDateTimeString(),
    ])->assertSessionHasErrors(['starts_at']);

    $this->assertDatabaseCount('appointments', 0);
});

test('booking rejects a time that already passed in the clinic timezone', function () {
    $this->travelTo(Carbon\Carbon::parse('2026-12-17 15:00:00', 'Asia/Manila'));

    $this->actingAs($this->patient)->post('/bookings', [
        'doctor_id' => $this->doctor->id,
        'service_id' => $this->service->id,
        'starts_at' => '2026-12-17T10:00:00',
    ])->assertSessionHasErrors(['starts_at']);

    $this->assertDatabaseCount('appointments', 0);
});

test('booking rejects unknown doctor and service', function () {
    $this->actingAs($this->patient)->post('/bookings', [
        'doctor_id' => '00000000-0000-0000-0000-000000000000',
        'service_id' => '00000000-0000-0000-0000-000000000000',
        'starts_at' => now()->addDay()->toDateTimeString(),
    ])->assertSessionHasErrors(['doctor_id', 'service_id']);
});

test('a successful booking stores the chosen doctor and service', function () {
    $service = Service::factory()->create(['duration_minutes' => 45]);

    $this->actingAs($this->patient)->post('/bookings', [
        'doctor_id' => $this->doctor->id,
        'service_id' => $service->id,
        'starts_at' => now()->addDay()->setHour(10)->toDateTimeString(),
    ])->assertRedirect('/dashboard');

    $this->assertDatabaseHas('appointments', [
        'patient_id' => $this->patient->id,
        'doctor_id' => $this->doctor->id,
        'service_id' => $service->id,
        'status' => 'confirmed',
    ]);
});

test('booking rejects a time outside the doctor schedule', function () {
    $monday = now()->next(Carbon\Carbon::MONDAY)->setTime(14, 0);

    $this->doctor->schedules()->create([
        'day_of_week' => Carbon\Carbon::MONDAY,
        'start_time' => '09:00',
        'end_time' => '12:00',
    ]);

    $this->actingAs($this->patient)->post('/bookings', [
        'doctor_id' => $this->doctor->id,
        'service_id' => $this->service->id,
        'starts_at' => $monday->toDateTimeString(),
    ])->assertSessionHasErrors(['starts_at']);

    $this->assertDatabaseCount('appointments', 0);
});

test('booking rejects a day the doctor does not work', function () {
    $tuesday = now()->next(Carbon\Carbon::MONDAY)->addDay()->setTime(10, 0);

    $this->doctor->schedules()->create([
        'day_of_week' => Carbon\Carbon::MONDAY,
        'start_time' => '09:00',
        'end_time' => '12:00',
    ]);

    $this->actingAs($this->patient)->post('/bookings', [
        'doctor_id' => $this->doctor->id,
        'service_id' => $this->service->id,
        'starts_at' => $tuesday->toDateTimeString(),
    ])->assertSessionHasErrors(['starts_at']);

    $this->assertDatabaseCount('appointments', 0);
});

test('booking rejects a service that does not fit before the schedule ends', function () {
    $service = Service::factory()->create(['duration_minutes' => 60]);
    $monday = now()->next(Carbon\Carbon::MONDAY)->setTime(9, 30);

    $this->doctor->schedules()->create([
        'day_of_week' => Carbon\Carbon::MONDAY,
        'start_time' => '09:00',
        'end_time' => '10:00',
    ]);

    $this->actingAs($this->patient)->post('/bookings', [
        'doctor_id' => $this->doctor->id,
        'service_id' => $service->id,
        'starts_at' => $monday->toDateTimeString(),
    ])->assertSessionHasErrors(['starts_at']);

    $this->assertDatabaseCount('appointments', 0);
});

test('booking rejects a time that overlaps a blocked time', function () {
    $monday = now()->next(Carbon\Carbon::MONDAY)->setTime(10, 0);

    $this->doctor->schedules()->create([
        'day_of_week' => Carbon\Carbon::MONDAY,
        'start_time' => '09:00',
        'end_time' => '12:00',
    ]);

    BlockedTime::factory()->create([
        'doctor_id' => $this->doctor->id,
        'starts_at' => $monday->copy()->setTime(10, 0),
        'ends_at' => $monday->copy()->setTime(11, 0),
        'reason' => 'Training',
    ]);

    $this->actingAs($this->patient)->post('/bookings', [
        'doctor_id' => $this->doctor->id,
        'service_id' => $this->service->id,
        'starts_at' => $monday->toDateTimeString(),
    ])->assertSessionHasErrors(['starts_at']);

    $this->assertDatabaseCount('appointments', 0);
});

test('booking rejects a time during a clinic-wide block', function () {
    $monday = now()->next(Carbon\Carbon::MONDAY)->setTime(10, 0);

    $this->doctor->schedules()->create([
        'day_of_week' => Carbon\Carbon::MONDAY,
        'start_time' => '09:00',
        'end_time' => '12:00',
    ]);

    BlockedTime::factory()->create([
        'doctor_id' => null,
        'starts_at' => $monday->copy()->setTime(10, 0),
        'ends_at' => $monday->copy()->setTime(11, 0),
        'reason' => 'Clinic meeting',
    ]);

    $this->actingAs($this->patient)->post('/bookings', [
        'doctor_id' => $this->doctor->id,
        'service_id' => $this->service->id,
        'starts_at' => $monday->toDateTimeString(),
    ])->assertSessionHasErrors(['starts_at']);

    $this->assertDatabaseCount('appointments', 0);
});

test('a patient can book using a slot token from availability', function () {
    $monday = now()->next(Carbon\Carbon::MONDAY)->startOfDay();
    $service = Service::factory()->create(['duration_minutes' => 30]);

    $this->doctor->schedules()->create([
        'day_of_week' => Carbon\Carbon::MONDAY,
        'start_time' => '09:00',
        'end_time' => '10:00',
    ]);

    $tokens = $this->actingAs($this->patient)->getJson('/availability?'.http_build_query([
        'doctor_id' => $this->doctor->id,
        'service_id' => $service->id,
        'date' => $monday->toDateString(),
    ]))->assertOk()->json('slot_tokens');

    $this->actingAs($this->patient)->post('/bookings', [
        'slot_token' => $tokens['09:00'],
    ])->assertRedirect('/dashboard')->assertSessionHas('success');

    $this->assertDatabaseHas('appointments', [
        'patient_id' => $this->patient->id,
        'doctor_id' => $this->doctor->id,
        'service_id' => $service->id,
        'starts_at' => $monday->copy()->setTime(9, 0)->toDateTimeString(),
        'status' => 'confirmed',
    ]);
});

test('booking rejects a tampered slot token', function () {
    $monday = now()->next(Carbon\Carbon::MONDAY)->startOfDay();
    $service = Service::factory()->create(['duration_minutes' => 30]);

    $this->doctor->schedules()->create([
        'day_of_week' => Carbon\Carbon::MONDAY,
        'start_time' => '09:00',
        'end_time' => '10:00',
    ]);

    $tokens = $this->actingAs($this->patient)->getJson('/availability?'.http_build_query([
        'doctor_id' => $this->doctor->id,
        'service_id' => $service->id,
        'date' => $monday->toDateString(),
    ]))->assertOk()->json('slot_tokens');

    $this->actingAs($this->patient)->post('/bookings', [
        'slot_token' => $tokens['09:00'].'tampered',
    ])->assertSessionHasErrors(['slot_token']);

    $this->assertDatabaseCount('appointments', 0);
});

test('booking with a slot token does not re-query schedules or blocked times', function () {
    $monday = now()->next(Carbon\Carbon::MONDAY)->startOfDay();
    $service = Service::factory()->create(['duration_minutes' => 30]);

    $this->doctor->schedules()->create([
        'day_of_week' => Carbon\Carbon::MONDAY,
        'start_time' => '09:00',
        'end_time' => '10:00',
    ]);

    $tokens = $this->actingAs($this->patient)->getJson('/availability?'.http_build_query([
        'doctor_id' => $this->doctor->id,
        'service_id' => $service->id,
        'date' => $monday->toDateString(),
    ]))->assertOk()->json('slot_tokens');

    $queries = [];
    DB::listen(function ($query) use (&$queries) {
        $queries[] = $query->sql;
    });

    $this->actingAs($this->patient)->post('/bookings', [
        'slot_token' => $tokens['09:00'],
    ])->assertRedirect('/dashboard');

    expect(collect($queries)->contains(
        fn (string $sql) => str_contains($sql, 'doctor_schedules')
            || str_contains($sql, 'blocked_times')
    ))->toBeFalse();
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
        ->assertJsonPath('slots', ['09:00', '11:00']);
});
