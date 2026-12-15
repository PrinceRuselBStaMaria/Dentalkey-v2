<?php

namespace App\Http\Controllers;

use App\Models\Service;
use App\Models\Doctor;
use App\Models\User;
use App\Services\BookingService;
use Carbon\Carbon;
use Illuminate\Http\Request;


class BookingController extends Controller
{
    public function store(Request $request)
    {

        $data = $request->validate([
            'doctor_id'  => 'required|exists:doctors,id',
            'service_id' => 'required|exists:services,id',
            'starts_at'  => 'required|date|after:now',
        ]);

        $doctor = Doctor::findOrFail($data['doctor_id']);
        $patient = $request->user();
        $service = Service::findOrFail($data['service_id']);
        $starts_at = Carbon::parse($data['starts_at']);
        

        app(BookingService::class)->book($patient, $doctor, $service, $starts_at);
        return redirect('/');
    }
}
