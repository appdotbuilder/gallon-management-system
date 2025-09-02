import React from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface Props {
    grades: string[];
    gradeQuotas: Record<string, number>;
    [key: string]: unknown;
}

type EmployeeFormData = {
    employee_id: string;
    name: string;
    department: string;
    grade: string;
    location: string;
    status: string;
};

export default function CreateEmployee({ grades, gradeQuotas }: Props) {
    const { data, setData, post, processing, errors } = useForm<EmployeeFormData>({
        employee_id: '',
        name: '',
        department: '',
        grade: '',
        location: '',
        status: 'active',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('employees.store'), {
            preserveState: true,
        });
    };

    const departments = [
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
    ];

    const locations = [
        'Jakarta Pusat',
        'Jakarta Selatan',
        'Jakarta Utara',
        'Jakarta Barat',
        'Jakarta Timur',
        'Bekasi',
        'Tangerang',
        'Depok',
        'Bogor'
    ];

    return (
        <AppShell variant="sidebar">
            <Head title="Add New Employee" />
            
            <div className="p-6 max-w-4xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                            ➕ Add New Employee
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400 mt-2">
                            Create a new employee profile with grade-based quota allocation
                        </p>
                    </div>
                    <Link
                        href={route('employees.index')}
                        className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                    >
                        <span>←</span>
                        <span>Back to Employees</span>
                    </Link>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {/* Form */}
                    <div className="md:col-span-2">
                        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
                                👤 Employee Information
                            </h2>
                            
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <Label htmlFor="employee_id" className="text-base font-medium">
                                            Employee ID *
                                        </Label>
                                        <Input
                                            id="employee_id"
                                            type="text"
                                            value={data.employee_id}
                                            onChange={(e) => setData('employee_id', e.target.value)}
                                            className="mt-2"
                                            placeholder="e.g., EMP1001"
                                        />
                                        {errors.employee_id && (
                                            <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                                                {errors.employee_id}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <Label htmlFor="name" className="text-base font-medium">
                                            Full Name *
                                        </Label>
                                        <Input
                                            id="name"
                                            type="text"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                            className="mt-2"
                                            placeholder="Enter full name"
                                        />
                                        {errors.name && (
                                            <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                                                {errors.name}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <Label htmlFor="department" className="text-base font-medium">
                                            Department *
                                        </Label>
                                        <select
                                            id="department"
                                            value={data.department}
                                            onChange={(e) => setData('department', e.target.value)}
                                            className="mt-2 w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        >
                                            <option value="">Select Department</option>
                                            {departments.map((dept) => (
                                                <option key={dept} value={dept}>
                                                    {dept}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.department && (
                                            <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                                                {errors.department}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <Label htmlFor="grade" className="text-base font-medium">
                                            Grade *
                                        </Label>
                                        <select
                                            id="grade"
                                            value={data.grade}
                                            onChange={(e) => setData('grade', e.target.value)}
                                            className="mt-2 w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        >
                                            <option value="">Select Grade</option>
                                            {grades.map((grade) => (
                                                <option key={grade} value={grade}>
                                                    {grade} ({gradeQuotas[grade]} gallons/month)
                                                </option>
                                            ))}
                                        </select>
                                        {errors.grade && (
                                            <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                                                {errors.grade}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <Label htmlFor="location" className="text-base font-medium">
                                            Location *
                                        </Label>
                                        <select
                                            id="location"
                                            value={data.location}
                                            onChange={(e) => setData('location', e.target.value)}
                                            className="mt-2 w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        >
                                            <option value="">Select Location</option>
                                            {locations.map((location) => (
                                                <option key={location} value={location}>
                                                    {location}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.location && (
                                            <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                                                {errors.location}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <Label htmlFor="status" className="text-base font-medium">
                                            Status *
                                        </Label>
                                        <select
                                            id="status"
                                            value={data.status}
                                            onChange={(e) => setData('status', e.target.value)}
                                            className="mt-2 w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        >
                                            <option value="active">✅ Active</option>
                                            <option value="inactive">⏸️ Inactive</option>
                                        </select>
                                        {errors.status && (
                                            <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                                                {errors.status}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-200 dark:border-gray-700">
                                    <Link
                                        href={route('employees.index')}
                                        className="px-6 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                                    >
                                        Cancel
                                    </Link>
                                    <Button
                                        type="submit"
                                        disabled={processing}
                                        className="px-6 py-2 bg-blue-600 hover:bg-blue-700"
                                    >
                                        {processing ? (
                                            <>
                                                <span className="animate-spin mr-2">⏳</span>
                                                Creating...
                                            </>
                                        ) : (
                                            <>
                                                <span className="mr-2">💾</span>
                                                Create Employee
                                            </>
                                        )}
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* Information Panel */}
                    <div className="space-y-6">
                        {/* Grade Information */}
                        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
                            <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-4">
                                🏆 Grade Quota System
                            </h3>
                            <div className="space-y-3">
                                {Object.entries(gradeQuotas).map(([grade, quota]) => (
                                    <div key={grade} className="flex items-center justify-between p-2 bg-white dark:bg-blue-800/30 rounded">
                                        <span className="font-medium text-blue-900 dark:text-blue-100">
                                            {grade}
                                        </span>
                                        <span className="text-blue-800 dark:text-blue-200">
                                            {quota} gallons/month
                                        </span>
                                    </div>
                                ))}
                            </div>
                            <p className="text-sm text-blue-800 dark:text-blue-200 mt-4">
                                ℹ️ Monthly quotas reset automatically at the beginning of each month
                            </p>
                        </div>

                        {/* Quick Tips */}
                        <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-xl p-6 border border-yellow-200 dark:border-yellow-800">
                            <h3 className="text-lg font-semibold text-yellow-900 dark:text-yellow-100 mb-4">
                                💡 Quick Tips
                            </h3>
                            <ul className="space-y-2 text-sm text-yellow-800 dark:text-yellow-200">
                                <li className="flex items-start space-x-2">
                                    <span>•</span>
                                    <span>Employee ID should be unique and follow company format</span>
                                </li>
                                <li className="flex items-start space-x-2">
                                    <span>•</span>
                                    <span>Grade determines monthly gallon quota allocation</span>
                                </li>
                                <li className="flex items-start space-x-2">
                                    <span>•</span>
                                    <span>New employees start with full quota for current month</span>
                                </li>
                                <li className="flex items-start space-x-2">
                                    <span>•</span>
                                    <span>Inactive employees cannot make gallon requests</span>
                                </li>
                            </ul>
                        </div>

                        {/* Current Quota Preview */}
                        {data.grade && (
                            <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-6 border border-green-200 dark:border-green-800">
                                <h3 className="text-lg font-semibold text-green-900 dark:text-green-100 mb-4">
                                    📊 Quota Preview
                                </h3>
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">
                                        {gradeQuotas[data.grade]} 💧
                                    </div>
                                    <p className="text-sm text-green-800 dark:text-green-200">
                                        Monthly allocation for Grade {data.grade}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AppShell>
    );
}