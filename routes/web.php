<?php

use App\Http\Controllers\DashboardController;
use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

Route::inertia('/', 'welcome')->name('home');

$authMiddleware = array_filter([
    'auth',
    Features::enabled(Features::emailVerification()) ? 'verified' : null,
]);

Route::middleware($authMiddleware)->group(function () {
    Route::get('dashboard', DashboardController::class)->name('dashboard');
});

require __DIR__.'/settings.php';
