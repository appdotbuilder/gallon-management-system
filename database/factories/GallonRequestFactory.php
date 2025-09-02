<?php

namespace Database\Factories;

use App\Models\Employee;
use App\Models\GallonRequest;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\GallonRequest>
 */
class GallonRequestFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $status = fake()->randomElement([
            GallonRequest::STATUS_PENDING,
            GallonRequest::STATUS_READY_FOR_PICKUP,
            GallonRequest::STATUS_COMPLETED
        ]);
        
        $inputDate = fake()->dateTimeBetween('-30 days', 'now');
        $verifiedDate = $status !== GallonRequest::STATUS_PENDING 
            ? fake()->dateTimeBetween($inputDate, 'now') 
            : null;
        $outputDate = $status === GallonRequest::STATUS_COMPLETED 
            ? fake()->dateTimeBetween($verifiedDate ?? $inputDate, 'now') 
            : null;
        
        return [
            'employee_id' => Employee::factory(),
            'quantity' => fake()->numberBetween(1, 5),
            'status' => $status,
            'input_date' => $inputDate,
            'verified_date' => $verifiedDate,
            'output_date' => $outputDate,
        ];
    }

    /**
     * Indicate that the request is pending.
     */
    public function pending(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => GallonRequest::STATUS_PENDING,
            'verified_date' => null,
            'output_date' => null,
        ]);
    }

    /**
     * Indicate that the request is ready for pickup.
     */
    public function readyForPickup(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => GallonRequest::STATUS_READY_FOR_PICKUP,
            'verified_date' => fake()->dateTimeBetween($attributes['input_date'], 'now'),
            'output_date' => null,
        ]);
    }

    /**
     * Indicate that the request is completed.
     */
    public function completed(): static
    {
        return $this->state(function (array $attributes) {
            $verifiedDate = fake()->dateTimeBetween($attributes['input_date'], 'now');
            return [
                'status' => GallonRequest::STATUS_COMPLETED,
                'verified_date' => $verifiedDate,
                'output_date' => fake()->dateTimeBetween($verifiedDate, 'now'),
            ];
        });
    }

    /**
     * Indicate that the request was made today.
     */
    public function today(): static
    {
        return $this->state(fn (array $attributes) => [
            'input_date' => fake()->dateTimeBetween('today', 'now'),
            'created_at' => fake()->dateTimeBetween('today', 'now'),
        ]);
    }
}