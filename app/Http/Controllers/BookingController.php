<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreBookingRequest;
use App\Models\Service;
use App\Models\Doctor;
use App\Services\BookingService;
use Carbon\Carbon;
use Exception;


class BookingController extends Controller
{
    public function store(StoreBookingRequest $request)
    {

        $data = $request->validated();
        $doctor = Doctor::findOrFail($data['doctor_id']);
        $patient = $request->user();
        $service = Service::findOrFail($data['service_id']);
        $starts_at = Carbon::parse($data['starts_at']);
        

        

        try {
            app(BookingService::class)->book($patient, $doctor, $service, $starts_at);
        } catch (\App\Exceptions\SlotTakenException $e) {
            return back()->withErrors(['starts_at' => 'That time is already taken.']);
        }
        
        return redirect('/');
    }
}
