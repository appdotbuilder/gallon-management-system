<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\EmployeeController;
use App\Http\Controllers\GallonRequestController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/health-check', function () {
    return response()->json([
        'status' => 'ok',
        'timestamp' => now()->toISOString(),
    ]);
})->name('health-check');

// Welcome page
Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

// Authenticated routes
Route::middleware(['auth', 'verified'])->group(function () {
    // Main dashboard (role-based routing)
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    
    // Admin Administrasi routes
    Route::middleware([\App\Http\Middleware\CheckUserRole::class.':admin_administrasi'])->group(function () {
        Route::post('/dashboard/reports', [DashboardController::class, 'store'])->name('dashboard.reports.store');
    });
    
    // Employee management (Admin Utama only)
    Route::middleware([\App\Http\Middleware\CheckUserRole::class.':admin_utama'])->group(function () {
        Route::resource('employees', EmployeeController::class);
    });
    
    // Gallon requests (all authenticated users)
    Route::resource('gallon-requests', GallonRequestController::class);
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
