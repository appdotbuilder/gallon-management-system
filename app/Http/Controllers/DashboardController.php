<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Employee;
use App\Models\GallonRequest;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    /**
     * Display the main dashboard based on user role.
     */
    public function index()
    {
        $user = auth()->user();
        
        switch ($user->role) {
            case 'employee':
                return $this->employeeDashboard();
            case 'admin_utama':
                return $this->adminUtamaDashboard();
            case 'admin_gudang':
                return $this->adminGudangDashboard();
            case 'admin_administrasi':
                return $this->adminAdministrasiDashboard();
            default:
                abort(403);
        }
    }

    /**
     * Employee dashboard.
     */
    protected function employeeDashboard()
    {
        $employee = auth()->user()->employee;
        
        if (!$employee) {
            return Inertia::render('employee/no-profile', [
                'message' => 'Your employee profile is not set up. Please contact HR.'
            ]);
        }
        
        $employee->resetQuotaIfNeeded();
        
        // Get recent requests
        $recentRequests = GallonRequest::where('employee_id', $employee->id)
            ->with('employee')
            ->latest()
            ->limit(5)
            ->get();
            
        // Get pending pickup requests
        $pendingPickups = GallonRequest::where('employee_id', $employee->id)
            ->where('status', GallonRequest::STATUS_READY_FOR_PICKUP)
            ->with('employee')
            ->get();
        
        return Inertia::render('employee/dashboard', [
            'employee' => $employee,
            'recentRequests' => $recentRequests,
            'pendingPickups' => $pendingPickups,
            'stats' => [
                'remainingQuota' => $employee->remaining_quota,
                'monthlyQuota' => $employee->monthly_quota,
                'usedThisMonth' => $employee->monthly_quota - $employee->remaining_quota,
            ]
        ]);
    }

    /**
     * Admin Utama (HR) dashboard.
     */
    protected function adminUtamaDashboard()
    {
        $totalEmployees = Employee::count();
        $activeEmployees = Employee::active()->count();
        $inactiveEmployees = Employee::where('status', 'inactive')->count();
        
        // Employee distribution by grade
        $gradeDistribution = Employee::selectRaw('grade, COUNT(*) as count')
            ->groupBy('grade')
            ->orderBy('grade')
            ->get();
        
        // Recent employees
        $recentEmployees = Employee::latest()->limit(10)->get();
        
        return Inertia::render('admin/utama/dashboard', [
            'stats' => [
                'totalEmployees' => $totalEmployees,
                'activeEmployees' => $activeEmployees,
                'inactiveEmployees' => $inactiveEmployees,
            ],
            'gradeDistribution' => $gradeDistribution,
            'recentEmployees' => $recentEmployees,
        ]);
    }

    /**
     * Admin Gudang (Warehouse) dashboard.
     */
    protected function adminGudangDashboard()
    {
        $today = Carbon::today();
        
        // Today's statistics
        $todayRequested = GallonRequest::whereDate('created_at', $today)->sum('quantity');
        $todayPickedUp = GallonRequest::whereDate('output_date', $today)->sum('quantity');
        
        // Pending requests
        $pendingRequests = GallonRequest::with('employee')
            ->pending()
            ->latest()
            ->get();
            
        // Ready for pickup
        $readyForPickup = GallonRequest::with('employee')
            ->readyForPickup()
            ->latest()
            ->get();
        
        return Inertia::render('admin/gudang/dashboard', [
            'stats' => [
                'todayRequested' => $todayRequested,
                'todayPickedUp' => $todayPickedUp,
                'pendingCount' => $pendingRequests->count(),
                'readyCount' => $readyForPickup->count(),
            ],
            'pendingRequests' => $pendingRequests,
            'readyForPickup' => $readyForPickup,
        ]);
    }

    /**
     * Admin Administrasi dashboard.
     */
    protected function adminAdministrasiDashboard()
    {
        $today = Carbon::today();
        
        // Today's statistics
        $todayRequested = GallonRequest::whereDate('created_at', $today)->sum('quantity');
        $todayPickedUp = GallonRequest::whereDate('output_date', $today)->sum('quantity');
        $uniqueEmployeesToday = GallonRequest::whereDate('created_at', $today)
            ->distinct('employee_id')
            ->count('employee_id');
        
        // Recent transactions
        $recentTransactions = GallonRequest::with('employee')
            ->latest()
            ->limit(20)
            ->get();
            
        // Monthly summary
        $monthlyRequests = GallonRequest::whereMonth('created_at', now()->month)
            ->whereYear('created_at', now()->year)
            ->sum('quantity');
            
        $monthlyPickedUp = GallonRequest::whereMonth('output_date', now()->month)
            ->whereYear('output_date', now()->year)
            ->sum('quantity');
        
        return Inertia::render('admin/administrasi/dashboard', [
            'stats' => [
                'todayRequested' => $todayRequested,
                'todayPickedUp' => $todayPickedUp,
                'uniqueEmployeesToday' => $uniqueEmployeesToday,
                'monthlyRequests' => $monthlyRequests,
                'monthlyPickedUp' => $monthlyPickedUp,
            ],
            'recentTransactions' => $recentTransactions,
        ]);
    }

    /**
     * Export daily report data.
     */
    public function store(Request $request)
    {
        if (!auth()->user()->isAdminAdministrasi()) {
            abort(403);
        }
        
        $date = $request->input('date', Carbon::today()->format('Y-m-d'));
        $transactions = GallonRequest::with('employee')
            ->whereDate('created_at', $date)
            ->orderBy('created_at')
            ->get();
            
        // Generate CSV content
        $csvContent = "Employee ID,Name,Department,Grade,Location,Quantity,Input Date,Verified Date,Output Date,Status\n";
        
        foreach ($transactions as $transaction) {
            $csvContent .= implode(',', [
                $transaction->employee->employee_id,
                '"' . $transaction->employee->name . '"',
                '"' . $transaction->employee->department . '"',
                $transaction->employee->grade,
                '"' . $transaction->employee->location . '"',
                $transaction->quantity,
                $transaction->input_date?->format('Y-m-d H:i:s') ?? '',
                $transaction->verified_date?->format('Y-m-d H:i:s') ?? '',
                $transaction->output_date?->format('Y-m-d H:i:s') ?? '',
                $transaction->status,
            ]) . "\n";
        }
        
        $fileName = 'daily-report-' . $date . '.csv';
        
        return response($csvContent)
            ->header('Content-Type', 'text/csv')
            ->header('Content-Disposition', 'attachment; filename="' . $fileName . '"');
    }
}