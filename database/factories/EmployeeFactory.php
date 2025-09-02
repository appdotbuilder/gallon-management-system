<?php

namespace Database\Factories;

use App\Models\Employee;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Employee>
 */
class EmployeeFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $grades = ['G7', 'G8', 'G9', 'G10', 'G11', 'G12', 'G13'];
        $grade = fake()->randomElement($grades);
        $monthlyQuota = Employee::GRADE_QUOTAS[$grade];
        
        return [
            'employee_id' => 'EMP' . fake()->unique()->numberBetween(1000, 9999),
            'name' => fake()->name(),
            'department' => fake()->randomElement([
                'Human Resources',
                'Finance',
                'Information Technology',
                'Operations',
                'Marketing',
                'Sales',
                'Customer Service',
                'Production',
                'Quality Assurance',
                'Research & Development'
            ]),
            'grade' => $grade,
            'location' => fake()->randomElement([
                'Jakarta Pusat',
                'Jakarta Selatan',
                'Jakarta Utara',
                'Jakarta Barat',
                'Jakarta Timur',
                'Bekasi',
                'Tangerang',
                'Depok',
                'Bogor'
            ]),
            'monthly_quota' => $monthlyQuota,
            'remaining_quota' => fake()->numberBetween(0, $monthlyQuota),
            'quota_reset_date' => now()->startOfMonth(),
            'status' => fake()->randomElement(['active', 'inactive']) === 'active' ? 'active' : 'inactive',
        ];
    }

    /**
     * Indicate that the employee is active.
     */
    public function active(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'active',
        ]);
    }

    /**
     * Indicate that the employee is inactive.
     */
    public function inactive(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'inactive',
        ]);
    }

    /**
     * Indicate that the employee has full quota.
     */
    public function withFullQuota(): static
    {
        return $this->state(function (array $attributes) {
            $grade = $attributes['grade'];
            $monthlyQuota = Employee::GRADE_QUOTAS[$grade];
            
            return [
                'remaining_quota' => $monthlyQuota,
            ];
        });
    }
}