<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreGallonRequestRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return auth()->user()->isEmployee() && auth()->user()->employee;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $employee = auth()->user()->employee;
        $employee->resetQuotaIfNeeded();
        
        return [
            'quantity' => [
                'required',
                'integer',
                'min:1',
                'max:' . $employee->remaining_quota,
            ],
        ];
    }

    /**
     * Get custom error messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        $employee = auth()->user()->employee;
        
        return [
            'quantity.required' => 'Quantity is required.',
            'quantity.integer' => 'Quantity must be a number.',
            'quantity.min' => 'Quantity must be at least 1.',
            'quantity.max' => "Quantity cannot exceed your remaining quota of {$employee->remaining_quota} gallons.",
        ];
    }

    /**
     * Prepare the data for validation.
     */
    protected function prepareForValidation(): void
    {
        $this->merge([
            'employee_id' => auth()->user()->employee->id,
            'status' => 'pending',
            'input_date' => now(),
        ]);
    }
}