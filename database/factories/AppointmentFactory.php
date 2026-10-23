<?php

namespace Database\Factories;

use App\Models\Appointment;
use App\Models\Doctor;
use App\Models\Service;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Appointment>
 */
class AppointmentFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        // Pick a random future time, then add 30 mins for ends_at
        $startsAt = fake()->dateTimeBetween('+1 day', '+1 week');

        return [
            'patient_id' => User::factory(),
            'doctor_id' => Doctor::factory(),
            'service_id' => Service::factory(),
            'starts_at' => $startsAt,
            'ends_at' => (clone $startsAt)->modify('+30 minutes'),
            'status' => 'confirmed',
        ];
    }
}
