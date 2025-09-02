<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreGallonRequestRequest;
use App\Models\GallonRequest;
use Illuminate\Http\Request;
use Inertia\Inertia;

class GallonRequestController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $user = auth()->user();
        
        if ($user->isEmployee()) {
            // Employee view - show their own requests
            $requests = GallonRequest::with('employee')
                ->where('employee_id', $user->employee->id)
                ->latest()
                ->paginate(10);
                
            return Inertia::render('employee/requests/index', [
                'requests' => $requests
            ]);
        }
        
        // Admin view - show all requests
        $requests = GallonRequest::with('employee')
            ->latest()
            ->paginate(15);
            
        return Inertia::render('admin/requests/index', [
            'requests' => $requests
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $employee = auth()->user()->employee;
        $employee->resetQuotaIfNeeded();
        
        return Inertia::render('employee/requests/create', [
            'employee' => $employee,
            'remainingQuota' => $employee->remaining_quota,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreGallonRequestRequest $request)
    {
        $employee = auth()->user()->employee;
        $validatedData = $request->validated();
        
        // Check quota one more time before creating request
        if (!$employee->hasQuota($validatedData['quantity'])) {
            return back()->withErrors([
                'quantity' => 'Insufficient quota remaining.'
            ]);
        }
        
        // Reduce employee quota
        $employee->reduceQuota($validatedData['quantity']);
        
        // Create the request
        $gallonRequest = GallonRequest::create($validatedData);

        return redirect()->route('employee.dashboard')
            ->with('success', 'Gallon request submitted successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(GallonRequest $gallonRequest)
    {
        $gallonRequest->load('employee');
        
        return Inertia::render('admin/requests/show', [
            'request' => $gallonRequest
        ]);
    }

    /**
     * Verify availability (warehouse admin only).
     */
    public function update(Request $request, GallonRequest $gallonRequest)
    {
        if (!auth()->user()->isAdminGudang()) {
            abort(403);
        }
        
        if ($gallonRequest->verifyAvailability()) {
            return back()->with('success', 'Request verified and ready for pickup.');
        }
        
        return back()->withErrors(['error' => 'Unable to verify request.']);
    }

    /**
     * Mark as completed (employee confirms pickup).
     */
    public function destroy(GallonRequest $gallonRequest)
    {
        $user = auth()->user();
        
        // Only allow employee who owns the request or admin
        if (!$user->isAdmin() && $gallonRequest->employee_id !== $user->employee->id) {
            abort(403);
        }
        
        if ($gallonRequest->markAsCompleted()) {
            return back()->with('success', 'Pickup confirmed successfully.');
        }
        
        return back()->withErrors(['error' => 'Unable to confirm pickup.']);
    }
}