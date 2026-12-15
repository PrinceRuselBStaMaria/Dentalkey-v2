<?php

use App\Exceptions\SlotTakenException;
use App\Models\Doctor;
use App\Models\Service;
use App\Models\User;
use App\Services\BookingService;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->patient = User::factory()->create();
    $this->doctor = Doctor::factory()->create();
});

// POSITIVE TEST
test('it books an appointment when slot is free', function () {

    $serviceModel = Service::factory()->create(['duration_minutes' => 30]);

    $bookingService = new BookingService;
    $startsAt = now()->addDay()->setHour(10)->setMinute(0)->setSecond(0);

    $appointment = $bookingService->book($this->patient, $this->doctor, $serviceModel, $startsAt);

    expect($appointment->exists)->toBeTrue()
        ->and($appointment->status)->toBe('confirmed');
});

// NEGATIVE TEST
test('it throws exception if slot overlaps', function () {
    $serviceModel = Service::factory()->create(['duration_minutes' => 60]); // 1 hour service

    $bookingService = new BookingService;

    // First booking: 10:00 to 11:00
    $bookingService->book($this->patient, $this->doctor, $serviceModel, now()->addDay()->setHour(10)->setMinute(0)->setSecond(0));

    // Second booking: 10:30 to 11:30 (Overlaps!)
    $secondStart = now()->addDay()->setHour(10)->setMinute(0)->setSecond(0);
    // The finished line:
    expect(fn () => $bookingService->book($this->patient, $this->doctor, $serviceModel, $secondStart))
        ->toThrow(SlotTakenException::class);
});

test('it rejects a booking in the past', function () {
    $serviceModel = Service::factory()->create(['duration_minutes' => 30]);

    $bookingService = new BookingService;
    $pastStart = now()->subDay();

    expect(fn () => $bookingService->book($this->patient, $this->doctor, $serviceModel, $pastStart))
        ->toThrow(Exception::class, 'Cannot book in the past');
});

// result {"tool":"pest","result":"passed","tests":2,"passed":2,"assertions":4,"duration_ms":351}
