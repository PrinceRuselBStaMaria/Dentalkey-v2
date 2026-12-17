<?php

use App\Models\Appointment;
use App\Models\BlockedTime;
use App\Models\Doctor;
use App\Models\Service;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Support\Str;

test('a guest cannot access availability', function () {
    $response = $this->get('availability');          // send a GET request as a guest
    $response->assertRedirect('/login'); // expects a redirect to that URL
});

test('availability requires a doctor, service and date', function () {
    $patient = User::factory()->create();

    $this->actingAs($patient)->getJson('/availability')
        ->assertUnprocessable()
        ->assertJsonValidationErrors(['doctor_id', 'service_id', 'date']);
});

test('availability rejects a date in the past', function () {
    $patient = User::factory()->create();
    $doctor = Doctor::factory()->create();
    $service = Service::factory()->create();

    $this->actingAs($patient)->getJson('/availability?'.http_build_query([
        'doctor_id' => $doctor->id,
        'service_id' => $service->id,
        'date' => now()->subDay()->toDateString(),
    ]))
        ->assertUnprocessable()
        ->assertJsonValidationErrors(['date']);
});

test('availability rejects unknown doctor and service', function () {
    $patient = User::factory()->create();

    $this->actingAs($patient)->getJson('/availability?'.http_build_query([
        'doctor_id' => Str::uuid()->toString(),
        'service_id' => Str::uuid()->toString(),
        'date' => now()->addDay()->toDateString(),
    ]))
        ->assertUnprocessable()
        ->assertJsonValidationErrors(['doctor_id', 'service_id']);
});

test('availability returns no slots when the doctor has no schedule', function () {
    $patient = User::factory()->create();
    $doctor = Doctor::factory()->create();
    $service = Service::factory()->create();
    $date = now()->next(Carbon::MONDAY)->toDateString();

    $this->actingAs($patient)->getJson('/availability?'.http_build_query([
        'doctor_id' => $doctor->id,
        'service_id' => $service->id,
        'date' => $date,
    ]))
        ->assertOk()
        ->assertJsonPath('slots', []);
});

test('availability hides times that already passed today', function () {
    $this->travelTo('2026-12-16 10:00:00'); // Wednesday

    $patient = User::factory()->create();
    $doctor = Doctor::factory()->create();
    $service = Service::factory()->create(['duration_minutes' => 30]);
    $doctor->schedules()->create([
        'day_of_week' => Carbon::WEDNESDAY,
        'start_time' => '09:00',
        'end_time' => '12:00',
    ]);

    $this->actingAs($patient)->getJson('/availability?'.http_build_query([
        'doctor_id' => $doctor->id,
        'service_id' => $service->id,
        'date' => '2026-12-16',
    ]))
        ->assertOk()
        ->assertJsonPath('slots', ['10:30', '11:00', '11:30']);
});

test('availability hides times that already passed in the clinic timezone', function () {
    $this->travelTo(Carbon::parse('2026-12-17 15:00:00', 'Asia/Manila')); // Thursday

    $patient = User::factory()->create();
    $doctor = Doctor::factory()->create();
    $service = Service::factory()->create(['duration_minutes' => 30]);
    $doctor->schedules()->create([
        'day_of_week' => Carbon::THURSDAY,
        'start_time' => '09:00',
        'end_time' => '17:00',
    ]);

    $this->actingAs($patient)->getJson('/availability?'.http_build_query([
        'doctor_id' => $doctor->id,
        'service_id' => $service->id,
        'date' => '2026-12-17',
    ]))
        ->assertOk()
        ->assertJsonPath('slots', ['15:30', '16:00', '16:30']);
});

test('availability ignores cancelled appointments', function () {
    $patient = User::factory()->create();
    $doctor = Doctor::factory()->create();
    $service = Service::factory()->create(['duration_minutes' => 30]);
    $monday = now()->next(Carbon::MONDAY)->startOfDay();

    $doctor->schedules()->create([
        'day_of_week' => Carbon::MONDAY,
        'start_time' => '09:00',
        'end_time' => '11:00',
    ]);

    Appointment::factory()->create([
        'doctor_id' => $doctor->id,
        'service_id' => $service->id,
        'starts_at' => $monday->copy()->setTime(9, 0),
        'ends_at' => $monday->copy()->setTime(9, 30),
        'status' => 'cancelled',
    ]);

    $this->actingAs($patient)->getJson('/availability?'.http_build_query([
        'doctor_id' => $doctor->id,
        'service_id' => $service->id,
        'date' => $monday->toDateString(),
    ]))
        ->assertOk()
        ->assertJsonPath('slots', ['09:00', '09:30', '10:00', '10:30']);
});

test('availability does not hide slots booked with another doctor', function () {
    $patient = User::factory()->create();
    $doctor = Doctor::factory()->create();
    $otherDoctor = Doctor::factory()->create();
    $service = Service::factory()->create(['duration_minutes' => 30]);
    $monday = now()->next(Carbon::MONDAY)->startOfDay();

    $doctor->schedules()->create([
        'day_of_week' => Carbon::MONDAY,
        'start_time' => '09:00',
        'end_time' => '11:00',
    ]);

    Appointment::factory()->create([
        'doctor_id' => $otherDoctor->id,
        'service_id' => $service->id,
        'starts_at' => $monday->copy()->setTime(9, 0),
        'ends_at' => $monday->copy()->setTime(9, 30),
    ]);

    $this->actingAs($patient)->getJson('/availability?'.http_build_query([
        'doctor_id' => $doctor->id,
        'service_id' => $service->id,
        'date' => $monday->toDateString(),
    ]))
        ->assertOk()
        ->assertJsonPath('slots', ['09:00', '09:30', '10:00', '10:30']);
});

test('availability hides slots blocked by the doctor', function () {
    $patient = User::factory()->create();
    $doctor = Doctor::factory()->create();
    $service = Service::factory()->create(['duration_minutes' => 30]);
    $monday = now()->next(Carbon::MONDAY)->startOfDay();

    $doctor->schedules()->create([
        'day_of_week' => Carbon::MONDAY,
        'start_time' => '09:00',
        'end_time' => '11:00',
    ]);

    BlockedTime::factory()->create([
        'doctor_id' => $doctor->id,
        'starts_at' => $monday->copy()->setTime(9, 30),
        'ends_at' => $monday->copy()->setTime(10, 0),
        'reason' => 'Training',
    ]);

    $this->actingAs($patient)->getJson('/availability?'.http_build_query([
        'doctor_id' => $doctor->id,
        'service_id' => $service->id,
        'date' => $monday->toDateString(),
    ]))
        ->assertOk()
        ->assertJsonPath('slots', ['09:00', '10:00', '10:30']);
});

test('availability hides slots blocked for the whole clinic', function () {
    $patient = User::factory()->create();
    $doctor = Doctor::factory()->create();
    $service = Service::factory()->create(['duration_minutes' => 30]);
    $monday = now()->next(Carbon::MONDAY)->startOfDay();

    $doctor->schedules()->create([
        'day_of_week' => Carbon::MONDAY,
        'start_time' => '09:00',
        'end_time' => '11:00',
    ]);

    BlockedTime::factory()->create([
        'doctor_id' => null,
        'starts_at' => $monday->copy()->setTime(9, 30),
        'ends_at' => $monday->copy()->setTime(10, 0),
        'reason' => 'Clinic meeting',
    ]);

    $this->actingAs($patient)->getJson('/availability?'.http_build_query([
        'doctor_id' => $doctor->id,
        'service_id' => $service->id,
        'date' => $monday->toDateString(),
    ]))
        ->assertOk()
        ->assertJsonPath('slots', ['09:00', '10:00', '10:30']);
});

test('availability hides slots that partly overlap a blocked time', function () {
    $patient = User::factory()->create();
    $doctor = Doctor::factory()->create();
    $service = Service::factory()->create(['duration_minutes' => 30]);
    $monday = now()->next(Carbon::MONDAY)->startOfDay();

    $doctor->schedules()->create([
        'day_of_week' => Carbon::MONDAY,
        'start_time' => '09:00',
        'end_time' => '11:00',
    ]);

    BlockedTime::factory()->create([
        'doctor_id' => $doctor->id,
        'starts_at' => $monday->copy()->setTime(9, 15),
        'ends_at' => $monday->copy()->setTime(9, 45),
    ]);

    $this->actingAs($patient)->getJson('/availability?'.http_build_query([
        'doctor_id' => $doctor->id,
        'service_id' => $service->id,
        'date' => $monday->toDateString(),
    ]))
        ->assertOk()
        ->assertJsonPath('slots', ['10:00', '10:30']);
});

test('availability returns a signed token for each available slot', function () {
    $patient = User::factory()->create();
    $doctor = Doctor::factory()->create();
    $service = Service::factory()->create(['duration_minutes' => 30]);
    $monday = now()->next(Carbon::MONDAY)->startOfDay();

    $doctor->schedules()->create([
        'day_of_week' => Carbon::MONDAY,
        'start_time' => '09:00',
        'end_time' => '10:00',
    ]);

    $response = $this->actingAs($patient)->getJson('/availability?'.http_build_query([
        'doctor_id' => $doctor->id,
        'service_id' => $service->id,
        'date' => $monday->toDateString(),
    ]));

    $response->assertOk()
        ->assertJsonPath('slots', ['09:00', '09:30'])
        ->assertJsonStructure(['slot_tokens' => ['09:00', '09:30']]);

    $tokens = $response->json('slot_tokens');

    expect($tokens['09:00'])->toBeString()->not->toBeEmpty();
    expect($tokens['09:30'])->toBeString()->not->toBeEmpty();
    expect($tokens['09:00'])->not->toBe($tokens['09:30']);
});

test('availability stops generating slots at the end of the schedule window', function () {
    $patient = User::factory()->create();
    $doctor = Doctor::factory()->create();
    $service = Service::factory()->create(['duration_minutes' => 30]);
    $monday = now()->next(Carbon::MONDAY)->startOfDay();

    $doctor->schedules()->create([
        'day_of_week' => Carbon::MONDAY,
        'start_time' => '09:00',
        'end_time' => '10:00',
    ]);

    $this->actingAs($patient)->getJson('/availability?'.http_build_query([
        'doctor_id' => $doctor->id,
        'service_id' => $service->id,
        'date' => $monday->toDateString(),
    ]))
        ->assertOk()
        ->assertJsonPath('slots', ['09:00', '09:30']);
});
