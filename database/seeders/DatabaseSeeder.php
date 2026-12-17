<?php

namespace Database\Seeders;

use App\Models\Appointment;
use App\Models\Doctor;
use App\Models\DoctorSchedule;
use App\Models\Service;
use App\Models\User;
use App\Services\BookingService;
use Carbon\Carbon;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call(RoleSeeder::class);

        $admin = $this->seedUser(
            name: 'Alex Rivera',
            email: 'admin@dentalkey.demo',
            role: 'admin',
            phone: '555-0101',
        );

        $doctorUserOne = $this->seedUser(
            name: 'Dr. Elena Vance',
            email: 'doctor@dentalkey.demo',
            role: 'doctor',
            phone: '555-0102',
        );

        $doctorUserTwo = $this->seedUser(
            name: 'Dr. Marcus Chen',
            email: 'marcus@dentalkey.demo',
            role: 'doctor',
            phone: '555-0103',
        );

        $patientOne = $this->seedUser(
            name: 'Jordan Taylor',
            email: 'patient@dentalkey.demo',
            role: 'patient',
            phone: '555-0104',
        );

        $patientTwo = $this->seedUser(
            name: 'Samira Patel',
            email: 'samira@dentalkey.demo',
            role: 'patient',
            phone: '555-0105',
        );

        $doctorOne = Doctor::firstOrCreate(
            ['user_id' => $doctorUserOne->id],
            ['specialty' => 'General Dentistry'],
        );

        $doctorTwo = Doctor::firstOrCreate(
            ['user_id' => $doctorUserTwo->id],
            ['specialty' => 'Orthodontics'],
        );

        foreach (Doctor::all() as $doctor) {
            foreach (range(1, 5) as $dayOfWeek) {
                DoctorSchedule::firstOrCreate(
                    ['doctor_id' => $doctor->id, 'day_of_week' => $dayOfWeek],
                    ['start_time' => '09:00:00', 'end_time' => '17:00:00'],
                );
            }
        }

        $cleaning = Service::firstOrCreate(
            ['name' => 'Routine Cleaning'],
            ['duration_minutes' => 45],
        );

        $exam = Service::firstOrCreate(
            ['name' => 'Comprehensive Exam'],
            ['duration_minutes' => 30],
        );

        $filling = Service::firstOrCreate(
            ['name' => 'Composite Filling'],
            ['duration_minutes' => 60],
        );

        Service::firstOrCreate(
            ['name' => 'Teeth Whitening'],
            ['duration_minutes' => 60],
        );

        $bookingService = app(BookingService::class);
        $today = Carbon::today();

        $this->seedAppointment(
            bookingService: $bookingService,
            patient: $patientOne,
            doctor: $doctorOne,
            service: $cleaning,
            startsAt: $today->copy()->setTime(9, 0),
        );

        $this->seedAppointment(
            bookingService: $bookingService,
            patient: $patientTwo,
            doctor: $doctorTwo,
            service: $exam,
            startsAt: $today->copy()->setTime(11, 0),
        );

        $this->seedAppointment(
            bookingService: $bookingService,
            patient: $patientOne,
            doctor: $doctorOne,
            service: $filling,
            startsAt: $today->copy()->addDays(2)->setTime(14, 0),
        );

        $this->seedAppointment(
            bookingService: $bookingService,
            patient: $patientTwo,
            doctor: $doctorOne,
            service: $cleaning,
            startsAt: $today->copy()->subDay()->setTime(10, 0),
            status: 'completed',
        );
    }

    private function seedUser(string $name, string $email, string $role, string $phone): User
    {
        $user = User::firstOrCreate(
            ['email' => $email],
            [
                'name' => $name,
                'phone' => $phone,
                'password' => 'password',
                'privacy_consent' => true,
                'email_verified_at' => now(),
            ],
        );

        $user->syncRoles([$role]);

        return $user;
    }

    private function seedAppointment(
        BookingService $bookingService,
        User $patient,
        Doctor $doctor,
        Service $service,
        Carbon $startsAt,
        string $status = 'confirmed',
    ): void {
        if ($startsAt->isPast()) {
            return;
        }

        $exists = Appointment::query()
            ->where('doctor_id', $doctor->id)
            ->where('starts_at', $startsAt)
            ->exists();

        if ($exists) {
            return;
        }

        $appointment = $bookingService->book($patient, $doctor, $service, $startsAt);

        if ($status !== 'confirmed') {
            $appointment->update(['status' => $status]);
        }
    }
}
