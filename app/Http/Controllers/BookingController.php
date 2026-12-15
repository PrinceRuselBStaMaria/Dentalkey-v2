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

        $doctor = Doctor::findOrFail($request->input('doctor_id'));
        $patient = $request->user();
        $service = Service::findOrFail($request->input('service_id'));
        $starts_at = Carbon::parse($request->input('starts_at'));
        

        app(BookingService::class)->book($patient, $doctor, $service, $starts_at);
        return redirect('/');
    }
}
