import React from 'react';
import { Head, useForm } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface Employee {
    id: number;
    employee_id: string;
    name: string;
    department: string;
    grade: string;
    location: string;
    monthly_quota: number;
    remaining_quota: number;
}

interface Props {
    employee: Employee;
    remainingQuota: number;
    [key: string]: unknown;
}

type RequestFormData = {
    quantity: number;
};

export default function CreateGallonRequest({ employee, remainingQuota }: Props) {
    const { data, setData, post, processing, errors } = useForm<RequestFormData>({
        quantity: 1,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('gallon-requests.store'), {
            preserveState: true,
        });
    };

    return (
        <AppShell variant="sidebar">
            <Head title="Request Water Gallons" />
            
            <div className="p-6 max-w-4xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                        💧 Request Water Gallons
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">
                        Submit your water gallon request below. Your remaining quota will be updated automatically.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Request Form */}
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
                            📝 Request Details
                        </h2>
                        
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <Label htmlFor="quantity" className="text-base font-medium">
                                    Number of Gallons
                                </Label>
                                <div className="mt-2 relative">
                                    <Input
                                        id="quantity"
                                        type="number"
                                        min="1"
                                        max={remainingQuota}
                                        value={data.quantity}
                                        onChange={(e) => setData('quantity', parseInt(e.target.value) || 0)}
                                        className="text-lg py-3"
                                        disabled={remainingQuota === 0}
                                    />
                                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-2xl">
                                        💧
                                    </div>
                                </div>
                                {errors.quantity && (
                                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                                        {errors.quantity}
                                    </p>
                                )}
                                <p className="mt-1 text-sm text-gray-500">
                                    Maximum: {remainingQuota} gallon{remainingQuota !== 1 ? 's' : ''}
                                </p>
                            </div>

                            {remainingQuota === 0 ? (
                                <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                                    <div className="flex items-center space-x-2">
                                        <span className="text-2xl">⚠️</span>
                                        <div>
                                            <p className="font-semibold text-red-800 dark:text-red-200">
                                                Quota Exhausted
                                            </p>
                                            <p className="text-sm text-red-700 dark:text-red-300">
                                                You have used all your monthly gallon quota. Your quota will reset next month.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <Button
                                    type="submit"
                                    disabled={processing || data.quantity > remainingQuota || data.quantity < 1}
                                    className="w-full text-lg py-3 bg-blue-600 hover:bg-blue-700"
                                >
                                    {processing ? (
                                        <>
                                            <span className="animate-spin mr-2">⏳</span>
                                            Submitting Request...
                                        </>
                                    ) : (
                                        <>
                                            <span className="mr-2">📤</span>
                                            Submit Request
                                        </>
                                    )}
                                </Button>
                            )}
                        </form>
                    </div>

                    {/* Employee Info & Quota Summary */}
                    <div className="space-y-6">
                        {/* Employee Info */}
                        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                                👤 Employee Information
                            </h3>
                            <div className="space-y-3">
                                <div className="flex justify-between">
                                    <span className="text-gray-600 dark:text-gray-400">Name:</span>
                                    <span className="font-medium text-gray-900 dark:text-gray-100">
                                        {employee.name}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600 dark:text-gray-400">Employee ID:</span>
                                    <span className="font-medium text-gray-900 dark:text-gray-100">
                                        {employee.employee_id}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600 dark:text-gray-400">Department:</span>
                                    <span className="font-medium text-gray-900 dark:text-gray-100">
                                        {employee.department}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600 dark:text-gray-400">Grade:</span>
                                    <span className="font-medium text-gray-900 dark:text-gray-100">
                                        {employee.grade}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Quota Summary */}
                        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                                📊 Monthly Quota Summary
                            </h3>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600 dark:text-gray-400">Monthly Quota:</span>
                                    <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
                                        {employee.monthly_quota} 💧
                                    </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600 dark:text-gray-400">Used:</span>
                                    <span className="text-xl font-bold text-orange-600 dark:text-orange-400">
                                        {employee.monthly_quota - remainingQuota} 💧
                                    </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600 dark:text-gray-400">Remaining:</span>
                                    <span className="text-xl font-bold text-green-600 dark:text-green-400">
                                        {remainingQuota} 💧
                                    </span>
                                </div>
                                
                                {/* Progress Bar */}
                                <div className="mt-4">
                                    <div className="flex justify-between text-sm text-gray-500 mb-1">
                                        <span>Usage Progress</span>
                                        <span>
                                            {Math.round(((employee.monthly_quota - remainingQuota) / employee.monthly_quota) * 100)}%
                                        </span>
                                    </div>
                                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                                        <div
                                            className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-300"
                                            style={{
                                                width: `${Math.min(((employee.monthly_quota - remainingQuota) / employee.monthly_quota) * 100, 100)}%`
                                            }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Request Process Info */}
                        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
                            <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-4">
                                🔄 Request Process
                            </h3>
                            <div className="space-y-3 text-sm">
                                <div className="flex items-start space-x-3">
                                    <span className="text-lg">1️⃣</span>
                                    <div>
                                        <p className="font-medium text-blue-900 dark:text-blue-100">
                                            Submit Request
                                        </p>
                                        <p className="text-blue-800 dark:text-blue-200">
                                            Your request will be sent to the warehouse
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-3">
                                    <span className="text-lg">2️⃣</span>
                                    <div>
                                        <p className="font-medium text-blue-900 dark:text-blue-100">
                                            Warehouse Verification
                                        </p>
                                        <p className="text-blue-800 dark:text-blue-200">
                                            Staff will verify stock availability
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-3">
                                    <span className="text-lg">3️⃣</span>
                                    <div>
                                        <p className="font-medium text-blue-900 dark:text-blue-100">
                                            Pickup Ready
                                        </p>
                                        <p className="text-blue-800 dark:text-blue-200">
                                            Collect your gallons and confirm pickup
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}