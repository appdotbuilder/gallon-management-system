<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\User>
 */
class UserFactory extends Factory
{
    /**
     * The current password being used by the factory.
     */
    protected static ?string $password;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'email' => fake()->unique()->safeEmail(),
            'role' => User::ROLE_EMPLOYEE,
            'employee_id' => null,
            'email_verified_at' => now(),
            'password' => static::$password ??= Hash::make('password'),
            'remember_token' => Str::random(10),
        ];
    }

    /**
     * Indicate that the model's email address should be unverified.
     */
    public function unverified(): static
    {
        return $this->state(fn (array $attributes) => [
            'email_verified_at' => null,
        ]);
    }

    /**
     * Indicate that the user is an employee.
     */
    public function employee(): static
    {
        return $this->state(fn (array $attributes) => [
            'role' => User::ROLE_EMPLOYEE,
            'employee_id' => 'EMP' . fake()->unique()->numberBetween(1000, 9999),
        ]);
    }

    /**
     * Indicate that the user is admin utama (HR).
     */
    public function adminUtama(): static
    {
        return $this->state(fn (array $attributes) => [
            'role' => User::ROLE_ADMIN_UTAMA,
            'employee_id' => null,
        ]);
    }

    /**
     * Indicate that the user is admin gudang (warehouse).
     */
    public function adminGudang(): static
    {
        return $this->state(fn (array $attributes) => [
            'role' => User::ROLE_ADMIN_GUDANG,
            'employee_id' => null,
        ]);
    }

    /**
     * Indicate that the user is admin administrasi.
     */
    public function adminAdministrasi(): static
    {
        return $this->state(fn (array $attributes) => [
            'role' => User::ROLE_ADMIN_ADMINISTRASI,
            'employee_id' => null,
        ]);
    }
}
