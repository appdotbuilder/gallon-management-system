<?php

namespace Database\Seeders;

use App\Models\Employee;
use App\Models\GallonRequest;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class WaterGallonSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create admin users
        User::create([
            'name' => 'HR Admin',
            'email' => 'hr@company.com',
            'role' => User::ROLE_ADMIN_UTAMA,
            'password' => Hash::make('password'),
            'email_verified_at' => now(),
        ]);

        User::create([
            'name' => 'Warehouse Admin',
            'email' => 'warehouse@company.com',
            'role' => User::ROLE_ADMIN_GUDANG,
            'password' => Hash::make('password'),
            'email_verified_at' => now(),
        ]);

        User::create([
            'name' => 'Administration Admin',
            'email' => 'admin@company.com',
            'role' => User::ROLE_ADMIN_ADMINISTRASI,
            'password' => Hash::make('password'),
            'email_verified_at' => now(),
        ]);

        // Create employees
        $employees = Employee::factory(20)->active()->withFullQuota()->create();

        // Create employee users for some employees
        foreach ($employees->take(10) as $employee) {
            User::create([
                'name' => $employee->name,
                'email' => strtolower(str_replace(' ', '.', $employee->name)) . '@company.com',
                'role' => User::ROLE_EMPLOYEE,
                'employee_id' => $employee->employee_id,
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ]);
        }

        // Create some gallon requests
        foreach ($employees as $employee) {
            // Create some historical requests
            GallonRequest::factory(random_int(1, 3))->completed()->create([
                'employee_id' => $employee->id,
            ]);

            // Create some recent requests
            if (random_int(1, 10) > 7) { // 30% chance
                GallonRequest::factory()->today()->create([
                    'employee_id' => $employee->id,
                    'status' => fake()->randomElement([
                        GallonRequest::STATUS_PENDING,
                        GallonRequest::STATUS_READY_FOR_PICKUP,
                    ]),
                ]);
            }
        }

        // Update employee quotas based on their requests
        foreach ($employees as $employee) {
            $usedQuota = $employee->gallonRequests()
                ->whereMonth('created_at', now()->month)
                ->whereYear('created_at', now()->year)
                ->sum('quantity');
            
            $employee->update([
                'remaining_quota' => max(0, $employee->monthly_quota - $usedQuota),
            ]);
        }
    }
}