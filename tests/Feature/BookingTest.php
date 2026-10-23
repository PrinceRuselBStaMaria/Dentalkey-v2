<?php

use App\Models\User;
use App\Models\Doctor;
use App\Models\Service;
use App\Services\BookingService;
use Carbon\Carbon;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

// POSITIVE TEST
test('it books an appointment when slot is free', function () {
    $patient = User::factory()->create();
    $doctor = Doctor::factory()->create();
    $serviceModel = Service::factory()->create(['duration_minutes' => 30]);
    
    $bookingService = new BookingService();
    $startsAt = Carbon::parse('2026-10-22 10:00:00');
    
    $appointment = $bookingService->book($patient, $doctor, $serviceModel, $startsAt);

    expect($appointment->exists)->toBeTrue()
        ->and($appointment->status)->toBe('confirmed');
});

// NEGATIVE TEST
test('it throws exception if slot overlaps', function () {
    $patient = User::factory()->create();
    $doctor = Doctor::factory()->create();
    $serviceModel = Service::factory()->create(['duration_minutes' => 60]); // 1 hour service
    
    $bookingService = new BookingService();
    
    // First booking: 10:00 to 11:00
    $bookingService->book($patient, $doctor, $serviceModel, Carbon::parse('2026-10-22 10:00:00'));

    // Second booking: 10:30 to 11:30 (Overlaps!)
    $secondStart = Carbon::parse('2026-10-22 10:30:00');

    // The finished line:
    expect(fn() => $bookingService->book($patient, $doctor, $serviceModel, $secondStart))
        ->toThrow(\Exception::class, 'Slot Taken');
});

//result {"tool":"pest","result":"passed","tests":2,"passed":2,"assertions":4,"duration_ms":351}
