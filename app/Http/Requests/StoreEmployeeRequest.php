<?php

namespace App\Http\Requests;

use App\Models\Employee;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreEmployeeRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return auth()->user()->isAdminUtama();
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'employee_id' => 'required|string|unique:employees,employee_id|max:50',
            'name' => 'required|string|max:255',
            'department' => 'required|string|max:255',
            'grade' => ['required', Rule::in(array_keys(Employee::GRADE_QUOTAS))],
            'location' => 'required|string|max:255',
            'status' => 'required|in:active,inactive',
        ];
    }

    /**
     * Get custom error messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'employee_id.required' => 'Employee ID is required.',
            'employee_id.unique' => 'This Employee ID is already registered.',
            'name.required' => 'Employee name is required.',
            'department.required' => 'Department is required.',
            'grade.required' => 'Grade is required.',
            'grade.in' => 'Please select a valid grade.',
            'location.required' => 'Location is required.',
            'status.required' => 'Status is required.',
            'status.in' => 'Please select a valid status.',
        ];
    }

    /**
     * Prepare the data for validation.
     */
    protected function prepareForValidation(): void
    {
        // Set monthly quota based on grade if grade is present
        if ($this->has('grade') && array_key_exists($this->grade, Employee::GRADE_QUOTAS)) {
            $this->merge([
                'monthly_quota' => Employee::GRADE_QUOTAS[$this->grade],
                'remaining_quota' => Employee::GRADE_QUOTAS[$this->grade],
                'quota_reset_date' => now()->startOfMonth(),
            ]);
        }
    }
}