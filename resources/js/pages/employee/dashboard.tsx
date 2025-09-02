import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';

interface Employee {
    id: number;
    employee_id: string;
    name: string;
    department: string;
    grade: string;
    location: string;
    monthly_quota: number;
    remaining_quota: number;
    status: string;
}

interface GallonRequest {
    id: number;
    employee_id: number;
    quantity: number;
    status: string;
    input_date: string;
    verified_date: string | null;
    output_date: string | null;
    created_at: string;
}

interface Props {
    employee: Employee;
    recentRequests: GallonRequest[];
    pendingPickups: GallonRequest[];
    stats: {
        remainingQuota: number;
        monthlyQuota: number;
        usedThisMonth: number;
    };
    [key: string]: unknown;
}

export default function EmployeeDashboard({ employee, recentRequests, pendingPickups, stats }: Props) {
    const handleRequestGallons = () => {
        router.get(route('gallon-requests.create'));
    };

    const handleConfirmPickup = (requestId: number) => {
        router.delete(route('gallon-requests.destroy', requestId), {
            preserveState: true,
            onSuccess: () => {
                // Success message handled by backend
            }
        });
    };

    const getStatusBadge = (status: string) => {
        const statusConfig = {
            pending: { color: 'bg-yellow-100 text-yellow-800', text: 'Pending' },
            ready_for_pickup: { color: 'bg-blue-100 text-blue-800', text: 'Ready for Pickup' },
            completed: { color: 'bg-green-100 text-green-800', text: 'Completed' },
        };
        
        const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
        
        return (
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${config.color}`}>
                {config.text}
            </span>
        );
    };

    return (
        <AppShell variant="sidebar">
            <Head title="Employee Dashboard" />
            
            <div className="p-6 max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                        💧 Water Gallon Dashboard
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">
                        Welcome back, {employee.name}! Manage your water gallon requests and track your quota.
                    </p>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Remaining Quota</p>
                                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                                    {stats.remainingQuota}
                                </p>
                            </div>
                            <div className="text-3xl">💧</div>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">out of {stats.monthlyQuota} gallons</p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Used This Month</p>
                                <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                                    {stats.usedThisMonth}
                                </p>
                            </div>
                            <div className="text-3xl">📊</div>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">gallons requested</p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Grade</p>
                                <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                                    {employee.grade}
                                </p>
                            </div>
                            <div className="text-3xl">🏆</div>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">{employee.department}</p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending Pickups</p>
                                <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                                    {pendingPickups.length}
                                </p>
                            </div>
                            <div className="text-3xl">📦</div>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">ready for collection</p>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="mb-8">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                        🚀 Quick Actions
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Button
                            onClick={handleRequestGallons}
                            className="flex items-center justify-center space-x-2 h-16 text-lg font-semibold bg-blue-600 hover:bg-blue-700"
                            disabled={stats.remainingQuota === 0}
                        >
                            <span className="text-2xl">💧</span>
                            <span>Request Gallons</span>
                        </Button>

                        <Link
                            href={route('gallon-requests.index')}
                            className="flex items-center justify-center space-x-2 h-16 text-lg font-semibold bg-purple-600 hover:bg-purple-700 text-white rounded-md transition-colors"
                        >
                            <span className="text-2xl">📊</span>
                            <span>View History</span>
                        </Link>

                        <Button
                            className="flex items-center justify-center space-x-2 h-16 text-lg font-semibold bg-orange-600 hover:bg-orange-700"
                            onClick={() => {
                                // Placeholder for barcode scanner
                                alert('🔍 Barcode Scanner - Feature coming soon!');
                            }}
                        >
                            <span className="text-2xl">📱</span>
                            <span>Scan Barcode</span>
                        </Button>
                    </div>
                </div>

                {/* Pending Pickups */}
                {pendingPickups.length > 0 && (
                    <div className="mb-8">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                            📦 Pending Pickups
                        </h2>
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
                            <div className="divide-y divide-gray-200 dark:divide-gray-700">
                                {pendingPickups.map((request) => (
                                    <div key={request.id} className="p-4 flex items-center justify-between">
                                        <div className="flex items-center space-x-4">
                                            <div className="text-2xl">💧</div>
                                            <div>
                                                <p className="font-medium text-gray-900 dark:text-gray-100">
                                                    {request.quantity} gallon{request.quantity > 1 ? 's' : ''}
                                                </p>
                                                <p className="text-sm text-gray-500">
                                                    Requested on {new Date(request.created_at).toLocaleDateString()}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-3">
                                            {getStatusBadge(request.status)}
                                            <Button
                                                onClick={() => handleConfirmPickup(request.id)}
                                                size="sm"
                                                className="bg-green-600 hover:bg-green-700"
                                            >
                                                ✅ Confirm Pickup
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Recent Requests */}
                <div>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                            📋 Recent Requests
                        </h2>
                        <Link
                            href={route('gallon-requests.index')}
                            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                        >
                            View all →
                        </Link>
                    </div>
                    
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
                        {recentRequests.length > 0 ? (
                            <div className="divide-y divide-gray-200 dark:divide-gray-700">
                                {recentRequests.map((request) => (
                                    <div key={request.id} className="p-4 flex items-center justify-between">
                                        <div className="flex items-center space-x-4">
                                            <div className="text-2xl">💧</div>
                                            <div>
                                                <p className="font-medium text-gray-900 dark:text-gray-100">
                                                    {request.quantity} gallon{request.quantity > 1 ? 's' : ''}
                                                </p>
                                                <p className="text-sm text-gray-500">
                                                    {new Date(request.created_at).toLocaleDateString()}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-3">
                                            {getStatusBadge(request.status)}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="p-8 text-center">
                                <div className="text-6xl mb-4">💧</div>
                                <p className="text-gray-500 dark:text-gray-400">
                                    No requests yet. Click "Request Gallons" to get started!
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AppShell>
    );
}